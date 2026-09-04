import { useEffect, useRef } from "react";
import "./styles/Cursor.css";

/**
 * Custom cursor.
 *
 * - No GSAP: one RAF loop lerps the position and writes a transform directly,
 *   which stays on the compositor instead of queuing 60 tweens a second.
 * - Hover states are resolved by delegation on `document` via [data-cursor],
 *   so new elements pick them up with no extra listeners.
 *
 * States: `disable` (hide), `icons` (snap to the element's box),
 * `view` (grow into a labelled disc for project cards).
 */
const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current!;
    const mousePos = { x: 0, y: 0 };
    const cursorPos = { x: 0, y: 0 };
    let hover = false;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
    };
    // passive:true → browser knows this never calls preventDefault, no scroll delay
    document.addEventListener("mousemove", onMouseMove, { passive: true });

    const loop = () => {
      if (!hover) {
        const delay = 6;
        cursorPos.x += (mousePos.x - cursorPos.x) / delay;
        cursorPos.y += (mousePos.y - cursorPos.y) / delay;
        cursor.style.transform = `translate(${cursorPos.x}px, ${cursorPos.y}px)`;
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest<HTMLElement>(
        "[data-cursor]"
      );
      if (!target) return;
      const type = target.dataset.cursor;

      if (type === "icons") {
        const rect = target.getBoundingClientRect();
        cursor.classList.add("cursor-icons");
        cursor.style.transform = `translate(${rect.left}px, ${rect.top}px)`;
        cursor.style.setProperty("--cursorH", `${rect.height}px`);
        hover = true;
      }
      if (type === "disable") {
        cursor.classList.add("cursor-disable");
      }
      if (type === "view") {
        cursor.classList.add("cursor-view");
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest<HTMLElement>(
        "[data-cursor]"
      );
      if (!target) return;
      cursor.classList.remove("cursor-disable", "cursor-icons", "cursor-view");
      hover = false;
    };

    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  return (
    <div className="cursor-main" ref={cursorRef}>
      <span className="cursor-label">OPEN</span>
    </div>
  );
};

export default Cursor;
