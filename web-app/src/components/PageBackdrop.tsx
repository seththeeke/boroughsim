import type { ReactElement } from "react";
import type { PageGlow } from "./pageLayout";

const GLOW_MASK: Record<PageGlow, string> = {
  SHORT: "[mask-image:radial-gradient(ellipse_65%_45%_at_50%_0%,black,transparent)]",
  TALL: "[mask-image:radial-gradient(ellipse_65%_55%_at_50%_0%,black,transparent)]",
};

/**
 * A workspace page's decorative background: the aurora blobs and, if asked
 * for, the grid glow. Both are aria-hidden. Each blob string carries only
 * its animation, position, size and colour.
 */
export function PageBackdrop({ blobs, glow }: { blobs: readonly string[]; glow?: PageGlow }): ReactElement {
  return (
    <>
      <div aria-hidden="true" className="theme-aurora pointer-events-none absolute inset-0 overflow-hidden">
        {blobs.map((blob) => (
          <div key={blob} className={`absolute rounded-full blur-3xl ${blob}`} />
        ))}
      </div>
      {glow && <div aria-hidden="true" className={`bg-grid-glow pointer-events-none absolute inset-0 ${GLOW_MASK[glow]}`} />}
    </>
  );
}
