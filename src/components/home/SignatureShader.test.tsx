import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SignatureShader } from "./SignatureShader";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("SignatureShader", () => {
  it("keeps the static gradient available when WebGL is unavailable", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(
      () => null,
    );

    const { container } = render(<SignatureShader />);

    expect(container.querySelector(".signature-hero__fallback")).toBeTruthy();
    expect(container.querySelector(".signature-hero__shader")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(container.querySelector("canvas")).not.toHaveAttribute("data-ready");
  });
});
