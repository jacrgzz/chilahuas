import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, Check, Flame, Menu, X, Truck, Leaf, ShieldCheck, MessageCircle } from "lucide-react";
import { BrandAnnouncement } from "@/components/brand-announcement";
import { RealFire } from "@/components/real-fire";
import fireClip from "@/assets/chilahuas-llamas.mp4.asset.json";
import firePoster from "@/assets/chilahuas-llamas.jpg.asset.json";
import logo from "@/assets/chilahuas-logo.webp.asset.json";
import hero from "@/assets/carne-seca-portada.png.asset.json";
import machaca from "@/assets/machaca-artesanal.png.asset.json";
import packs from "@/assets/chilahuas-productos.png.asset.json";

const orderLink = (text = "¡Hola, Chilahuas! Quiero hacer un pedido.") => `https://wa.me/529991793956?text=${encodeURIComponent(text)}`;
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Chilahuas Fire Dept. | Carne seca artesanal de Chihuahua" },
    { name: "description", content: "Sabor que prende, tradición que perdura. Carne seca y machaca artesanal chihuahuense. Conoce nuestros sabores y pide directo por WhatsApp." },
    { property: "og:title", content: "Chilahuas Fire Dept. · Sabor que prende" },
    { property: "og:description", content: "Carne seca y machaca artesanal de Chihuahua. Haz tu pedido directo por WhatsApp." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [firePaused, setFirePaused] = useState(true);
  useEffect(() => {
    setReady(true);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setFirePaused(preference.matches);
    const changed = () => setFirePaused(preference.matches);
    preference.addEventListener("change", changed);
    return () => preference.removeEventListener("change", changed);
  }, []);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMobileOpen(false); } };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <div className="site-shell">
      <BrandAnnouncement />

      <header className="site-header">
        <a href="#inicio" className="brand" aria-label="Chilahuas, inicio"><img src={logo.url} alt="" /><span>CHILAHUAS<small>FIRE DEPT. · CARNE SECA</small></span></a>
        <nav className="desktop-nav" aria-label="Navegación principal"><a href="#inicio" className="active">INICIO</a><a href="#menu">NUESTRO MENÚ</a><a href="#tradicion">LA TRADICIÓN</a><a href="#pedidos">¿CÓMO PEDIR?</a><a href="#contacto">CONTACTO</a></nav>
        <div className="header-actions"><a href={orderLink()} target="_blank" rel="noopener noreferrer" className="button nav-order">PEDIR AHORA</a><button className="menu-toggle" aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button></div>
      </header>
      {mobileOpen && <nav className="mobile-nav" aria-label="Navegación móvil">{[["inicio", "INICIO"], ["menu", "NUESTRO MENÚ"], ["tradicion", "LA TRADICIÓN"], ["pedidos", "¿CÓMO PEDIR?"], ["contacto", "CONTACTO"]].map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMobileOpen(false)}>{label}</a>)}</nav>}
      <main>
        <section className="hero" id="inicio">
          <img className="hero-photo" src={hero.url} alt="Carne seca con chilito sobre una tabla de madera rústica" fetchPriority="high" />
          <div className="hero-shade" />
          <div className="hero-inner"><div className="hero-copy"><h1 className="fire-title"><RealFire src={fireClip.url} poster={firePoster.url} paused={firePaused} /><span className="fire-ink">SABOR QUE<br /><span>PRENDE.</span></span></h1><h2>TRADICIÓN QUE PERDURA.</h2><p>Carne seca y machaca artesanal, con el carácter del norte y el sabor de lo bien hecho.</p><div className="hero-buttons"><a className="button" href={orderLink()} target="_blank" rel="noopener noreferrer">PEDIR AHORA</a><a href="#menu" className="button button-outline">EXPLORAR MENÚ</a></div><div className="hero-phone"><span className="status-dot" /> Pedidos directos <a href={orderLink()} target="_blank" rel="noopener noreferrer">9991 793956</a><span>·</span><a href="tel:+526141065387">614 106 5387</a></div><button type="button" className="fire-motion-control" onClick={() => setFirePaused(value => !value)}>{firePaused ? "REANUDAR FUEGO" : "PAUSAR FUEGO"}</button></div><img className="hero-emblem" src={logo.url} alt="Chilahuas Fire Dept. · Honor, coraje y sabor que prende" /><a href="#menu" className="hero-scroll">DESCUBRE EL SABOR <ArrowDown size={15} /></a></div>
        </section>
        <div className="quality-strip"><span><Leaf size={17} /> 100% NATURAL</span><i>✦</i><span><ShieldCheck size={17} /> SIN CONSERVADORES</span><i>✦</i><span><Flame size={17} /> ALTO EN PROTEÍNA</span><i>✦</i><span>HECHA CON PASIÓN EN CHIHUAHUA</span></div>
        <section className="products section-wrap" id="menu"><div className="section-title"><p className="eyebrow">EL SABOR DEL NORTE, EN CADA BOCADO</p><h2>NUESTROS <span>IMPRESCINDIBLES.</span></h2><p>Dos clásicos. Una misma pasión por hacer las cosas bien.</p></div><div className="product-grid">
          <article className="product-card"><div className="product-image"><img src={hero.url} alt="Carne seca artesanal con chilito" loading="lazy" /><span className="product-stamp"><Flame size={13} /> SABOR QUE PRENDE</span></div><div className="product-content"><div className="product-heading"><h3>CARNE SECA</h3><div className="price">$130<small>MXN / 100 g</small></div></div><p>El auténtico antojo norteño. Sabor intenso, textura única y carne seleccionada que se disfruta hasta el último bocado.</p><div className="flavor-tags"><span><Leaf size={12} /> Natural</span><span><Flame size={12} /> Con chilito</span></div><a className="button product-order" href={orderLink("¡Hola, Chilahuas! Quiero pedir carne seca de 100 g ($130). ¿Qué sabores tienen disponibles?")} target="_blank" rel="noopener noreferrer">PEDIR AHORA</a></div></article>
          <article className="product-card"><div className="product-image"><img src={machaca.url} alt="Machaca artesanal deshebrada en un tazón" loading="lazy" /><span className="product-stamp">TRADICIÓN DE CASA</span></div><div className="product-content"><div className="product-heading"><h3>MACHACA</h3><div className="price">$110<small>MXN / 100 g</small></div></div><p>Finamente deshebrada, llena de tradición. La compañera perfecta de unos huevos, un burrito o tu receta favorita.</p><div className="flavor-tags"><span><Check size={12} /> Tradicional</span><span><Leaf size={12} /> 100% natural</span></div><a className="button product-order" href={orderLink("¡Hola, Chilahuas! Quiero pedir machaca de 100 g ($110). ¿Me ayudan con mi pedido?")} target="_blank" rel="noopener noreferrer">PEDIR AHORA</a></div></article>
        </div><p className="menu-note">Precios en pesos mexicanos. Consulta disponibilidad y costo de envío por WhatsApp.</p></section>
        <section className="tradition section-wrap" id="tradicion"><div className="tradition-photo"><img src={packs.url} alt="Paquetes de carne seca Chilahuas natural y enchilada" loading="lazy" /><div className="photo-caption">DE CHIHUAHUA. CON CARÁCTER.</div></div><div className="tradition-copy"><p className="eyebrow">RAÍCES NORTEÑAS. ESPÍRITU DE FUEGO.</p><h2>NO ES SOLO CARNE SECA.<br /><span>ES NUESTRA TRADICIÓN.</span></h2><p>En el norte, el buen sabor no necesita presentación. Se comparte en la mesa, acompaña el camino y convierte cualquier momento en una buena historia.</p><p>Chilahuas nace con ese espíritu: carne seca artesanal, sabores honestos y una pasión que se nota en cada bocado. Natural o con chilito, aquí el sabor tiene carácter.</p><div className="tradition-values"><div><ShieldCheck /><span>Carne seleccionada<small>La calidad va primero.</small></span></div><div><Flame /><span>Esencia artesanal<small>Hecha con pasión, sin atajos.</small></span></div></div><a href={orderLink()} className="button text-link" target="_blank" rel="noopener noreferrer">PEDIR AHORA</a></div></section>
        <section className="how-to section-wrap" id="pedidos"><div className="section-title"><h2>TU PEDIDO, <span>ASÍ DE FÁCIL.</span></h2></div><div className="steps"><div><span className="step-number">01</span><Flame /><h3>ELIGE TU FAVORITO</h3><p>Carne seca o machaca. Natural o con chilito. Tú pones el antojo.</p></div><div><span className="step-number">02</span><MessageCircle /><h3>ESCRÍBENOS</h3><p>Envíanos tu pedido por WhatsApp. Te confirmamos disponibilidad y el total.</p></div><div><span className="step-number">03</span><Truck /><h3>RECIBE Y DISFRUTA</h3><p>Comparte tu ubicación y consulta la cobertura de entrega. ¡A disfrutar!</p></div></div><div className="delivery"><Truck size={28} /><div><h3>EL SABOR LLEGA A TU PUERTA.</h3><p>Envíos a domicilio. Consulta tu zona y el costo de entrega.</p></div><a href={orderLink("¡Hola, Chilahuas! Quiero consultar si hacen entregas en mi zona.")} className="button text-link" target="_blank" rel="noopener noreferrer">CONTACTAR</a></div></section>
        <section className="contact-section" id="contacto"><div className="contact-content"><Flame className="contact-flame" size={32} /><p className="eyebrow">¿SE TE ANTOJÓ? NO LO PIENSES MÁS.</p><h2 className="fire-title"><RealFire src={fireClip.url} poster={firePoster.url} paused={firePaused} /><span className="fire-ink">ENCIENDE <span>EL ANTOJO.</span></span></h2><p>Haz tu pedido directo. Nosotros ponemos el sabor.</p><div className="contact-numbers"><div><a className="contact-number" href={orderLink()} target="_blank" rel="noopener noreferrer">9991 793956</a><span className="contact-number-label">WHATSAPP</span></div><div><a className="contact-number" href="tel:+526141065387">614 106 5387</a><span className="contact-number-label">LLÁMANOS</span></div></div><a className="button" href={orderLink()} target="_blank" rel="noopener noreferrer">CONTACTAR</a></div></section>
      </main>
      <footer className="site-footer"><div className="footer-top"><a className="brand" href="#inicio"><img src={logo.url} alt="Logo Chilahuas" /><span>CHILAHUAS<small>FIRE DEPT. · CARNE SECA</small></span></a><p>Honor. Coraje. Y mucho sabor.<br /><span>Orgullosamente chihuahuense.</span></p></div><div className="footer-bottom"><span>© 2026 Chilahuas Fire Dept. Todos los derechos reservados.</span><span>HECHA CON PASIÓN, PARA GENTE QUE SABE DE SABOR.</span></div></footer>
      {ready && <a className="floating-whatsapp" href={orderLink()} target="_blank" rel="noopener noreferrer" aria-label="Hacer pedido por WhatsApp"><svg viewBox="0 0 32 32" width="29" height="29" fill="currentColor" aria-hidden="true"><path d="M16 .9A15 15 0 0 0 3.1 23.5L1 31l7.7-2A15.1 15.1 0 1 0 16 .9Zm0 27.5c-2.2 0-4.4-.6-6.3-1.7l-.5-.3-4.6 1.2 1.2-4.5-.3-.5A12.5 12.5 0 1 1 16 28.4Zm6.9-9.3c-.4-.2-2.2-1.1-2.6-1.2-.3-.1-.6-.2-.8.2-.3.4-1 1.2-1.2 1.4-.2.3-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7.4-.6c.1-.2 0-.4 0-.6l-1.2-2.7c-.3-.7-.6-.6-.8-.6h-.7c-.3 0-.7.1-1 .5s-1.3 1.3-1.3 3.1 1.3 3.5 1.5 3.8c.2.2 2.7 4.1 6.5 5.7.9.4 1.6.6 2.2.8.9.3 1.7.3 2.3.1.7-.1 2.2-.9 2.5-1.7.3-.9.3-1.6.2-1.7-.1-.2-.3-.3-.7-.5Z" /></svg></a>}

    </div>
  );
}
