import type { ReactElement, ReactNode } from "react";
import { Link } from "react-router-dom";
import { PageBackdrop } from "./PageBackdrop";
import { PAGE_CONTENT_CLASSES, type PageGlow } from "./pageLayout";

export interface PageFrameProps {
  title: string;
  /** Where the back link goes and its label, e.g. "Admin". */
  back: { to: string; label: string };
  /** The title's gradient stops, e.g. "from-hue-cyan via-hue-blue to-hue-violet". */
  titleGradient: string;
  blobs: readonly string[];
  glow?: PageGlow;
  /** Shown at the right of the back link's row, e.g. an external link. */
  headerAside?: ReactNode;
  children: ReactNode;
}

/**
 * The frame every workspace sub-page shares: backdrop, content wrapper,
 * back link and gradient title. Page content (subtitle, panels) goes in
 * children, so this holds the frame and nothing page-specific.
 */
export function PageFrame({ title, back, titleGradient, blobs, glow, headerAside, children }: PageFrameProps): ReactElement {
  const backLink = (
    <Link to={back.to} className="text-sm font-medium text-fg-muted transition-colors hover:text-fg">
      &larr; {back.label}
    </Link>
  );

  return (
    <div className="relative min-h-full overflow-hidden bg-surface">
      <PageBackdrop blobs={blobs} glow={glow} />

      <main className={PAGE_CONTENT_CLASSES}>
        {headerAside ? (
          <div className="flex items-center justify-between">
            {backLink}
            {headerAside}
          </div>
        ) : (
          backLink
        )}
        <h1
          className={`mt-4 bg-gradient-to-r ${titleGradient} bg-clip-text text-3xl font-black tracking-tight text-transparent sm:text-4xl`}
        >
          {title}
        </h1>
        {children}
      </main>
    </div>
  );
}
