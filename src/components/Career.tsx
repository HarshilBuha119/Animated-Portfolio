import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/Career.css";
import { experience, education, certifications } from "../data/portfolioData";
import { setAllTimeline, CAREER_TRIGGER_ID } from "./utils/GsapScroll";

/**
 * The `.career-timeline` / `.career-dot` / `.career-info-box` class names are
 * driven by setAllTimeline() in utils/GsapScroll.ts — keep them.
 *
 * This section now builds its own timeline. It used to be created inside the
 * 3D character's GLTF load callback, so whenever the model failed to load —
 * a missing file, a non-secure context on a phone, a slow network — the
 * timeline spine never animated and the whole section stayed invisible.
 * Career has nothing to do with the character; it owns its own animation.
 */
const Career = () => {
  useEffect(() => {
    setAllTimeline();
    return () => {
      ScrollTrigger.getById(CAREER_TRIGGER_ID)?.kill();
    };
  }, []);

  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&amp;</span>
          <br /> experience
        </h2>

        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {experience.map((exp) => (
            <div className="career-info-box" key={exp.id}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{exp.position}</h4>
                  <h5>{exp.company}</h5>
                  <div className="career-tagrow">
                    <span className="career-tag">{exp.type}</span>
                    <span className="career-tag career-tag-loc">
                      {exp.location}
                    </span>
                  </div>
                </div>
                <h3>{exp.period}</h3>
              </div>

              <div className="career-detail">
                <div className="career-impact">
                  <span className="career-impact-glyph">▲</span>
                  {exp.impact}
                </div>
                <ul className="career-points">
                  {exp.achievements.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* ---- Education + certifications ---- */}
        <div className="career-extra">
          <div className="career-extra-box glass">
            <p className="eyebrow">Education</p>
            <h4>{education.degree}</h4>
            <h5>
              {education.university} — {education.location}
            </h5>
            <span className="career-period">{education.period}</span>
          </div>

          <div className="career-extra-box glass">
            <p className="eyebrow">Certifications</p>
            <ul className="career-certs">
              {certifications.map((cert) => (
                <li key={cert}>
                  <span className="career-cert-mark" />
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
