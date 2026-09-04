import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./styles/About.css";
import { personalInfo } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The stat row counts up the first time it scrolls into view.
 * We tween a plain object and write the rounded value to the node, which
 * keeps GSAP off the DOM diffing path entirely (no React state per frame).
 */
const About = () => {
  const statsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = statsRef.current;
      if (!root) return;

      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const nodes =
        root.querySelectorAll<HTMLElement>("[data-count-target]");

      nodes.forEach((node) => {
        const target = Number(node.dataset.countTarget ?? 0);

        if (reduce) {
          node.textContent = String(target);
          return;
        }

        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 1.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: root,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            node.textContent = String(Math.round(counter.value));
          },
        });
      });

      // Cards themselves stagger up as the row enters
      gsap.fromTo(
        root.querySelectorAll(".about-stat"),
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: root, start: "top 88%", once: true },
        }
      );
    },
    { scope: statsRef }
  );

  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">{personalInfo.about}</p>

        <div className="about-stats" ref={statsRef}>
          {personalInfo.stats.map((stat) => (
            <div className="about-stat" key={stat.label}>
              <div className="about-stat-value">
                <span data-count-target={stat.value}>0</span>
                <em>{stat.suffix}</em>
              </div>
              <div className="about-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
