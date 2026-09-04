import { useEffect, useRef } from "react";
import { MdArrowOutward, MdClose } from "react-icons/md";
import { FaGithub } from "react-icons/fa6";
import gsap from "gsap";
import { projects } from "../data/portfolioData";
import { lenis } from "./Navbar";
import "./styles/ProjectModal.css";

export type Project = (typeof projects)[number];

interface Props {
  project: Project | null;
  onClose: () => void;
}

/** A link is only real if it is set to something other than the "#" placeholder. */
const isRealLink = (url?: string) => Boolean(url && url !== "#");

/**
 * Case-study overlay for a single project.
 *
 * Mount/unmount is driven by the parent; while open we pause Lenis so the
 * page behind cannot scroll, and restore it on close. The entrance is a GSAP
 * timeline rather than CSS so the backdrop blur, panel rise and the staggered
 * highlight rows stay on one clock.
 */
const ProjectModal = ({ project, onClose }: Props) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    lenis?.stop();
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);

    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches;
      const d = reduce ? 0.001 : 1;

      const tl = gsap.timeline();
      tl.fromTo(
        rootRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3 * d, ease: "power2.out" }
      )
        .fromTo(
          panelRef.current,
          { y: 60, scale: 0.97, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.7 * d,
            ease: "power3.out",
          },
          0.05
        )
        .fromTo(
          ".pm-stagger",
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55 * d,
            ease: "power3.out",
            stagger: 0.045 * d,
          },
          0.2
        );
    }, rootRef);

    return () => {
      document.removeEventListener("keydown", onKey);
      ctx.revert();
      lenis?.start();
    };
  }, [project, onClose]);

  if (!project) return null;

  const metrics = Object.entries(project.metrics ?? {}) as [string, string][];

  return (
    <div
      className="pm-root"
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      data-cursor="disable"
    >
      <div className="pm-panel" ref={panelRef}>
        <button
          className="pm-close"
          onClick={onClose}
          ref={closeRef}
          aria-label="Close case study"
        >
          <MdClose />
        </button>

        <div className="pm-scroll">
          <div className="pm-media pm-stagger">
            {project.image ? (
              <img src={project.image} alt={project.title} loading="lazy" />
            ) : (
              <div className="pm-media-empty">
                <span className="pm-media-empty-mark">
                  {project.title.charAt(0)}
                </span>
                <span className="pm-media-empty-label">{project.title}</span>
              </div>
            )}
          </div>

          <div className="pm-body">
            <div className="pm-head pm-stagger">
              <span className="pm-category">{project.category}</span>
              <h2>{project.title}</h2>
              <p className="pm-subtitle">{project.subtitle}</p>
            </div>

            <p className="pm-description pm-stagger">{project.description}</p>

            {metrics.length > 0 && (
              <div className="pm-metrics pm-stagger">
                {metrics.map(([key, value]) => (
                  <div className="pm-metric" key={key}>
                    <span className="pm-metric-key">{key}</span>
                    <span className="pm-metric-value">{value}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="pm-section pm-stagger">
              <h3 className="pm-section-title">What I built</h3>
              <ul className="pm-highlights">
                {project.highlights.map((point) => (
                  <li key={point}>
                    <span className="pm-bullet" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pm-section pm-stagger">
              <h3 className="pm-section-title">Stack</h3>
              <div className="pm-stack">
                {project.techStack.map((tech) => (
                  <span className="chip" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {(isRealLink(project.liveLink) ||
              isRealLink(project.githubLink)) && (
              <div className="pm-actions pm-stagger">
                {isRealLink(project.liveLink) && (
                  <a
                    className="pm-btn pm-btn-primary"
                    href={project.liveLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View live <MdArrowOutward />
                  </a>
                )}
                {isRealLink(project.githubLink) && (
                  <a
                    className="pm-btn"
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaGithub /> Source
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
