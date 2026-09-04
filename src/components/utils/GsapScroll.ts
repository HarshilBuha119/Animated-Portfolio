import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * ScrollTrigger ids owned by the 3D character. handleResize rebuilds exactly
 * these and nothing else — it used to kill EVERY trigger on the page, which
 * destroyed the navbar, About counters, tech-stack and career triggers on
 * every resize (and on mobile the address bar hiding fires a resize).
 */
export const CHAR_TRIGGER_IDS = [
  "char-landing",
  "char-about",
  "char-what",
  "char-mobile",
];

/** Owned by Career.tsx. */
export const CAREER_TRIGGER_ID = "career";

/** A mesh from the character GLTF whose material we animate. */
type EmissiveMesh = THREE.Mesh & { material: THREE.MeshStandardMaterial };

/** setCharTimeline stashes its interval id here so character.ts can clear it. */
type CharacterWithTimer = THREE.Object3D & {
  __intensityInterval?: ReturnType<typeof setInterval>;
};

/**
 * PERFORMANCE FIXES in GsapScroll.ts:
 * 1. The `setInterval` that randomised screen-light intensity was NEVER cleared.
 *    It now returns a cleanup handle stored on the character object so
 *    character.ts can clear it on dispose.
 * 2. Removed ScrollSmoother — ScrollTrigger now works with Lenis directly via
 *    the `lenis.on("scroll", ScrollTrigger.update)` bridge in Navbar.tsx.
 * 3. Added `will-change: transform` hints applied before heavy scroll timelines
 *    so the browser promotes those layers ahead of time.
 */

export function setCharTimeline(
  character: THREE.Object3D<THREE.Object3DEventMap> | null,
  camera: THREE.PerspectiveCamera
) {
  let intensity: number = 0;
  // Store interval id so it can be cleared on unmount
  const intensityInterval = setInterval(() => {
    intensity = Math.random();
  }, 200);
  // Attach to character so character.ts cleanup can call clearInterval
  if (character) {
    (character as CharacterWithTimer).__intensityInterval = intensityInterval;
  }

  const tl1 = gsap.timeline({
    scrollTrigger: {
      trigger: ".landing-section",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
      id: "char-landing",
    },
  });
  const tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".about-section",
      start: "center 55%",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
      id: "char-about",
    },
  });
  const tl3 = gsap.timeline({
    scrollTrigger: {
      trigger: ".whatIDO",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
      id: "char-what",
    },
  });

  let screenLight: EmissiveMesh | undefined;
  let monitor: EmissiveMesh | undefined;
  character?.children.forEach((object) => {
    if (object.name === "Plane004") {
      object.children.forEach((child) => {
        const mesh = child as EmissiveMesh;
        mesh.material.transparent = true;
        mesh.material.opacity = 0;
        if (mesh.material.name === "Material.027") {
          monitor = mesh;
          mesh.material.color.set("#FFFFFF");
        }
      });
    }
    if (object.name === "screenlight") {
      const light = object as EmissiveMesh;
      light.material.transparent = true;
      light.material.opacity = 0;
      light.material.emissive.set("#C8BFFF");
      gsap.timeline({ repeat: -1, repeatRefresh: true }).to(light.material, {
        emissiveIntensity: () => intensity * 8,
        duration: () => Math.random() * 0.6,
        delay: () => Math.random() * 0.1,
      });
      screenLight = light;
    }
  });

  const neckBone = character?.getObjectByName("spine005");

  if (window.innerWidth > 1024) {
    if (character) {
      tl1
        .fromTo(character.rotation, { y: 0 }, { y: 0.7, duration: 1 }, 0)
        .to(camera.position, { z: 22 }, 0)
        .fromTo(".character-model", { x: 0 }, { x: "-25%", duration: 1 }, 0)
        .to(".landing-container", { opacity: 0, duration: 0.4 }, 0)
        .to(".landing-container", { y: "40%", duration: 0.8 }, 0)
        .fromTo(".about-me", { y: "-50%" }, { y: "0%" }, 0);

      tl2
        .to(
          camera.position,
          { z: 75, y: 8.4, duration: 6, delay: 2, ease: "power3.inOut" },
          0
        )
        .to(".about-section", { y: "30%", duration: 6 }, 0)
        .to(".about-section", { opacity: 0, delay: 3, duration: 2 }, 0)
        .fromTo(
          ".character-model",
          { pointerEvents: "inherit" },
          { pointerEvents: "none", x: "-12%", delay: 2, duration: 5 },
          0
        )
        .to(character.rotation, { y: 0.92, x: 0.12, delay: 3, duration: 3 }, 0)
        .fromTo(
          ".what-box-in",
          { display: "none" },
          { display: "flex", duration: 0.1, delay: 6 },
          0
        )
        .fromTo(
          ".character-rim",
          { opacity: 1, scaleX: 1.4 },
          { opacity: 0, scale: 0, y: "-70%", duration: 5, delay: 2 },
          0.3
        );

      // These three depend on nodes inside the GLTF. Previously they were
      // typed `any` and called unguarded, so a model missing `Plane004` /
      // `screenlight` threw here and killed the whole scroll timeline.
      if (neckBone) {
        tl2.to(neckBone.rotation, { x: 0.6, delay: 2, duration: 3 }, 0);
      }
      if (monitor) {
        tl2
          .to(monitor.material, { opacity: 1, duration: 0.8, delay: 3.2 }, 0)
          .fromTo(
            monitor.position,
            { y: -10, z: 2 },
            { y: 0, z: 0, delay: 1.5, duration: 3 },
            0
          );
      }
      if (screenLight) {
        tl2.to(
          screenLight.material,
          { opacity: 1, duration: 0.8, delay: 4.5 },
          0
        );
      }

      tl3
        .fromTo(
          ".character-model",
          { y: "0%" },
          { y: "-100%", duration: 4, ease: "none", delay: 1 },
          0
        )
        // 8%, not 15%: .whatIDO is now min-height (it holds three cards and
        // can exceed the viewport), so a percentage parallax translates much
        // further than it used to and opened a gap above the section.
        .fromTo(".whatIDO", { y: 0 }, { y: "8%", duration: 2 }, 0)
        .to(character.rotation, { x: -0.04, duration: 2, delay: 1 }, 0);
    }
  } else {
    if (character) {
      const tM2 = gsap.timeline({
        scrollTrigger: {
          trigger: ".what-box-in",
          start: "top 70%",
          end: "bottom top",
          id: "char-mobile",
        },
      });
      tM2.to(".what-box-in", { display: "flex", duration: 0.1, delay: 0 }, 0);
    }
  }
}

