import { test, expect } from "@playwright/test";

test.describe("Interactive 3D developer workspace", () => {
  test("renders controls and keeps fallback semantics", async ({ page }) => {
    await page.goto("/experience");

    await expect(
      page.getByRole("heading", { name: "Developer workspace" }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Use Emerald accent" }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Use wireframe mode" }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Reset view" }),
    ).toBeVisible();
  });

  test("accent, wireframe and reset controls respond", async ({ page }) => {
    await page.goto("/experience");

    const emerald = page.getByRole("button", {
      name: "Use Emerald accent",
    });
    await emerald.click();
    await expect(emerald).toHaveAttribute("aria-pressed", "true");

    const wireframe = page.getByRole("button", {
      name: "Use wireframe mode",
    });
    await wireframe.click();
    await expect(
      page.getByRole("button", { name: "Use solid mode" }),
    ).toHaveAttribute("aria-pressed", "true");

    await page.getByRole("button", { name: "Reset view" }).click();
  });

  test("has no horizontal overflow at mobile width", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto("/experience");

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("Work page links to the experience in the same tab", async ({ page }) => {
    await page.goto("/work");
    const link = page.getByRole("link", {
      name: "Open the 3D developer workspace",
    });
    await expect(link).toBeVisible();
    await expect(link).not.toHaveAttribute("target", "_blank");
  });
});
