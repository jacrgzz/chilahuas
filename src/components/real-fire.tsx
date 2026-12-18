import { useEffect, useRef, useState } from "react";

/** Only loads footage when its title is in view; motion is controlled by the page. */
export function RealFire({ src, poster, paused }: { src: string; poster: string; paused: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false));
    observer.observe(video);
    const title = video.closest(".fire-title");
    const intensify = () => { video.playbackRate = 1.15; };
    const soften = () => { video.playbackRate = 0.65; };
    video.playbackRate = 0.65;
    title?.addEventListener("mouseenter", intensify);
    title?.addEventListener("mouseleave", soften);
    return () => {
      observer.disconnect();
      title?.removeEventListener("mouseenter", intensify);
      title?.removeEventListener("mouseleave", soften);
    };
  }, []);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (visible && !paused) void video.play().catch(() => {});
    else video.pause();
  }, [visible, paused]);
  return <span className="real-fire" aria-hidden="true"><video ref={ref} src={visible ? src : undefined} poster={poster} muted loop playsInline preload="none" /></span>;
}