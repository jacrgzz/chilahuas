import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BrandAnnouncement } from "@/components/brand-announcement";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("Announcement playback", () => {
  it("advances automatically and stops when paused", () => {
    vi.useFakeTimers();
    render(<BrandAnnouncement />);
    const first = screen.getByTestId("announcement-message").textContent;
    act(() => vi.advanceTimersByTime(4500));
    const second = screen.getByTestId("announcement-message").textContent;
    expect(second).not.toBe(first);
    fireEvent.click(screen.getByRole("button", { name: "Pausar carrusel" }));
    act(() => vi.advanceTimersByTime(9000));
    expect(screen.getByTestId("announcement-message").textContent).toBe(second);
    fireEvent.click(screen.getByRole("button", { name: "Reanudar carrusel" }));
    act(() => vi.advanceTimersByTime(4500));
    expect(screen.getByTestId("announcement-message").textContent).not.toBe(second);
  });

  it("does not start automatically when reduced motion is preferred", () => {
    vi.useFakeTimers();
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    vi.spyOn(window, "matchMedia").mockReturnValue({ ...media, matches: true });
    render(<BrandAnnouncement />);
    const first = screen.getByTestId("announcement-message").textContent;
    act(() => vi.advanceTimersByTime(9000));
    expect(screen.getByTestId("announcement-message").textContent).toBe(first);
    expect(screen.getByRole("button", { name: "Reanudar carrusel" })).toBeInTheDocument();
  });
});