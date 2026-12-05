import { Fragment, useEffect, useState } from "react";
import { Projects } from "./Projects.jsx";
import { AsciiSculpture, GravityField } from "./Visuals.jsx";

const githubProfile = "https://github.com/ItsKesi";
const navigation = [
  { id: "work", label: "Projects" },
  { id: "about", label: "About" },
  { id: "lab", label: "Playground" },
  { id: "contact", label: "Contact" },
];
const tools = [
  "Python",
  "React",
  "JavaScript",
  "OpenCV",
  "MediaPipe",
  "HTML & CSS",
];
const renderStyles = [
  { id: "ascii", label: "ASCII" },
  { id: "dots", label: "Dots" },
];
const sculptureCode = [
  "for (const pixel of pixels) {",
  "  const light = brightness(pixel);",
  "  draw(characterFor(light));",
  "}",
].join("\n");

function Asterisk() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M45 5h10l3 29 23-17 7 9-23 22 29 9-3 11-31-6-5 32H45l-5-32-31 6-3-11 29-9-23-22 7-9 23 17z"
        fill="currentColor"
      />
    </svg>
  );
}

function useMotionPreference() {
  const [motion, setMotion] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = (event) => setMotion(!event.matches);
    preference.addEventListener("change", syncPreference);
    return () => preference.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = motion ? "on" : "off";
  }, [motion]);

  return [motion, setMotion];
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const currentSection = entries.find((entry) => entry.isIntersecting);
        if (currentSection) setActiveSection(currentSection.target.id);
      },
      { rootMargin: "-15% 0px -55% 0px" },
    );
    document
      .querySelectorAll("main > section")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape") setMenuOpen(false);
      }}
    >
      <a
        className="brand"
        href="#top"
        aria-label="Kesi, home"
        onClick={() => setMenuOpen(false)}
      >
        <Asterisk /> kesi
      </a>
      <button
        className="menu-button"
        aria-expanded={menuOpen}
        aria-controls="main-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? "Close" : "Menu"}
        <span aria-hidden="true">{menuOpen ? "×" : "+"}</span>
      </button>
      <nav
        id="main-nav"
        className={menuOpen ? "navigation is-open" : "navigation"}
        aria-label="Main navigation"
      >
        {navigation.map(({ id, label }) => {
          const active = activeSection === id;
          const classes = [
            id === "contact" && "contact-nav",
            active && "is-active",
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <a
              key={id}
              className={classes}
              href={"#" + id}
              aria-current={active ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
              {id === "contact" && (
                <span className="contact-dot" aria-hidden="true" />
              )}
            </a>
          );
        })}
      </nav>
    </header>
  );
}

