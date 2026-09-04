import "./styles/Ticker.css";

const WORDS = [
  "React Native",
  "Realtime Systems",
  "Performance",
  "TypeScript",
  "Node.js",
  "Clean Architecture",
  "Motion Design",
  "Ship It",
];

/**
 * Infinite marquee band that separates the upper story from the case studies.
 *
 * The track holds the word list twice and translates by exactly -50%, so the
 * loop is seamless with a single CSS animation — no JS, no measuring, and one
 * composited layer. Direction is set per-row via a modifier class.
 */
const Ticker = () => {
  const row = (dir: "l" | "r") => (
    <div className={`ticker-track ticker-${dir}`}>
      {[0, 1].map((copy) => (
        <div className="ticker-group" key={copy} aria-hidden={copy === 1}>
          {WORDS.map((word) => (
            <span className="ticker-item" key={word}>
              {word}
              <span className="ticker-star">✦</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <div className="ticker" aria-label="Skills and focus areas">
      {row("l")}
      {row("r")}
    </div>
  );
};

export default Ticker;
