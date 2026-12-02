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
        onRotateLeft={vi.fn()}
        onRotateRight={vi.fn()}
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
        onRotateLeft={vi.fn()}
        onRotateRight={vi.fn()}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Use Amber accent" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("button", { name: "Use solid mode" }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("supports keyboard activation for scene rotation", async () => {
    const user = userEvent.setup();
    const onRotateLeft = vi.fn();
    const onRotateRight = vi.fn();

    render(
      <ExperienceControls
        accent="indigo"
        wireframe={false}
        onAccentChange={vi.fn()}
        onWireframeChange={vi.fn()}
        onReset={vi.fn()}
        onRotateLeft={onRotateLeft}
        onRotateRight={onRotateRight}
      />,
    );

    const left = screen.getByRole("button", { name: "Rotate left" });
    expect(left).toHaveTextContent("Rotate left");
    left.focus();
    await user.keyboard("{Enter}");
    expect(onRotateLeft).toHaveBeenCalledOnce();

    const right = screen.getByRole("button", { name: "Rotate right" });
    expect(right).toHaveTextContent("Rotate right");
    right.focus();
    await user.keyboard(" ");
    expect(onRotateRight).toHaveBeenCalledOnce();
  });
});
