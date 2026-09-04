import { useRef, useState } from "react";

interface Props {
  image: string;
  alt?: string;
  /** Shown in the fallback tile when `image` is empty. */
  label?: string;
  /** Optional filename under src/assets to play on hover instead of the still. */
  video?: string;
}

/**
 * Project thumbnail.
 *
 * Renders a plain element (no anchor) because the whole card is now a
 * <button> that opens the case-study modal — an <a> inside a <button> is
 * invalid HTML and breaks keyboard activation.
 *
 * The hover video blob URL is cached in a ref so repeat hovers cost nothing.
 */
const WorkImage = ({ image, alt, label, video: videoSrc }: Props) => {
  const [isVideo, setIsVideo] = useState(false);
  const [video, setVideo] = useState("");
  const cachedBlobUrl = useRef<string | null>(null);

  const handleMouseEnter = async () => {
    if (!videoSrc) return;
    setIsVideo(true);
    if (cachedBlobUrl.current) {
      setVideo(cachedBlobUrl.current);
      return;
    }
    try {
      const response = await fetch(`src/assets/${videoSrc}`);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      cachedBlobUrl.current = blobUrl;
      setVideo(blobUrl);
    } catch (e) {
      console.error("Failed to load project video", e);
    }
  };

  // A project with no artwork yet gets a designed tile rather than a broken
  // image icon or a grey placeholder box.
  if (!image) {
    return (
      <div className="work-image">
        <span className="work-image-in work-image-empty">
          <span className="work-image-empty-mark">
            {(label ?? "?").charAt(0)}
          </span>
          <span className="work-image-empty-label">{label}</span>
        </span>
      </div>
    );
  }

  return (
    <div className="work-image">
      <span
        className="work-image-in"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setIsVideo(false)}
      >
        <span className="work-image-glow" aria-hidden="true" />
        <img src={image} alt={alt} loading="lazy" decoding="async" />
        {isVideo && <video src={video} autoPlay muted playsInline loop />}
      </span>
    </div>
  );
};

export default WorkImage;
