import { useEffect, useState } from "react";
import { Flame, Pause, Play } from "lucide-react";

const messages = ["ORGULLOSAMENTE CHIHUAHUENSE", "CARNE SECA Y MACHACA ARTESANAL", "SABOR QUE PRENDE. TRADICIÓN QUE PERDURA."];

export function BrandAnnouncement() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!preference.matches);
    const changed = () => setPlaying(!preference.matches);
    preference.addEventListener("change", changed);
    return () => preference.removeEventListener("change", changed);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setIndex(value => (value + 1) % messages.length), 4500);
    return () => window.clearInterval(timer);
  }, [playing]);
  return (
    <div className="announcement" role="region" aria-label="Novedades de Chilahuas">
      <span className="chihuahua-mark" role="img" aria-label="Chihuahua con fuego">
        <svg viewBox="0 0 50 50" aria-hidden="true"><path d="M41.5,21.8 L40.9,22.8 L41.4,23.1 L41.2,23.5 L39.0,25.6 L38.1,28.1 L37.5,28.0 L37.9,28.7 L37.3,28.9 L37.3,30.2 L38.0,34.1 L38.6,34.4 L37.5,35.2 L38.4,36.6 L36.0,36.6 L34.8,36.1 L34.5,36.3 L35.0,36.7 L33.7,37.3 L33.2,38.5 L32.2,38.7 L29.8,37.8 L29.1,38.3 L27.6,38.3 L23.7,36.0 L23.0,36.5 L22.4,38.6 L22.7,39.0 L21.5,39.9 L20.9,41.4 L21.3,42.2 L20.8,43.0 L19.6,44.0 L17.8,43.0 L17.1,43.3 L15.6,40.8 L13.2,40.3 L11.7,37.4 L11.7,36.0 L11.0,35.4 L11.0,34.8 L8.6,34.8 L7.6,34.3 L8.0,32.2 L7.2,30.5 L6.3,29.9 L6.4,29.0 L5.3,28.0 L5.5,27.4 L5.0,27.0 L6.3,26.3 L7.1,26.7 L8.4,25.8 L7.4,25.2 L7.3,24.1 L7.6,21.8 L8.5,20.6 L8.6,18.4 L8.0,16.5 L8.5,14.6 L8.2,14.3 L8.4,13.5 L7.8,11.0 L6.8,9.7 L7.3,8.8 L6.7,6.9 L10.3,6.9 L10.3,4.0 L21.8,4.2 L23.3,6.1 L24.9,6.7 L28.5,10.0 L30.3,10.7 L31.7,11.9 L32.0,13.0 L32.9,14.0 L33.1,16.2 L34.0,17.7 L37.2,19.9 L40.4,21.0 L41.5,21.8 Z" /></svg>
        <Flame size={15} aria-hidden="true" />
      </span>
      <div className="announcement-window"><span key={index} className="announcement-message" data-testid="announcement-message">{messages[index]}</span></div>
      <button type="button" className="announcement-control" onClick={() => setPlaying(value => !value)} aria-label={playing ? "Pausar carrusel" : "Reanudar carrusel"} title={playing ? "Pausar carrusel" : "Reanudar carrusel"}>
        {playing ? <Pause size={13} /> : <Play size={13} />}
      </button>
    </div>
  );
}
