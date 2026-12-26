import { useEffect, useRef } from "react";
import { MdArrowBack, MdArrowOutward } from "react-icons/md";
import { FaGithub } from "react-icons/fa6";
import gsap from "gsap";
import { projects } from "../data/portfolioData";
import { lenis } from "./Navbar";
import Slider from "./Slider";
import "./styles/ProjectPage.css";

export type Project = (typeof projects)[number];

/** URL of a project's detail page, e.g. "#/project/ashirwad-jewellers". */
export const projectHref = (project: Project) =>
  `#/project/${project.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;

interface Props {
  project: Project;
  onBack: () => void;
}

/** A link is only real if it is set to something other than the "#" placeholder. */
const isRealLink = (url?: string) => Boolean(url && url !== "#");

/**
 * Full-screen detail page for a single project.
 *
 * It is layered over the main site instead of replacing it, so the pinned
 * scroll timelines and the 3D scene survive and "back" lands exactly where the
 * visitor left off. `data-lenis-prevent` hands wheel/touch scrolling inside the
 * page back to the browser while Lenis is paused.
 */
const ProjectPage = ({ project, onBack }: Props) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    lenis?.stop();
    rootRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onBack();
    };
    document.addEventListener("keydown", onKey);

    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches;
      const d = reduce ? 0.001 : 1;

      gsap
        .timeline()
        .fromTo(
          rootRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.3 * d, ease: "power2.out" }
        )
        .fromTo(
          ".pm-stagger",
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55 * d,
            ease: "power3.out",
            stagger: 0.07 * d,
          },
          0.1
        );
    }, rootRef);

    return () => {
      document.removeEventListener("keydown", onKey);
      ctx.revert();
      lenis?.start();
    };
  }, [onBack]);

  const metrics = Object.entries(project.metrics ?? {}) as [string, string][];

  return (
    <div
      className="pm-root"
      ref={rootRef}
      tabIndex={-1}
      aria-label={`${project.title} project details`}
      data-cursor="disable"
      data-lenis-prevent
    >
      <div className="pm-topbar">
        <button className="pm-back" onClick={onBack}>
          <MdArrowBack /> Back to work
        </button>
      </div>

      <article className="pm-page">
        <header className="pm-head pm-stagger">
          <span className="pm-category">{project.category}</span>
          <h1>{project.title}</h1>
          <p className="pm-subtitle">{project.subtitle}</p>
        </header>

        <div className="pm-stagger">
          <Slider
            images={project.gallery ?? [project.image]}
            title={project.title}
          />
        </div>

        <p className="pm-description pm-stagger">{project.description}</p>

        {(isRealLink(project.liveLink) || isRealLink(project.githubLink)) && (
          <div className="pm-actions pm-stagger">
            {isRealLink(project.liveLink) && (
              <a
                className="pm-btn pm-btn-primary"
                href={project.liveLink}
                target="_blank"
                rel="noreferrer"
              >
                {project.liveLink.includes("play.google.com")
                  ? "Get it on Google Play"
                  : "View live"}{" "}
                <MdArrowOutward />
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

        <section className="pm-section pm-stagger">
          <h2 className="pm-section-title">Highlights</h2>
          <ul className="pm-highlights">
            {project.highlights.map((point) => (
              <li key={point}>
                <span className="pm-bullet" />
                {point}
              </li>
            ))}
          </ul>
        </section>

        {project.techStack.length > 0 && (
          <section className="pm-section pm-stagger">
            <h2 className="pm-section-title">Stack</h2>
            <div className="pm-stack">
              {project.techStack.map((tech) => (
                <span className="chip" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
};

export default ProjectPage;
