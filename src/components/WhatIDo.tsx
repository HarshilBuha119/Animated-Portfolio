import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { whatIDo } from "../data/portfolioData";

/**
 * Cards come from `whatIDo` in portfolioData — add an entry there to add a card.
 *
 * Two interaction models:
 *  - pointer devices keep the hover-to-expand behaviour (`what-noTouch`)
 *  - touch devices get tap-to-toggle, since there is no hover state
 *
 * The cursor-following spotlight writes --mx/--my as CSS custom properties so
 * the highlight is painted by the compositor rather than re-rendering React.
 */
const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };

  useEffect(() => {
    const cards = containerRef.current.filter(Boolean) as HTMLDivElement[];
    const cleanups: Array<() => void> = [];

    cards.forEach((card) => {
      if (ScrollTrigger.isTouch) {
        card.classList.remove("what-noTouch");
        const onClick = () => card.classList.toggle("what-content-active");
        card.addEventListener("click", onClick);
        cleanups.push(() => card.removeEventListener("click", onClick));
        return;
      }

      const onMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      };
      card.addEventListener("mousemove", onMove, { passive: true });
      cleanups.push(() => card.removeEventListener("mousemove", onMove));
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>

      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>

          {whatIDo.map((item, index) => (
            <div
              className="what-content what-noTouch"
              key={item.id}
              ref={(el) => setRef(el, index)}
            >
              <div className="what-border1">
                <svg height="100%">
                  <line
                    x1="0"
                    y1="0"
                    x2="100%"
                    y2="0"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                  />
                  <line
                    x1="0"
                    y1="100%"
                    x2="100%"
                    y2="100%"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                  />
                </svg>
              </div>
              <div className="what-corner"></div>
              <div className="what-spotlight" aria-hidden="true"></div>
              <div className="what-content-in">
                <div className="what-head">
                  <span className="what-index">
                    0{index + 1}
                  </span>
                  <h3>{item.title}</h3>
                </div>
                <h4>Description</h4>
                <p>{item.description}</p>
                <div className="what-skills-section">
                  <h5>Skillset &amp; tools</h5>
                  <div className="what-content-flex">
                    {item.tags.map((tag) => (
                      <div className="what-tags" key={tag}>
                        {tag}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="what-arrow"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;
