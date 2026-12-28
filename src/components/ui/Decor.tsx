import Image from "next/image";
import type { CSSProperties } from "react";

type Props = {
  src: string;
  /** Size of the artwork before rotation, from Figma */
  width: number;
  height: number;
  /** Size of the rotated bounding box, from Figma */
  box?: [number, number];
  rotate?: number;
  flip?: boolean;
  /** Position of the bounding box */
  style: CSSProperties;
  className?: string;
};

/** Decorative artwork from Figma. Hidden from assistive technology. */
export function Decor({ src, width, height, box = [width, height], rotate = 0, flip, style, className = "" }: Props) {
  return (
    <div aria-hidden className={`pointer-events-none absolute flex items-center justify-center ${className}`} style={{ width: box[0], height: box[1], ...style }}>
      <Image
        src={src} alt="" width={Math.round(width)} height={Math.round(height)}
        className="max-w-none shrink-0"
        style={{ width, height, transform: `rotate(${rotate}deg)${flip ? " scaleY(-1)" : ""}` }}
      />
    </div>
  );
}
