import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ExperienceControls } from "../ExperienceControls";

describe("ExperienceControls", () => {
  it("exposes accent, mode and reset controls", async () => {
    const user = userEvent.setup();
    const onAccentChange = vi.fn();
    const onWireframeChange = vi.fn();
    const onReset = vi.fn();

    render(
      <ExperienceControls
        accent="indigo"
        wireframe={false}
        onAccentChange={onAccentChange}
        onWireframeChange={onWireframeChange}
        onReset={onReset}
      />,
    );

    await user.click(
      screen.getByRole("button", { name: "Use Emerald accent" }),
    );
    expect(onAccentChange).toHaveBeenCalledWith("emerald");

    await user.click(
      screen.getByRole("button", { name: "Use wireframe mode" }),
    );
    expect(onWireframeChange).toHaveBeenCalledWith(true);

    await user.click(screen.getByRole("button", { name: "Reset view" }));
    expect(onReset).toHaveBeenCalledOnce();
  });

  it("announces the selected accent and current display mode", () => {
    render(
      <ExperienceControls
        accent="amber"
        wireframe
        onAccentChange={vi.fn()}
        onWireframeChange={vi.fn()}
        onReset={vi.fn()}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Use Amber accent" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("button", { name: "Use solid mode" }),
    ).toHaveAttribute("aria-pressed", "true");
  });
});
