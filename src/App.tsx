import { useEffect, useState } from "react";
import { portfolioData, courses, education, experiences } from "./data";
import { CertificateGallery } from "./components/ui/CertificateDisplay";
import { ExperienceEducation } from "./components/ui/ExperienceEducation";
import resumePdf from "./public/resume/Omar_Dardir_Resume.pdf";
import portrait from "./public/profile/omar.webp";
import {
  ScrollGears,
  MatrixRain,
  TinyTerminal,
} from "./components/personality/PlayfulDetails";
import { PhotoGallery } from "./components/personality/PhotoGallery";
import { BrandIcon } from "./components/ui/BrandIcon";
import "./index.css";

const services = [
  {
    number: "01",
    title: "Whole projects",
    short: "A whole project",
    description:
      "You bring the problem. I plan the solution and the budget, then lead the work until it runs.",
    deliverables: ["Requirements", "Plan & budget", "Building", "Handover"],
  },
  {
    number: "02",
    title: "Hardware & devices",
    short: "Hardware or a device",
    description:
      "Prototypes, 3D-printed parts and small connected devices, with the software that runs them.",
    deliverables: ["CAD", "3D printing", "ESP32 boards", "Firmware"],
  },
  {
    number: "03",
    title: "Software",
    short: "Software",
    description:
      "Full-stack systems, from the page people see to the database behind it.",
    deliverables: ["Websites", "Web & mobile apps", "Databases", "Automation"],
  },
  {
    number: "04",
    title: "Launch & handover",
    short: "Launch and handover",
    description:
      "I test it, get it running, and leave you notes so you can use it without me.",
    deliverables: ["Testing", "Going live", "Domain setup", "Written guide"],
  },
];
const coverText: Record<string, string> = {
  "Tasbeeh Counter": "Count tasbeeh over any app.",
};
const featured = [
  "Dardexy 3D Printer",
  "Lukat",
  "Wearable Memory Assistant",
  "Solvex",
];

