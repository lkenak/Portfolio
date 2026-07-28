"use client";

import { useState } from "react";

const FONTS = [
  { label: "Inter (System)", value: "Inter, system-ui, sans-serif" },
  { label: "Georgia (Serif)", value: "Georgia, 'Times New Roman', serif" },
  { label: "Courier New (Mono)", value: "'Courier New', Courier, monospace" },
  { label: "Arial", value: "Arial, Helvetica, sans-serif" },
  { label: "Verdana", value: "Verdana, Geneva, sans-serif" },
  { label: "Trebuchet MS", value: "'Trebuchet MS', sans-serif" },
  { label: "Palatino", value: "Palatino, 'Book Antiqua', serif" },
];

const WEIGHTS = [100, 200, 300, 400, 500, 600, 700, 800, 900];

const DEFAULT_TEXT =
  "The quick brown fox jumps over the lazy dog. Typography is the art of arranging type to make written language legible, readable, and appealing.";

export default function TypographyTester() {
  const [font, setFont] = useState(FONTS[0].value);
  const [size, setSize] = useState(18);
  const [lineHeight, setLineHeight] = useState(1.6);
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [weight, setWeight] = useState(400);
  const [color, setColor] = useState("#e5e5e5");
  const [text, setText] = useState(DEFAULT_TEXT);
  const [copied, setCopied] = useState(false);

  const css = `font-family: ${font};
font-size: ${size}px;
font-weight: ${weight};
line-height: ${lineHeight};
letter-spacing: ${letterSpacing}px;
color: ${color};`;

  const copyCss = () => {
    navigator.clipboard.writeText(css).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="grid sm:grid-cols-2 gap-6">
        {/* Font family */}
        <div className="space-y-2 sm:col-span-2">
          <label className="text-sm font-medium text-paper/85">Font family</label>
          <div className="flex flex-wrap gap-2">
            {FONTS.map((f) => (
              <button
                key={f.value}
                onClick={() => setFont(f.value)}
                style={{ fontFamily: f.value }}
                className={`px-3 py-1.5 rounded-[2px] text-sm transition-colors ${
                  font === f.value
                    ? "bg-accent text-paper"
                    : "bg-ink-2 text-muted hover:bg-ink-2 hover:text-paper"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Font size */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-paper/85">
            Font size — <span className="font-mono text-accent">{size}px</span>
          </label>
          <input
            type="range"
            min={10}
            max={72}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="w-full accent-accent"
          />
        </div>

        {/* Line height */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-paper/85">
            Line height — <span className="font-mono text-accent">{lineHeight.toFixed(1)}</span>
          </label>
          <input
            type="range"
            min={1.0}
            max={3.0}
            step={0.1}
            value={lineHeight}
            onChange={(e) => setLineHeight(parseFloat(e.target.value))}
            className="w-full accent-accent"
          />
        </div>

        {/* Letter spacing */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-paper/85">
            Letter spacing — <span className="font-mono text-accent">{letterSpacing}px</span>
          </label>
          <input
            type="range"
            min={-2}
            max={10}
            step={0.5}
            value={letterSpacing}
            onChange={(e) => setLetterSpacing(parseFloat(e.target.value))}
            className="w-full accent-accent"
          />
        </div>

        {/* Color */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-paper/85">Text colour</label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-10 h-10 rounded-[2px] border border-line cursor-pointer bg-transparent"
            />
            <span className="font-mono text-sm text-muted">{color.toUpperCase()}</span>
          </div>
        </div>

        {/* Font weight */}
        <div className="space-y-2 sm:col-span-2">
          <label className="text-sm font-medium text-paper/85">
            Font weight — <span className="font-mono text-accent">{weight}</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {WEIGHTS.map((w) => (
              <button
                key={w}
                onClick={() => setWeight(w)}
                style={{ fontWeight: w, fontFamily: font }}
                className={`px-3 py-1.5 rounded-[2px] text-sm transition-colors ${
                  weight === w
                    ? "bg-accent text-paper"
                    : "bg-ink-2 text-muted hover:bg-ink-2 hover:text-paper"
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Preview */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-paper/85">Preview</span>
          <span className="text-xs text-faint">Edit text below</span>
        </div>
        <div className="rounded-[2px] border border-line bg-ink p-6 min-h-32">
          <p
            style={{
              fontFamily: font,
              fontSize: `${size}px`,
              fontWeight: weight,
              lineHeight: lineHeight,
              letterSpacing: `${letterSpacing}px`,
              color: color,
            }}
          >
            {text}
          </p>
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          className="w-full mt-3 px-4 py-3 rounded-[2px] bg-ink-2 border border-line text-paper/85 text-sm focus:outline-none focus:border-accent resize-y"
          placeholder="Type your preview text here…"
        />
      </div>

      {/* Generated CSS */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-paper/85">Generated CSS</span>
          <button
            onClick={copyCss}
            className="px-3 py-1.5 rounded-[2px] bg-ink-2 text-muted hover:bg-ink-2 hover:text-paper text-sm transition-colors"
          >
            {copied ? "✓ Copied!" : "Copy CSS"}
          </button>
        </div>
        <pre className="rounded-[2px] bg-ink border border-line p-4 text-sm font-mono text-paper/80 overflow-x-auto whitespace-pre-wrap">
          {css}
        </pre>
      </div>
    </div>
  );
}
