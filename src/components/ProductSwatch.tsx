import type { Material } from "../data/products";

interface ProductSwatchProps {
  swatch: string;
  material: Material;
  name: string;
  className?: string;
}

/**
 * Renders a stylized bracelet illustration using CSS gradients instead of photography,
 * so the catalog stays self-contained without external image assets.
 */
export function ProductSwatch({ swatch, material, name, className = "" }: ProductSwatchProps) {
  const isBeaded = material === "beaded";

  return (
    <div
      role="img"
      aria-label={name}
      className={`relative flex aspect-square items-center justify-center overflow-hidden bg-fog ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.5),transparent_60%)]" />
      {isBeaded ? (
        <div className={`flex w-3/4 -rotate-6 flex-wrap justify-center gap-2 bg-gradient-to-br ${swatch} bg-clip-text`}>
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className={`h-6 w-6 rounded-full bg-gradient-to-br ${swatch} shadow-inner ring-1 ring-black/10 md:h-7 md:w-7`}
            />
          ))}
        </div>
      ) : (
        <div
          className={`h-2/3 w-2/3 rounded-full bg-gradient-to-br ${swatch} shadow-[inset_0_2px_6px_rgba(0,0,0,0.25),0_8px_20px_rgba(0,0,0,0.12)]`}
        >
          <div className="h-full w-full rounded-full border-[10px] border-white/10" />
        </div>
      )}
    </div>
  );
}
