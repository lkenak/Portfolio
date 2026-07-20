const GRAIN_TEXTURE_SVG =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIxIi8+PC9zdmc+";

/**
 * Fond blueprint statique : trame de plan, vignettage doux, grain papier.
 * Zéro JavaScript côté client — le mouvement vient du parallax au scroll.
 */
export default function BlueprintBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-ink" aria-hidden="true">
      <div className="absolute inset-0 bp-grid" />
      {/* Vignettage : assombrit les bords, concentre la lecture */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 50% 32%, transparent 0%, rgba(11,12,16,0.72) 100%)",
        }}
      />
      {/* Grain papier */}
      <div
        className="absolute inset-0 opacity-[0.025] mix-blend-overlay bg-repeat"
        style={{ backgroundImage: `url('${GRAIN_TEXTURE_SVG}')` }}
      />
    </div>
  );
}
