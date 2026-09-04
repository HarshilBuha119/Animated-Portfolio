import * as THREE from "three";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setCharTimeline, CHAR_TRIGGER_IDS } from "../../utils/GsapScroll";

/**
 * Keeps the WebGL canvas and the character scroll timelines in sync with the
 * viewport.
 *
 * Two things this deliberately does NOT do any more:
 *
 * 1. It no longer kills every ScrollTrigger on the page. It used to call
 *    ScrollTrigger.getAll().forEach(kill) — which wiped out the navbar's
 *    active-section triggers, the About counters, the tech-stack activation
 *    and the career reveal, none of which were ever rebuilt. Only the
 *    character's own timelines are recycled now.
 *
 * 2. It no longer rebuilds on height-only resizes. Mobile browsers fire a
 *    resize every time the address bar collapses or expands during scroll,
 *    so the old code was tearing down and rebuilding timelines mid-scroll.
 */
let lastWidth = typeof window !== "undefined" ? window.innerWidth : 0;

export default function handleResize(
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
  canvasDiv: React.RefObject<HTMLDivElement>,
  character: THREE.Object3D
) {
  if (!canvasDiv.current) return;

  const canvas3d = canvasDiv.current.getBoundingClientRect();
  const width = canvas3d.width;
  const height = canvas3d.height;
  if (width === 0 || height === 0) return;

  // The canvas always follows the viewport, cheap and safe on every resize.
  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  // Timelines only need rebuilding when the width actually changed.
  const widthChanged = window.innerWidth !== lastWidth;
  lastWidth = window.innerWidth;
  if (!widthChanged) {
    ScrollTrigger.refresh();
    return;
  }

  CHAR_TRIGGER_IDS.forEach((id) => ScrollTrigger.getById(id)?.kill());
  setCharTimeline(character, camera);
  ScrollTrigger.refresh();
}