export function App() {
  const [playing, setPlaying] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio-playful");
      if (saved) return saved === "on";
    } catch {}
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  useEffect(() => {
    try {
      localStorage.setItem("portfolio-playful", playing ? "on" : "off");
    } catch {}
  }, [playing]);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      const saved = localStorage.getItem("portfolio-theme");
      if (saved) return saved === "dark";
    } catch {}
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    document.documentElement.classList.toggle("light", !isDarkMode);
    document.documentElement.style.colorScheme = isDarkMode ? "dark" : "light";
    try {
      localStorage.setItem("portfolio-theme", isDarkMode ? "dark" : "light");
    } catch {}
  }, [isDarkMode]);

  const { personalInfo } = portfolioData;
  const projects = portfolioData.projects.filter((project) => !project.hidden);
  const selected = featured
    .map((title) => projects.find((project) => project.title === title))
    .filter((project) => project !== undefined);
  const more = projects.filter((project) => !featured.includes(project.title));

  const renderProject = (project: (typeof projects)[number], index: number) => {
    const isFeatured = featured.includes(project.title);
    const story = (
      <dl className="project-story">
        <dt>The problem</dt>
        <dd>{project.problem}</dd>
        <dt>The solution</dt>
        <dd>{project.solution}</dd>
        <dt>My part</dt>
        <dd>{project.role}</dd>
      </dl>
    );
    return (
      <article className="work-card" key={project.title}>
        {project.title === "Lukat" ? (
          <div
            className="lukat-proof-cover"
            aria-label="Lukat prototype cutout and actual mobile app"
          >
            <div className="lukat-device">
              <img
                src={project.imagePaths[0]}
                alt="Lukat round display, isolated from the original prototype photo"
                loading="lazy"
              />
            </div>
            <div className="lukat-app">
              <img
                src={project.imagePaths[2]}
                alt="Actual Lukat app with the dog at a terminal GIF"
                loading="lazy"
              />
            </div>
            <span className="lukat-cover-label">lukat / prototype + app</span>
          </div>
        ) : project.imagePaths.length > 0 ? (
          <div className="work-image">
            <img
              src={project.imagePaths[0]}
              alt={project.imageCaptions?.[0] ?? `${project.title} interface`}
              loading="lazy"
              width="1200"
              height="675"
            />
          </div>
        ) : (
          <div className="work-cover" aria-hidden="true">
            <span>{coverText[project.title] ?? project.title}</span>
            <span className="cover-name">{project.title}</span>
          </div>
        )}
        <div className="work-body">
          <span className="project-status">{project.status}</span>
          <div className="work-title">
            <span className="project-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{project.title}</h3>
          </div>
          <p>{project.description}</p>
          {isFeatured && story}
          <div className="project-links">
            {project.links
              .filter((link) => link.type !== "linkedin")
              .map((link) => (
                <a
                  href={link.url}
                  key={link.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
          </div>
          <details className="project-detail">
            <summary>
              {isFeatured ? "More details" : "Problem, solution and my part"}
            </summary>
            {!isFeatured && story}
            {project.detailedAnalysis.length > 0 && (
              <ul>
                {project.detailedAnalysis.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            <div className="technology-list" aria-label="Technologies">
              {project.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </details>
          {project.imagePaths.length > 0 && (
            <details className="photos-details">
              <summary>
                Photos & screenshots <span>({project.imagePaths.length})</span>
              </summary>
              <PhotoGallery project={project} />
            </details>
          )}
        </div>
      </article>
    );
  };

  return (
    <div className={`portfolio ${playing ? "playful-on" : "playful-off"}`}>
      <ScrollGears playing={playing} />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <nav className="shell nav" aria-label="Main navigation">
          <a className="wordmark" href="#">
            Omar El-Dardery<span aria-hidden="true">.</span>
          </a>
          <div className="nav-links">
            <a href="#services">What I do</a>
            <a href="#work">Work</a>
            <a href="#delivery">How I work</a>
            <a href="#about">About</a>
          </div>
          <div className="nav-actions">
            <button
              className="play-toggle"
              type="button"
              onClick={() => setPlaying(!playing)}
              aria-pressed={playing}
              aria-label={
                playing ? "Pause decorative motion" : "Enable decorative motion"
              }
              title={
                playing
                  ? "Pause the tiny machinery"
                  : "Start the tiny machinery"
              }
            >
              {playing ? "⚙ Motion on" : "⚙ Motion off"}
            </button>
            <button
              className="theme-toggle"
              onClick={() => setIsDarkMode(!isDarkMode)}
              aria-label={`Switch to ${isDarkMode ? "light" : "dark"} theme`}
            >
              {isDarkMode ? "☀" : "☾"}
            </button>
            <a className="nav-contact" href={`mailto:${personalInfo.email}`}>
              Let’s talk <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      </header>
      <main id="main">
        <section className="shell hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Omar El-Dardery · Cairo, Egypt</p>
            <h1 id="hero-title">
              Solutions
              <br />
              <em>Engineer.</em>
            </h1>
            <p className="hero-description">
              Bring me a problem. I work out the solution and lead the project
              until it runs, in hardware, software or both.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#services">
                What I do <span aria-hidden="true">↓</span>
              </a>
              <a
                className="button button-secondary"
                href={`mailto:${personalInfo.email}`}
              >
                Start a project <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="hero-tags">
              <span>Hardware</span>
              <span>Software</span>
              <span>Start to finish</span>
            </div>
          </div>
          <aside className="portrait-block" aria-label="Meet Omar">
            <div className="photo-note">
              <span>Me 🙂</span>
              <svg viewBox="0 0 160 100" fill="none" aria-hidden="true">
                <path
                  className="doodle-path"
                  d="M10 18 C96 -2 152 20 105 45 C48 76 22 20 65 25 C99 30 88 73 126 85"
                />
                <path d="M113 84 L129 87 L124 71" />
              </svg>
            </div>
            <div className="portrait-frame">
              <img
                src={portrait}
                alt="Omar El-Dardery in a suit, giving two thumbs up"
                width="720"
                height="780"
                fetchPriority="high"
              />
              <span className="photo-sticker">
                build things.
                <br />
                make them work.
              </span>
            </div>
            <p className="portrait-caption">
              Occasionally leaves the terminal.
            </p>
          </aside>
        </section>
        <section className="services-section" id="services">
          <div className="shell services-layout">
            <div className="services-intro">
              <h2>What I do</h2>
              <p>One part, or the whole project.</p>
              <a
                className="text-link"
                href={`mailto:${personalInfo.email}?subject=Let%E2%80%99s%20discuss%20a%20project`}
              >
                Let’s talk ↗
              </a>
            </div>
            <div className="service-catalog">
              {services.map((service) => (
                <article className="service-offering" key={service.number}>
                  <span className="item-number">{service.number} /</span>
                  <div className="service-main">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>

                    <a
                      className="service-cta"
                      aria-label={`Enquire about ${service.short.toLowerCase()}`}
                      href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(service.short + " enquiry")}`}
                    >
                      Enquire <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                  <div className="service-includes">
                    <ul>
                      {service.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="delivery-section" id="delivery">
          <MatrixRain playing={playing} />
          <div className="shell delivery-content">
            <div className="section-heading">
              <h2 className="heading-with-icon">
                <BrandIcon name="infrastructure" size={28} />
                From problem to handover
              </h2>
            </div>
            <ol className="delivery-steps">
              {[
                ["01", "Understand", "Agree on the problem and the result."],
                ["02", "Plan", "Pick the approach, budget and people."],
                ["03", "Build", "Lead the work. Bring in specialists."],
                ["04", "Hand over", "Test it, launch it, explain it."],
              ].map(([n, title, body]) => (
                <li key={n}>
                  <span className="flow-number">{n}</span>
                  <span className="flow-arrow" aria-hidden="true">
                    →
                  </span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
            <div className="standards-strip">
              <span>I work with</span>
              <div>CAD</div>
              <div>3D printing</div>
              <div>ESP32</div>
              <div>Web & mobile apps</div>
              <div>Databases</div>
            </div>
            <div className="ai-delivery-note" id="approach">
              <span>AI-assisted. Human-reviewed.</span>
              <p>I direct coding agents, review changes, and test results.</p>
            </div>
            <TinyTerminal />
          </div>
        </section>
        <section className="shell section" id="work">
          <div className="section-heading heading-row">
            <div>
              <h2 className="heading-with-icon">
                <BrandIcon name="projects" size={28} />
                Selected work
              </h2>
            </div>
            <a
              className="text-link"
              href="https://github.com/OmarDardery"
              target="_blank"
              rel="noreferrer"
            >
              Explore GitHub ↗
            </a>
          </div>
          <div className="work-grid">{selected.map(renderProject)}</div>
          <details className="more-work">
            <summary>
              More work <span>({more.length})</span>
            </summary>
            <div className="work-grid">{more.map(renderProject)}</div>
          </details>
        </section>
        <section className="shell section" id="about">
          <div className="about-intro">
            <div>
              <p className="eyebrow">About</p>
              <h2>Omar El-Dardery</h2>
            </div>
            <div>
              <p>Computer engineering student at EUI, Cairo.</p>
              <p>
                I like taking a whole problem and working out the answer, then
                leading the build and bringing in people who know the parts I
                don’t.
              </p>{" "}
              <a
                className="text-link"
                href="https://www.linkedin.com/in/omar-el-dardery-96924b2a2"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
          <details className="background-details">
            <summary>Experience & education</summary>
            <div className="experience-content">
              <ExperienceEducation
                education={education}
                experiences={experiences}
              />
            </div>
          </details>
          <details className="learning-details">
            <summary>Courses & certificates</summary>
            <CertificateGallery
              certificates={courses}
              title="Learning & certificates"
            />
          </details>
        </section>
        <section className="contact-section" id="contact">
          <div className="shell contact-layout">
            <div>
              <h2 className="heading-with-icon">
                <BrandIcon name="contact" size={28} />
                Have a problem to solve?
              </h2>
              <p>Tell me what you need, by when, and what you already have.</p>
            </div>
            <a
              className="button button-primary"
              href={`mailto:${personalInfo.email}`}
            >
              Email me <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
      <footer className="shell site-footer">
        <span>
          © {new Date().getFullYear()} {personalInfo.name}
        </span>
        <div>
          <a href={`mailto:${personalInfo.email}`}>Email</a>
          <a
            href="https://www.linkedin.com/in/omar-el-dardery-96924b2a2"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/OmarDardery"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </div>
        <a href={resumePdf} target="_blank" rel="noreferrer">
          View résumé ↗
        </a>
      </footer>
    </div>
  );
}
export default App;
