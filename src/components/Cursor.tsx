import { useEffect, useRef } from "react";
import "./styles/Cursor.css";

/**
 * A ring and a dot that glide after the pointer, plus a "VIEW" disc over
 * anything marked data-cursor="view".
 *
 * The native pointer stays visible, so aiming and clicking never feel delayed.
 * One requestAnimationFrame loop writes transforms, eases by elapsed time (same
 * glide at 60Hz, 144Hz or across a dropped frame) and sleeps once it catches up.
 */

/**
 * Easing time constants in ms: larger trails further behind. Each shape is
 * smoothed twice, so it eases into a move as well as out of it, and takes about
 * 0.6-0.7s to catch up. The dot trails the ring slightly.
 */
const RING_LAG = 155;
const DOT_LAG = 175;

/** Where a shape is, and the halfway point it is chasing. */
type Trail = { x: number; y: number; viaX: number; viaY: number };

const Cursor = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current!;
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const view = viewRef.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;

    const mouse = { x: 0, y: 0 };
    const dotPos = { x: 0, y: 0, viaX: 0, viaY: 0 };
    const ringPos = { x: 0, y: 0, viaX: 0, viaY: 0 };
    let rafId = 0;
    let last = 0;

    const place = (el: HTMLElement, p: Trail) => {
      el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
    };

    /** Moves `p` towards the pointer; true while it still has ground to cover. */
    const follow = (p: Trail, lag: number, dt: number) => {
      const k = reduce ? 1 : 1 - Math.exp(-dt / lag);
      p.viaX += (mouse.x - p.viaX) * k;
      p.viaY += (mouse.y - p.viaY) * k;
      p.x += (p.viaX - p.x) * k;
      p.y += (p.viaY - p.y) * k;
      return (
        Math.abs(mouse.x - p.x) + Math.abs(mouse.y - p.y) > 0.1 ||
        Math.abs(mouse.x - p.viaX) + Math.abs(mouse.y - p.viaY) > 0.1
      );
    };

    const frame = (now: number) => {
      const dt = last ? Math.min(now - last, 64) : 16;
      last = now;

      const dotMoving = follow(dotPos, DOT_LAG, dt);
      const ringMoving = follow(ringPos, RING_LAG, dt);
      place(dot, dotPos);
      place(ring, ringPos);
      place(view, ringPos);

      if (dotMoving || ringMoving) {
        rafId = requestAnimationFrame(frame);
      } else {
        rafId = 0;
        last = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      if (!root.classList.contains("is-active")) {
        // Appear under the pointer rather than flying in from an old position.
        const here = { x: mouse.x, y: mouse.y, viaX: mouse.x, viaY: mouse.y };
        Object.assign(dotPos, here);
        Object.assign(ringPos, here);
        root.classList.add("is-active");
      }
      if (!rafId) rafId = requestAnimationFrame(frame);
    };

    const onOver = (e: PointerEvent) => {
      const overProject = (e.target as Element).closest('[data-cursor="view"]');
      root.classList.toggle("is-view", Boolean(overProject));
    };

    const hide = () => root.classList.remove("is-active");
    // Opening or closing a project page swaps what is under a still pointer.
    const clearView = () => root.classList.remove("is-view");

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", hide);
    window.addEventListener("hashchange", clearView);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("mouseleave", hide);
      window.removeEventListener("hashchange", clearView);
    };
  }, []);

  return (
    <div className="cursor" ref={rootRef} aria-hidden="true">
      <div className="cursor-follow cursor-blend" ref={ringRef}>
        <span className="cursor-ring" />
      </div>
      <div className="cursor-follow cursor-blend" ref={dotRef}>
        <span className="cursor-dot" />
      </div>
      <div className="cursor-follow" ref={viewRef}>
        <span className="cursor-view">VIEW</span>
      </div>
    </div>
  );
};

export default Cursor;
