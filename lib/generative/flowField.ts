import { valueNoise2D } from "./noise";

/**
 * Moteur flow-field sur Canvas 2D : des particules suivent un champ d'angles
 * bruité qui dérive lentement dans le temps ; le pointeur les repousse.
 * Utilisé par le lab FlowFieldStudio.
 */

export interface FlowFieldOptions {
  particleCount: number;
  /** Échelle spatiale du bruit (plus petit = courbes plus amples). */
  noiseScale: number;
  /** Vitesse de base des particules, en px/frame à 60 fps. */
  speed: number;
  /** Alpha du voile de fondu appliqué à chaque frame (traînées : plus petit = plus longues). */
  trailAlpha: number;
  /** Couleurs de trait (CSS), réparties entre les particules. */
  palette: string[];
  /** Rayon d'influence du pointeur, en px. */
  pointerRadius: number;
  /** Force de répulsion du pointeur (0 = désactivé). */
  pointerForce: number;
  seed?: number;
  /** Vitesse d'évolution temporelle du champ. */
  timeDrift?: number;
  lineWidth?: number;
  /** Couleur de fond au format "r,g,b" pour le voile de fondu. */
  background?: string;
  /** devicePixelRatio plafonné (perf). */
  maxDpr?: number;
}

export interface FlowFieldHandle {
  start(): void;
  stop(): void;
  destroy(): void;
  setPointer(x: number, y: number, active: boolean): void;
  /**
   * Ajuste le nombre de particules sans recréer le moteur : un drag de
   * slider produit des centaines de changements, un `createFlowField` par
   * cran serait ruineux.
   */
  setParticleCount(count: number): void;
  resize(): void;
  /** Rendu unique et statique (prefers-reduced-motion). */
  renderStaticFrame(): void;
  /** Export de l'état courant du canvas. */
  toBlob(cb: (blob: Blob | null) => void): void;
}

interface Particle {
  x: number;
  y: number;
  jitter: number; // variation de vitesse propre à la particule
  color: string;
}

const TAU = Math.PI * 2;

export function createFlowField(canvas: HTMLCanvasElement, options: FlowFieldOptions): FlowFieldHandle {
  const ctx = canvas.getContext("2d", { alpha: true });
  const seed = options.seed ?? 7;
  const timeDrift = options.timeDrift ?? 0.00006;
  const lineWidth = options.lineWidth ?? 1;
  const background = options.background ?? "10,10,15";
  const maxDpr = options.maxDpr ?? 1.5;

  let particles: Particle[] = [];
  let width = 0;
  let height = 0;
  let rafId: number | null = null;
  let running = false;
  let time = seed * 1000;
  let lastFrame = 0;
  let slowFrames = 0;
  /** Fraction des particules réellement animées — réduite si le device rame. */
  let budget = 1;

  const pointer = { x: 0, y: 0, tx: 0, ty: 0, active: false };

  function makeParticle(): Particle {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      jitter: 0.6 + Math.random() * 0.8,
      color: options.palette[Math.floor(Math.random() * options.palette.length)],
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (particles.length !== options.particleCount) {
      particles = Array.from({ length: options.particleCount }, makeParticle);
    } else {
      // Ramène dans le cadre les particules sorties suite au redimensionnement
      for (const p of particles) {
        if (p.x > width) p.x = Math.random() * width;
        if (p.y > height) p.y = Math.random() * height;
      }
    }
  }

  function fieldAngle(x: number, y: number, t: number): number {
    return valueNoise2D(x * options.noiseScale, y * options.noiseScale + t * timeDrift, seed) * TAU * 2;
  }

  function step(p: Particle, dt: number, trace?: number) {
    const angle = fieldAngle(p.x, p.y, time);
    let vx = Math.cos(angle) * options.speed * p.jitter;
    let vy = Math.sin(angle) * options.speed * p.jitter;

    if (pointer.active && options.pointerForce > 0 && trace === undefined) {
      const dx = p.x - pointer.x;
      const dy = p.y - pointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist < options.pointerRadius && dist > 0.001) {
        const strength = (1 - dist / options.pointerRadius) * options.pointerForce;
        vx += (dx / dist) * strength;
        vy += (dy / dist) * strength;
      }
    }

    const nx = p.x + vx * dt;
    const ny = p.y + vy * dt;

    // Sortie d'écran → réapparition aléatoire (pas de trait traversant)
    if (nx < -10 || nx > width + 10 || ny < -10 || ny > height + 10) {
      p.x = Math.random() * width;
      p.y = Math.random() * height;
      return false;
    }

    if (!ctx) return false;
    ctx.strokeStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(nx, ny);
    ctx.stroke();
    p.x = nx;
    p.y = ny;
    return true;
  }

  function frame(now: number) {
    if (!running || !ctx) return;
    rafId = requestAnimationFrame(frame);

    const elapsed = lastFrame ? now - lastFrame : 16.7;
    lastFrame = now;
    const dt = Math.min(elapsed, 50) / 16.7; // normalisé à 60 fps, borné

    // Dégradation douce : trois frames lentes d'affilée → on anime moins de particules
    if (elapsed > 34) {
      slowFrames++;
      if (slowFrames >= 3 && budget > 0.4) {
        budget *= 0.75;
        slowFrames = 0;
      }
    } else {
      slowFrames = 0;
    }

    // Lissage du pointeur
    pointer.x += (pointer.tx - pointer.x) * 0.12;
    pointer.y += (pointer.ty - pointer.y) * 0.12;

    time += elapsed;

    // Voile de fondu (traînées)
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = `rgba(${background},${options.trailAlpha})`;
    ctx.fillRect(0, 0, width, height);

    ctx.globalCompositeOperation = "lighter";
    ctx.lineWidth = lineWidth;
    const count = Math.floor(particles.length * budget);
    for (let i = 0; i < count; i++) {
      step(particles[i], dt);
    }
  }

  function renderStaticFrame() {
    if (!ctx) return;
    resize();
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineWidth = lineWidth;
    // Chaque particule trace son chemin une seule fois → texture figée
    for (const p of particles) {
      for (let s = 0; s < 60; s++) {
        if (!step(p, 1.4, s)) break;
      }
    }
    ctx.globalCompositeOperation = "source-over";
  }

  function start() {
    if (running) return;
    running = true;
    lastFrame = 0;
    rafId = requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  resize();

  return {
    start,
    stop,
    destroy() {
      stop();
      particles = [];
    },
    setPointer(x: number, y: number, active: boolean) {
      pointer.tx = x;
      pointer.ty = y;
      if (active && !pointer.active) {
        pointer.x = x;
        pointer.y = y;
      }
      pointer.active = active;
    },
    setParticleCount(count: number) {
      const target = Math.max(1, Math.floor(count));
      options.particleCount = target;
      if (target < particles.length) {
        particles.length = target;
      } else {
        while (particles.length < target) particles.push(makeParticle());
      }
    },
    resize,
    renderStaticFrame,
    toBlob(cb: (blob: Blob | null) => void) {
      canvas.toBlob(cb, "image/png");
    },
  };
}
