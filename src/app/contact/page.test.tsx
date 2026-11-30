import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import ContactPage from "./page";

const originalBookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;

afterEach(() => {
  if (originalBookingUrl === undefined) {
    delete process.env.NEXT_PUBLIC_BOOKING_URL;
  } else {
    process.env.NEXT_PUBLIC_BOOKING_URL = originalBookingUrl;
  }
});

describe("ContactPage booking link", () => {
  it("renders a valid HTTPS booking URL", () => {
    process.env.NEXT_PUBLIC_BOOKING_URL = "https://booking.example.com/hamid";

    render(<ContactPage />);

    expect(
      screen.getByRole("link", { name: /book a conversation/i }),
    ).toHaveAttribute("href", "https://booking.example.com/hamid");
  });

  it.each([
    "javascript:alert(1)",
    "https://user:password@booking.example.com/hamid",
  ])("does not render a booking link for unsafe URL %s", (bookingUrl) => {
    process.env.NEXT_PUBLIC_BOOKING_URL = bookingUrl;
    render(<ContactPage />);

    expect(
      screen.queryByRole("link", { name: /book a conversation/i }),
    ).not.toBeInTheDocument();
  });
});