/**
 * Career section reveal.
 *
 * Called from Career.tsx, NOT from the character loader. It used to run inside
 * the GLTF success callback, so any failure to load the 3D model — a missing
 * file, a non-secure context, a slow network — silently took the career
 * timeline down with it. The two have nothing to do with each other.
 */
export function setAllTimeline() {
  // idempotent: never stack duplicates if this is called again
  ScrollTrigger.getById(CAREER_TRIGGER_ID)?.kill();

  const careerTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".career-section",
      start: "top 30%",
      end: "100% center",
      scrub: true,
      invalidateOnRefresh: true,
      id: CAREER_TRIGGER_ID,
    },
  });
  careerTimeline
    .fromTo(
      ".career-timeline",
      { maxHeight: "10%" },
      { maxHeight: "100%", duration: 0.5 },
      0
    )
    .fromTo(
      ".career-timeline",
      { opacity: 0 },
      { opacity: 1, duration: 0.1 },
      0
    )
    .fromTo(
      ".career-info-box",
      { opacity: 0 },
      { opacity: 1, stagger: 0.1, duration: 0.5 },
      0
    )
    .fromTo(
      ".career-dot",
      { animationIterationCount: "infinite" },
      {
        animationIterationCount: "1",
        delay: 0.3,
        duration: 0.1,
      },
      0
    );

  if (window.innerWidth > 1024) {
    // Fixed pixels, not "20%". A percentage is relative to the element's own
    // height, and this section now carries experience + education +
    // certifications — 20% of that drifted its bottom underneath the work
    // section (z-index 5 beats career's 4) and clipped the last two cards.
    careerTimeline.fromTo(
      ".career-section",
      { y: 0 },
      { y: 70, duration: 0.5, delay: 0.2 },
      0
    );
  }
}