function Hero({ motion }) {
  const [mode, setMode] = useState("ascii");

  return (
    <section id="home" className="hero">
      <div className="hero-kicker mono">Developer portfolio</div>
      <div className="hero-body">
        <div className="hero-copy">
          <h1>
            <span>HEY,</span>
            <span className="outline-word">I’M</span>
            <span>
              KESI<span className="orange">.</span>
            </span>
          </h1>
          <div className="hero-caption">
            <span className="caption-line" aria-hidden="true" />
            <p>
              I build small apps with Python and React. Lately I’ve been seeing
              what I can do with a webcam and some code.
            </p>
          </div>
          <a className="button button-light" href="#work">
            See my projects{" "}
            <span className="button-cross" aria-hidden="true">
              +
            </span>
          </a>
        </div>
        <div className="hero-visual">
          <span className="visual-cross cross-tl" aria-hidden="true">
            +
          </span>
          <span className="visual-cross cross-tr" aria-hidden="true">
            +
          </span>
          <pre className="code-column mono" aria-hidden="true">
            {sculptureCode}
          </pre>
          <AsciiSculpture motion={motion} mode={mode} />
          <div className="visual-controls">
            <span className="mono visual-label">Sculpture display</span>
            <div
              className="segmented"
              role="group"
              aria-label="Sculpture display"
            >
              {renderStyles.map(({ id, label }) => (
                <button
                  key={id}
                  aria-pressed={mode === id}
                  onClick={() => setMode(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TopicsBanner() {
  const topics = ["Python", "Computer vision", "React", "Creative coding"];
  return (
    <div className="ticker" aria-hidden="true">
      <div>
        {Array.from({ length: 4 }, (_, repeat) => (
          <Fragment key={repeat}>
            {topics.map((topic, index) => (
              <Fragment key={topic}>
                <span className={index % 2 ? "ticker-outline" : undefined}>
                  {topic}
                </span>
                <Asterisk />
              </Fragment>
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="about section-shell">
      <div className="about-grid">
        <div>
          <h2>
            A bit <em>about me</em>
          </h2>
          <div className="about-symbol">
            <Asterisk />
          </div>
        </div>
        <div className="about-copy">
          <p className="about-lead">
            I learn best when I have something to build.
          </p>
          <p>
            For GestureSnap, I tried taking a screenshot without touching my
            keyboard. BackdropAI takes the webcam in a different direction. It
            makes it look like you’re at Mount Everest.
          </p>
          <p>
            On the web, I’m learning React and trying out ideas like the
            portrait and the gravity experiment on this site.
          </p>
          <div className="toolkit">
            <span className="mono">Tools I use</span>
            <div>
              {tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Playground({ motion, enableMotion }) {
  const [distortion, setDistortion] = useState(45);
  const [playing, setPlaying] = useState(true);
  const isAnimating = motion && playing;

  function toggleAnimation() {
    if (!motion) {
      enableMotion();
      setPlaying(true);
      return;
    }
    setPlaying((current) => !current);
  }

  return (
    <section id="lab" className="lab section-shell">
      <div className="section-top mono">Playground</div>
      <div className="lab-layout">
        <div className="lab-copy">
          <h2>
            A little <em>black hole</em>
          </h2>
          <p>
            I wanted to see what a black hole made of text might look like. Move
            your pointer over it or use the slider to bend the rings.
          </p>
          <div className="range-label mono">
            <label htmlFor="distortion">Distortion</label>
            <output htmlFor="distortion">{distortion}%</output>
          </div>
          <input
            id="distortion"
            type="range"
            min="0"
            max="100"
            value={distortion}
            onChange={(event) => setDistortion(Number(event.target.value))}
          />
          <button className="text-link lab-pause" onClick={toggleAnimation}>
            {isAnimating ? "Pause animation" : "Play animation"}
            <span aria-hidden="true">{isAnimating ? "Ⅱ" : "▷"}</span>
          </button>
        </div>
        <div className="gravity-frame">
          <div className="gravity-top mono">
            <span>Gravity experiment</span>
            <span>{isAnimating ? "Playing" : "Paused"}</span>
          </div>
          <GravityField motion={isAnimating} intensity={distortion} />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact section-shell">
      <div className="contact-body">
        <h2>
          LET’S <br />
          <em>TALK.</em>
          <Asterisk />
        </h2>
        <div className="contact-links">
          <a
            className="button button-orange"
            href={githubProfile}
            target="_blank"
            rel="noreferrer"
          >
            Find me on GitHub <span aria-hidden="true">+</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer({ motion, toggleMotion }) {
  return (
    <footer className="footer">
      <a className="footer-brand" href="#top">
        kesi
      </a>
      <span className="mono">© {new Date().getFullYear()} Kesi</span>
      <button
        className="motion-button mono"
        aria-pressed={motion}
        onClick={toggleMotion}
      >
        <span
          className={motion ? "motion-indicator on" : "motion-indicator"}
          aria-hidden="true"
        />
        Motion {motion ? "on" : "off"}
      </button>
      <a className="mono back-top" href="#top">
        Back to top <span aria-hidden="true">+</span>
      </a>
    </footer>
  );
}

export function App() {
  const [motion, setMotion] = useMotionPreference();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero motion={motion} />
        <TopicsBanner />
        <Projects />
        <About />
        <Playground motion={motion} enableMotion={() => setMotion(true)} />
        <Contact />
      </main>
      <Footer
        motion={motion}
        toggleMotion={() => setMotion((enabled) => !enabled)}
      />
    </>
  );
}
