import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { PageFrame } from "../../src/components/PageFrame";
import { PAGE_CONTENT_CLASSES } from "../../src/components/pageLayout";

describe("PageFrame", () => {
  it("renders the back link, gradient title, backdrop and children inside the shared content wrapper", () => {
    const { container } = render(
      <MemoryRouter>
        <PageFrame
          title="Ingestion"
          back={{ to: "/monitoring", label: "Monitoring" }}
          titleGradient="from-hue-cyan via-hue-blue to-hue-violet"
          blobs={["animate-aurora-1 bg-cyan-500/25"]}
          glow="SHORT"
        >
          <p>Page body</p>
        </PageFrame>
      </MemoryRouter>
    );

    expect(screen.getByRole("link", { name: "← Monitoring" })).toHaveAttribute("href", "/monitoring");
    const heading = screen.getByRole("heading", { level: 1, name: "Ingestion" });
    expect(heading).toHaveClass("bg-gradient-to-r", "from-hue-cyan", "via-hue-blue", "to-hue-violet", "bg-clip-text");
    expect(screen.getByRole("main")).toHaveClass(...PAGE_CONTENT_CLASSES.split(" "));
    expect(screen.getByRole("main")).toContainElement(screen.getByText("Page body"));
    expect(container.querySelector(".theme-aurora")).not.toBeNull();
    expect(container.querySelector(".bg-grid-glow")).not.toBeNull();
  });

  it("puts the header aside on the back link's row when given", () => {
    render(
      <MemoryRouter>
        <PageFrame
          title="Pipeline"
          back={{ to: "/monitoring", label: "Monitoring" }}
          titleGradient="from-hue-violet via-hue-blue to-hue-cyan"
          blobs={[]}
          headerAside={<a href="https://example.com">External</a>}
        >
          <p>Body</p>
        </PageFrame>
      </MemoryRouter>
    );

    const backLink = screen.getByRole("link", { name: "← Monitoring" });
    const aside = screen.getByRole("link", { name: "External" });
    expect(backLink.parentElement).toBe(aside.parentElement);
    expect(backLink.parentElement).toHaveClass("flex", "justify-between");
  });
});
