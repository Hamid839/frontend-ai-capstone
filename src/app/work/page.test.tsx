import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import WorkPage from "./page";

describe("Work page landmarks", () => {
  it("gives each case-study region a distinct accessible name", () => {
    render(<WorkPage />);

    expect(
      screen.getByRole("region", {
        name: "MedNoviAI — Patient-side contributions case study",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "FocusBoard case study" }),
    ).toBeInTheDocument();
  });
});
