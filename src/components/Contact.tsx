import { useEffect, useState } from "react";
import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { personalInfo } from "../data/portfolioData";

const SOCIALS = [
  { label: "Github", href: personalInfo.github },
  { label: "Linkedin", href: personalInfo.linkedin },
  { label: "Twitter", href: personalInfo.twitter },
];

/** Local time where I am, so the footer feels live rather than static. */
const useLocalTime = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Kolkata",
      }).format(new Date());

    setTime(format());
    const id = setInterval(() => setTime(format()), 30_000);
    return () => clearInterval(id);
  }, []);

  return time;
};

const Contact = () => {
  const time = useLocalTime();

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        {/* ---- big CTA ---- */}
        <div className="contact-cta">
          <p className="eyebrow">Open to work</p>
          <h2 className="contact-cta-title">
            Let&apos;s build something
            <br />
            <span>worth shipping.</span>
          </h2>
          <a
            href={`mailto:${personalInfo.email}`}
            className="contact-cta-btn"
            data-cursor="disable"
          >
            <span className="contact-cta-btn-label">
              {personalInfo.email}
            </span>
            <span className="contact-cta-btn-icon">
              <MdArrowOutward />
            </span>
          </a>
        </div>

        <h3>Contact</h3>

        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href={`mailto:${personalInfo.email}`} data-cursor="disable">
                {personalInfo.email}
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                data-cursor="disable"
              >
                {personalInfo.phone}
              </a>
            </p>
          </div>

          <div className="contact-box">
            <h4>Social</h4>
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                {social.label} <MdArrowOutward />
              </a>
            ))}
          </div>

          <div className="contact-box contact-box-sign">
            <h2>
              Designed and Developed <br /> by <span>{personalInfo.name}</span>
            </h2>
            <div className="contact-meta">
              <span className="contact-meta-dot" />
              {personalInfo.location} — {time} IST
            </div>
            <h5>
              <MdCopyright /> {new Date().getFullYear()}
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
