import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/cn";

type EditorialPhotoProps = {
  src: string;
  /** Describes the photograph for screen readers; never shown on the page. */
  alt: string;
  objectPosition?: CSSProperties["objectPosition"];
  sizes: string;
  eager?: boolean;
  className?: string;
  /** Optional text overlaid on the photograph. */
  children?: ReactNode;
};

/**
 * Full-bleed editorial photograph. When it has overlaid text, a dark gradient at the bottom keeps
 * that text readable.
 * Height and grid placement come from `className`; on small screens it is at least 420px tall.
 */
export function EditorialPhoto({
  src,
  alt,
  objectPosition = "center center",
  sizes,
  eager = false,
  className,
  children,
}: EditorialPhotoProps) {
  return (
    <figure
      className={cn(
        "relative box-border block overflow-hidden bg-cafe-900 p-0 lte900:h-auto lte900:min-h-[420px]",
        Boolean(children) &&
          "after:pointer-events-none after:absolute after:inset-[35%_0_0] after:z-1 after:bg-[linear-gradient(to_bottom,transparent,rgba(31,25,21,.72))] after:content-['']",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        className="z-0 block object-cover"
        style={{ objectPosition }}
      />
      {children}
    </figure>
  );
}
