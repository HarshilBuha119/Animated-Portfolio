import { useCallback, useEffect, useRef, useState } from "react";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import "./styles/Slider.css";

interface Props {
  images: string[];
  title: string;
}

/**
 * Image slider. The track is a native scroll-snap container, so touch swiping
 * works without any gesture code; buttons, dots and arrow keys just scroll it.
 */
const Slider = ({ images, title }: Props) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const many = images.length > 1;

  const go = useCallback(
    (next: number) => {
      const track = trackRef.current;
      if (!track) return;
      const target = (next + images.length) % images.length;
      track.scrollTo({ left: target * track.clientWidth, behavior: "smooth" });
    },
    [images.length]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(index - 1);
      if (e.key === "ArrowRight") go(index + 1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, index]);

  return (
    <div className="slider">
      <div className="slider-frame">
        <div
          className="slider-track"
          ref={trackRef}
          onScroll={(e) => {
            const { scrollLeft, clientWidth } = e.currentTarget;
            setIndex(Math.round(scrollLeft / clientWidth));
          }}
        >
          {images.map((src, i) => (
            <div className="slider-slide" key={src}>
              <img
                src={src}
                alt={`${title}, image ${i + 1} of ${images.length}`}
                loading={i ? "lazy" : "eager"}
              />
            </div>
          ))}
        </div>

        {many && (
          <>
            <button
              className="slider-arrow slider-prev"
              onClick={() => go(index - 1)}
              aria-label="Previous image"
            >
              <MdChevronLeft />
            </button>
            <button
              className="slider-arrow slider-next"
              onClick={() => go(index + 1)}
              aria-label="Next image"
            >
              <MdChevronRight />
            </button>
          </>
        )}
      </div>

      {many && (
        <div className="slider-thumbs">
          {images.map((src, i) => (
            <button
              key={src}
              className={i === index ? "slider-thumb active" : "slider-thumb"}
              onClick={() => go(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === index}
            >
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Slider;
