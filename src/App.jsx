import React, { useEffect } from "react";
import "./home.css";

const EMAIL = "iammayankg@gmail.com";
const RESUME_URL = "/resume.pdf";
const BLOG_URL = "https://blog.bayesrule.me";
const GITHUB_URL = "https://github.com/iammayankg";
const OPT_PAPER_URL = "https://opt-ml.org/papers/2026/paper93.pdf";

const ext = { target: "_blank", rel: "noopener noreferrer" };

const NAV = [
  ["About", "#about"],
  ["Research", "#research"],
  ["Experience", "#experience"],
  ["Blog", BLOG_URL],
];

const PROJECTS = [
  {
    when: "2026",
    title: "AI safety and explainability research (Algoverse)",
    body: "Mechanistic and post-hoc explainability; circuit-level interpretability and non-autoregressive classifiers.",
  },
  {
    when: "2016 –",
    title: "Triangle algorithm for SVMs",
    body: "Geometric, Frank–Wolfe-style solvers for hard-margin and large-scale SVMs, with Prof. Bahman Kalantari.",
  },
];

const EXPERIENCE = [
  {
    org: "Apple",
    when: "2026 – present",
    role: "Senior Software Engineer, iCloud Content Storage",
    points: ["Distributed storage infrastructure: Cassandra, object stores and caching."],
  },
  {
    org: "Bloomberg",
    when: "2016 – 2026",
    role: "Senior Software Engineer",
    points: [
      "Compliance engine: watchlist datasets and the WLIS function for order management.",
      "Document extraction: graph-based parsing of financial models and filings; geometric table detection.",
      "Data quality and provenance tooling for ingestion pipelines.",
    ],
  },
  {
    org: "Rutgers University",
    when: "2014 – 2015",
    role: "Graduate Assistant, CAIT",
    points: ["WebGL visualization of bridge structural-health data."],
  },
  {
    org: "Sourcebits",
    when: "2012 – 2014",
    role: "Software Engineer",
    points: ["Game engine work in C++/OpenGL and backend services for iPad apps."],
  },
];

function App() {
  useEffect(() => {
    document.title = "Mayank Gupta";
  }, []);

  return (
    <div className="home" id="top">
      <nav>
        <div className="wrap">
          <a className="brand" href="#top">
            Mayank Gupta
          </a>
          <ul>
            {NAV.map(([label, href]) => (
              <li key={label}>
                <a href={href} {...(href.startsWith("http") ? ext : {})}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <header className="hero">
        <div className="wrap">
          <h1>Mayank Gupta</h1>
          <p className="tagline">Software engineer · Seattle, WA</p>
          <p className="lede">
            I work on distributed storage at Apple. Before that I spent ten years at Bloomberg.
            Outside work I read and write about optimization, machine learning and AI safety.
          </p>
          <ul className="links">
            <li>
              <a href={`mailto:${EMAIL}`}>Email</a>
            </li>
            <li>
              <a href={RESUME_URL} {...ext}>
                Résumé
              </a>
            </li>
            <li>
              <a href={BLOG_URL} {...ext}>
                Blog
              </a>
            </li>
            <li>
              <a href={GITHUB_URL} {...ext}>
                GitHub
              </a>
            </li>
          </ul>
          <div className="formula" aria-label="Bayes' rule">
            <span>P(H&thinsp;|&thinsp;E) =</span>
            <span className="frac">
              <span className="num">P(E&thinsp;|&thinsp;H)&thinsp;P(H)</span>
              <span className="den">P(E)</span>
            </span>
          </div>
        </div>
      </header>

      <section id="about">
        <div className="wrap">
          <h2>About</h2>
          <p>
            I’ve been writing software for about fourteen years, mostly on backend and data
            systems. At Bloomberg I worked on document extraction, data quality tooling and,
            most recently, the compliance engine behind order management. Now I’m at Apple,
            working on iCloud storage.
          </p>
          <p>
            I studied computer science at Rutgers, where my thesis compared geometric and
            classical solvers for support vector machines. These days I’m mostly interested in
            interpretability and in how we can tell whether a model’s explanations hold up.
          </p>
        </div>
      </section>

      <section id="research">
        <div className="wrap">
          <h2>Research &amp; projects</h2>
          <ul className="items">
            {PROJECTS.map((p) => (
              <li key={p.title}>
                <div className="head">
                  <h3>{p.title}</h3>
                  <span className="when">{p.when}</span>
                </div>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>

          <h2 style={{ marginTop: 36 }}>Publications</h2>
          <ul className="items">
            <li>
              <div className="title">
                Guarded Block Transfers for Polytope Distance: Linear Convergence with Explicit
                Constants and Gap-Certified Screening for SVM Training
              </div>
              <p>
                <em>OPT 2026</em> (NeurIPS Workshop on Optimization for Machine Learning), 2026.{" "}
                <a href={OPT_PAPER_URL} {...ext}>
                  PDF
                </a>
              </p>
            </li>
            <li>
              <div className="title">
                An Enhanced Triangle Algorithm for Large-Scale Support Vector Machine
                Optimization: A Comparative Study with Classical and Modern Solvers
              </div>
              <p>
                With B. Kalantari. <em>Journal of Intelligent Decision Making and Information
                Science</em>, 3(9s), 2026.
              </p>
            </li>
            <li>
              <div className="title">
                Comparison of the Triangle Algorithm and SMO for Solving the Hard Margin Problem
              </div>
              <p>M.S. thesis, Rutgers, 2016.</p>
            </li>
          </ul>
          <p className="note">
            I also review for Springer Nature’s <em>Discover Computing</em> and for IEEE
            courses.
          </p>
        </div>
      </section>

      <section id="experience">
        <div className="wrap">
          <h2>Experience</h2>
          <ul className="jobs">
            {EXPERIENCE.map((job) => (
              <li key={job.org}>
                <div className="head">
                  <h3>{job.org}</h3>
                  <span className="when">{job.when}</span>
                </div>
                <div className="role">{job.role}</div>
                <ul>
                  {job.points.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="note">
            Education: M.S. Computer Science, Rutgers (2016) · B.Tech Information Technology,
            VIT (2012). More detail in my <a href={RESUME_URL} {...ext}>résumé</a>.
          </p>
        </div>
      </section>

      <footer>
        <div className="wrap">
          © {new Date().getFullYear()} Mayank Gupta · <a href={`mailto:${EMAIL}`}>{EMAIL}</a> ·{" "}
          <a href="/bookshelf">Bookshelf</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
