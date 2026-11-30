import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ExperienceFallback } from "../ExperienceFallback";

describe("ExperienceFallback", () => {
  it("separates image semantics from status announcements", () => {
    render(<ExperienceFallback accent="emerald" reason="unavailable" />);

    expect(
      screen.getByRole("img", {
        name: "Static preview of a developer workspace",
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "WebGL is unavailable",
    );
  });
});
