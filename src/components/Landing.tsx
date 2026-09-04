import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { personalInfo } from "../data/portfolioData";

/**
 * NOTE ON CLASS NAMES:
 * `.landing-intro h1/h2`, `.landing-info h3`, `.landing-info-h2`,
 * `.landing-h2-1/2` and `.landing-h2-info/-1` are all targeted by
 * SplitText in utils/initialFX.ts and by the character scroll timeline in
 * utils/GsapScroll.ts. Keep them — new chrome is layered around them.
 */
const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        {/* Ambient depth: slow-drifting aurora + a fixed dot grid */}
        <div className="landing-aurora" aria-hidden="true">
          <span className="aurora-blob aurora-a" />
          <span className="aurora-blob aurora-b" />
          <span className="aurora-blob aurora-c" />
        </div>
        <div className="landing-grid" aria-hidden="true" />


        <div className="landing-container">
          <div className="landing-badge">
            <span className="landing-badge-dot" />
            {personalInfo.availability}
          </div>

          <div className="landing-intro">
            <h2>Hello! I&apos;m</h2>
            <h1>
              {personalInfo.firstName}
              <br />
              <span>{personalInfo.lastName}</span>
            </h1>
          </div>

          <div className="landing-info">
            <h3>A Creative</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">React Native</div>
              <div className="landing-h2-2">Developer</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Developer</div>
              <div className="landing-h2-info-1">React Native</div>
            </h2>
          </div>

          <div className="landing-meta">
            <span className="landing-meta-item">
              <em>Based in</em> {personalInfo.location}
            </span>
            <span className="landing-meta-sep" />
            <span className="landing-meta-item">
              <em>Focus</em> Mobile &amp; Realtime
            </span>
          </div>

          <a href="#about" className="landing-scroll" data-cursor="disable">
            <span className="landing-scroll-track">
              <span className="landing-scroll-thumb" />
            </span>
            <span className="landing-scroll-label">Scroll</span>
          </a>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
