import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { PageBackdrop } from "../../src/components/PageBackdrop";

describe("PageBackdrop", () => {
  it("renders one aria-hidden aurora blob per entry, with the shared blob classes", () => {
    const { container } = render(<PageBackdrop blobs={["animate-aurora-1 bg-cyan-500/25", "animate-aurora-2 bg-blue-600/15"]} />);

    const aurora = container.querySelector(".theme-aurora");
    expect(aurora).toHaveAttribute("aria-hidden", "true");
    const blobs = aurora?.querySelectorAll("div") ?? [];
    expect(blobs).toHaveLength(2);
    expect(blobs[0]).toHaveClass("absolute", "rounded-full", "blur-3xl", "animate-aurora-1", "bg-cyan-500/25");
    expect(blobs[1]).toHaveClass("animate-aurora-2", "bg-blue-600/15");
  });

  it("renders no grid glow when none is asked for", () => {
    const { container } = render(<PageBackdrop blobs={[]} />);

    expect(container.querySelector(".bg-grid-glow")).toBeNull();
  });

  it.each([
    ["SHORT", "ellipse_65%_45%"],
    ["TALL", "ellipse_65%_55%"],
  ] as const)("renders the %s grid glow with its mask", (glow, mask) => {
    const { container } = render(<PageBackdrop blobs={[]} glow={glow} />);

    const glowDiv = container.querySelector(".bg-grid-glow");
    expect(glowDiv).toHaveAttribute("aria-hidden", "true");
    expect(glowDiv?.className).toContain(mask);
  });
});
