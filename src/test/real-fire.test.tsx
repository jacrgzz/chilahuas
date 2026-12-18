import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { RealFire } from "@/components/real-fire";

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it("increases flame playback on title hover and softens it on leave", () => {
  vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} });
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  const { container } = render(<h1 className="fire-title"><RealFire src="/fire.mp4" poster="/fire.png" paused /></h1>);
  const title = container.querySelector("h1");
  const video = container.querySelector("video");
  expect(video?.playbackRate).toBe(0.65);
  title?.dispatchEvent(new MouseEvent("mouseenter"));
  expect(video?.playbackRate).toBe(1.15);
  title?.dispatchEvent(new MouseEvent("mouseleave"));
  expect(video?.playbackRate).toBe(0.65);
});