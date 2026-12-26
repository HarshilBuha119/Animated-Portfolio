import { useCallback, useEffect, useRef, useState } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import ProjectPage, { projectHref } from "./ProjectPage";
import { lenis } from "./Navbar";
import { projects } from "../data/portfolioData";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Work = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  // The open project lives in the URL, so detail pages can be shared and the
  // browser's back button closes them.
  const [hash, setHash] = useState(window.location.hash);
  const openedFromSite = useRef(false);
  const active = projects.find((project) => projectHref(project) === hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const goBack = useCallback(() => {
    if (openedFromSite.current) {
      window.history.back();
      return;
    }
    // Arrived on a shared link: there is no earlier page of ours to return to.
    const { pathname, search } = window.location;
    window.history.replaceState(null, "", pathname + search);
    setHash("");
    lenis?.scrollTo("#work", { immediate: true, force: true });
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const rail = railRef.current;
      const container = containerRef.current;
      if (!section || !rail || !container) return;

      /**
       * Horizontal scroll: the section pins and the rail translates left by
       * exactly its overflow width.
       *
       * IMPORTANT — every element here is passed by REF, never by selector
       * string. useGSAP's `scope` resolves selector text against the scope
       * element, and the scope IS `.work-section`; `trigger: ".work-section"`
       * therefore searched for a `.work-section` *inside itself*, found
       * nothing, and the trigger silently fell back to the top of the page.
       * The rail finished translating during the hero, so by the time you
       * reached this section it had nothing left to do and read as frozen.
       * Element refs cannot be mis-scoped.
       *
       * The distance is a function + `invalidateOnRefresh`, so it is recomputed
       * on every resize/refresh rather than baked in at mount.
       */
      const getDistance = () => {
        const boxes = Array.from(
          rail.querySelectorAll<HTMLElement>(".work-box")
        );
        if (!boxes.length) return 0;

        const rectLeft = container.getBoundingClientRect().left;
        const boxWidth = boxes[0].getBoundingClientRect().width;
        const railWidth = rail.getBoundingClientRect().width;
        const padding =
          parseInt(window.getComputedStyle(boxes[0]).padding || "0") / 2;

        return Math.max(
          0,
          boxWidth * boxes.length - (rectLeft + railWidth) + padding
        );
      };

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance()}`,
          // scrub: true, not a number. Lenis already eases the scroll; a
          // numeric scrub stacks a second smoothing pass on top and the rail
          // reads as laggy.
          scrub: true,
          pin: section,
          invalidateOnRefresh: true,
          id: "work",
        },
      });

      timeline.to(rail, {
        x: () => -getDistance(),
        ease: "none",
      });
    },
    { scope: sectionRef }
  );

  return (
    <>
      <div className="work-section" id="work" ref={sectionRef}>
        <div className="work-container section-container" ref={containerRef}>
          <div className="work-header">
            <h2>
              My <span>Work</span>
            </h2>
            <p className="work-hint">
              <span className="work-hint-arrow">→</span>
              Scroll to explore · click a card for details
            </p>
          </div>

          <div className="work-flex" ref={railRef}>
            {projects.map((project, index) => (
              <div className="work-box" key={project.id}>
                <a
                  className="work-card"
                  href={projectHref(project)}
                  onClick={() => (openedFromSite.current = true)}
                  aria-label={`View ${project.title} project details`}
                  data-cursor="view"
                >
                  <div className="work-info">
                    <div className="work-title">
                      <h3>{String(index + 1).padStart(2, "0")}</h3>
                      <div>
                        <span className="work-category">
                          {project.category}
                        </span>
                        <h4>{project.title}</h4>
                        <p>{project.subtitle}</p>
                      </div>
                    </div>

                    <div className="work-stack">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span className="work-stack-chip" key={tech}>
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="work-stack-chip work-stack-more">
                          +{project.techStack.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  <WorkImage
                    image={project.image}
                    alt={project.title}
                    label={project.title}
                  />

                  <span className="work-cta">
                    View project
                    <span className="work-cta-arrow">↗</span>
                  </span>
                </a>
              </div>
            ))}
          </div>

        </div>
      </div>

      {active && (
        <ProjectPage key={active.id} project={active} onBack={goBack} />
      )}
    </>
  );
};

export default Work;
