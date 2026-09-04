import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import Lenis from "lenis";
import "./styles/Navbar.css";
import { personalInfo } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

/**
 * Smooth scroll is Lenis, driven off the GSAP ticker so smooth-scroll and
 * every ScrollTrigger share a single RAF tick. `lagSmoothing(0)` stops GSAP
 * capping delta on slow frames, which used to make scrubbed timelines stutter
 * as scrolling began.
 *
 * Exported so ProjectModal (and initialFX) can pause/resume the page scroll.
 */
export let lenis: Lenis | null = null;

const SECTIONS = [
  { id: "about", label: "ABOUT" },
  { id: "work", label: "WORK" },
  { id: "techstack", label: "STACK" },
  { id: "contact", label: "CONTACT" },
];

const Navbar = () => {
  const [activeId, setActiveId] = useState<string>("");
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    lenis = new Lenis({
      duration: reduce ? 0 : 1.25,
      // expo-out: fast start, long glide to rest
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
      infinite: false,
    });

    // Single RAF for Lenis + GSAP. Keep the reference so cleanup can remove it.
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    lenis.on("scroll", ScrollTrigger.update);

    // Top-of-page progress bar, written as a transform (composited, no layout)
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      progressRef.current?.style.setProperty("transform", `scaleX(${p})`);
    };
    lenis.on("scroll", onScroll);
    onScroll();

    // Paused until the loading screen hands over (see utils/initialFX.ts)
    lenis.stop();
    lenis.scrollTo(0, { immediate: true });

    // ---- nav link → smooth scroll ----
    const links =
      document.querySelectorAll<HTMLAnchorElement>(".header ul a");
    const onLinkClick = (e: Event) => {
      const el = e.currentTarget as HTMLAnchorElement;
      const section = el.getAttribute("data-href");
      if (!section) return;
      e.preventDefault();
      lenis?.scrollTo(section, { offset: 0, duration: reduce ? 0 : 1.5 });
    };
    links.forEach((el) => el.addEventListener("click", onLinkClick));

    /**
     * ---- active section highlighting ----
     * Measured off live rects rather than ScrollTrigger toggles: #work is
     * pinned and #techstack mounts lazily, so trigger positions were stale at
     * first paint and lit up STACK while the hero was still on screen.
     *
     * A section is active when it straddles the viewport midpoint; nothing is
     * active over the hero, which is the correct resting state.
     */
    const syncActive = () => {
      const mid = window.innerHeight / 2;
      let current = "";
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const { top, bottom } = el.getBoundingClientRect();
        if (top <= mid && bottom >= mid) current = id;
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };
    lenis.on("scroll", syncActive);
    syncActive();

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      links.forEach((el) => el.removeEventListener("click", onLinkClick));
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span ref={progressRef} />
      </div>

      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          <span className="navbar-mark" />
          {personalInfo.name}
        </a>
        <a
          href={`mailto:${personalInfo.email}`}
          className="navbar-connect"
          data-cursor="disable"
        >
          {personalInfo.email}
        </a>
        <ul>
          {SECTIONS.map(({ id, label }) => (
            <li key={id} className={activeId === id ? "nav-active" : ""}>
              <a data-href={`#${id}`} href={`#${id}`}>
                <HoverLinks text={label} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
