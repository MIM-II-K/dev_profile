
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Download,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Code2,
  Database,
  Server,
  Layers3,
  ExternalLink,
} from "lucide-react";

const PROJECTS = [
  {
    number: "01",
    name: "Lumniscate",
    category: "PRODUCT ENGINEERING",
    description:
      "A configurable software marketplace that brings product discovery, interactive demonstrations, package selection and custom implementation requests into one experience.",
    contribution:
      "Designed the product experience and developed the frontend and backend architecture, including configurable solution data and database-backed services.",
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Supabase"],
    url: "https://lumniscate.vercel.app",
    linkLabel: "Explore product",
    featured: true,
  },
  {
    number: "02",
    name: "Payment Integration Lab",
    category: "BACKEND ENGINEERING",
    description:
      "A payment-processing backend exploring the reliability requirements of online transactions and gateway integrations.",
    contribution:
      "Implemented order and payment-attempt models, eSewa sandbox integration, signed callback verification, idempotent processing and automated tests.",
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Pytest"],
    featured: true,
  },
  {
    number: "03",
    name: "Hospital Management System",
    category: "SYSTEM DEVELOPMENT",
    description:
      "A modular hospital management application with staff authentication, role separation and relational data management.",
    contribution:
      "Worked on the SQLite-to-Supabase PostgreSQL migration, Alembic schema management, staff account workflows and Docker-based deployment.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Supabase", "Docker"],
    featured: true,
  },
  {
    number: "04",
    name: "Restaurant POS",
    category: "FULL-STACK DEVELOPMENT",
    description:
      "A restaurant operations application designed around practical table-based ordering and the coordination of front-of-house and kitchen workflows.",
    contribution:
      "Developed the application structure around owner and kitchen-staff roles, authentication and a mobile-oriented operating workflow.",
    stack: ["React", "TypeScript", "Express", "FastAPI", "JWT"],
    url: "https://bhansa-pos.vercel.app",
    linkLabel: "Explore application",
  },
  {
    number: "05",
    name: "NepalPay Municipal Billing",
    category: "SYSTEM CONCEPT",
    description:
      "A proposed QR payment architecture for municipal billing with centralized merchant processing and ward-level payment identification.",
    contribution:
      "Developed the workflow and data-mapping concept for associating transactions with wards, billing subjects and service records.",
    stack: ["QR Payments", "Payment Architecture", "Database Design"],
  },
  {
    number: "06",
    name: "NGAU Bazaar",
    category: "MARKETPLACE DEVELOPMENT",
    description:
      "A marketplace concept centred on traditional products, locally made crafts and organic goods.",
    contribution:
      "Explored the application architecture, marketplace workflows and real-time communication using WebSockets and Redis Pub/Sub.",
    stack: ["FastAPI", "Django", "React", "PostgreSQL", "Redis"],
    url: "https://ngau-bazaar.vercel.app",
    linkLabel: "View project",
  },
];

const EXPERTISE = [
  {
    number: "01",
    icon: Server,
    title: "Backend engineering",
    description:
      "API development, application structure, authentication, request validation and service-layer design.",
    technologies: ["Python", "FastAPI", "Pydantic", "SQLAlchemy"],
  },
  {
    number: "02",
    icon: Database,
    title: "Data & persistence",
    description:
      "Relational data modelling, schema evolution, database integration and transaction-oriented workflows.",
    technologies: ["PostgreSQL", "SQLite", "Redis", "Alembic"],
  },
  {
    number: "03",
    icon: Layers3,
    title: "Application development",
    description:
      "Building responsive interfaces and connecting frontend applications to backend services.",
    technologies: ["React", "TypeScript", "Vite", "REST APIs"],
  },
  {
    number: "04",
    icon: Code2,
    title: "Development & delivery",
    description:
      "Containerised development, version control, automated testing and application deployment.",
    technologies: ["Docker", "Git", "Pytest", "Linux"],
  },
];

const LINKS = {
  github: "https://github.com/MIM-II-K",
  linkedin: "https://linkedin.com/in/ennzaen",
  email: "ennzaen@gmail.com",
};

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  );
}

function ProjectCard({
  project,
}: {
  project: (typeof PROJECTS)[number];
}) {
  return (
    <motion.article
      variants={fadeUp}
      className={`project-card ${project.featured ? "project-featured" : ""}`}
    >
      <div className="project-card-top">
        <span className="project-number">{project.number}</span>
        <span className="project-category">{project.category}</span>
      </div>

      <div className="project-card-body">
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>

        <div className="project-contribution">
          <span>ENGINEERING NOTES</span>
          <p>{project.contribution}</p>
        </div>

        <div className="project-tags">
          {project.stack.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </div>

      <div className="project-card-footer">
        <span>INDEPENDENT PROJECT</span>

        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.linkLabel}: ${project.name}`}
          >
            {project.linkLabel}
            <ArrowUpRight size={15} />
          </a>
        ) : (
          <span className="project-no-link">Case study in progress</span>
        )}
      </div>
    </motion.article>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const shouldReduceMotion = useReducedMotion();

  const navigate = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        publicKey
      );

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const reveal = shouldReduceMotion
    ? {}
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.15 },
        variants: {
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.12 },
          },
        },
      };

  return (
    <main className="portfolio">
      {/* NAVIGATION */}
      <header className="site-header">
        <div className="site-container nav-inner">
          <a
            href="#hero"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              navigate("hero");
            }}
          >
            <span className="brand-mark">IT.</span>
            <span className="brand-name">INJAN THADA</span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {[
              ["About", "about"],
              ["Projects", "projects"],
              ["Expertise", "expertise"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <button key={id} onClick={() => navigate(id)}>
                {label}
              </button>
            ))}
          </nav>

          <a className="nav-cta" href="#contact">
            Let's talk <ArrowUpRight size={15} />
          </a>

          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {[
              ["About", "about"],
              ["Projects", "projects"],
              ["Expertise", "expertise"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <button key={id} onClick={() => navigate(id)}>
                {label} <ArrowUpRight size={15} />
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* HERO */}
      <section id="hero" className="hero-section">
        <div className="site-container">
          <div className="hero-topline">
            <span>SOFTWARE ENGINEER</span>
            <span>INDEPENDENTLY BUILT · NEPAL</span>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.14 } },
            }}
            className="hero-content"
          >
            <motion.p variants={fadeUp} className="hero-intro">
              Engineering practical software, one system at a time.
            </motion.p>

            <motion.h1 variants={fadeUp}>
              Thoughtful engineering.
              <br />
              <span>Useful software.</span>
            </motion.h1>

            <motion.div variants={fadeUp} className="hero-bottom">
              <p>
                I'm Injan — a software engineer working across backend
                systems and full-stack applications. I build products,
                design APIs and work through the technical details that
                make software dependable.
              </p>

              <div className="hero-actions">
                <button
                  className="button-primary"
                  onClick={() => navigate("projects")}
                >
                  Explore my work <ArrowDownRight size={17} />
                </button>

                <button
                  className="button-text"
                  onClick={() => navigate("contact")}
                >
                  Get in touch <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.div>
          </motion.div>

          <div className="hero-bottom-line">
            <span>PYTHON / REACT / POSTGRESQL</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="about" className="about-section section-spacing">
        <div className="site-container">
          <SectionLabel number="01">A LITTLE ABOUT MY WORK</SectionLabel>

          <div className="about-layout">
            <h2>
              I care about
              <span> how software</span> is built,
              not just how it looks.
            </h2>

            <div className="about-copy">
              <p>
                My work sits primarily at the intersection of backend
                development, data management and application engineering.
                I enjoy taking a loosely defined problem and turning it
                into a system with clear responsibilities and predictable
                behaviour.
              </p>

              <p>
                I've worked on projects involving payment processing,
                staff authentication, database migrations, marketplace
                workflows and operational software. Each has given me a
                different opportunity to think about architecture,
                integration and the realities of delivering a usable
                application.
              </p>

              <p>
                I'm continuing to deepen my engineering fundamentals,
                particularly around backend architecture, database
                reliability, testing and infrastructure.
              </p>

              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Follow my work on GitHub <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="projects-section section-spacing">
        <div className="site-container">
          <SectionLabel number="02">SELECTED PROJECTS</SectionLabel>

          <div className="section-heading-row">
            <h2>Work worth looking into.</h2>
            <p>
              A selection of independent projects, experiments and
              application development work.
            </p>
          </div>

          <motion.div className="project-grid" {...reveal}>
            {PROJECTS.map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section id="expertise" className="expertise-section section-spacing">
        <div className="site-container">
          <SectionLabel number="03">TECHNICAL CAPABILITIES</SectionLabel>

          <div className="section-heading-row">
            <h2>Tools are useful. Understanding is essential.</h2>
            <p>
              Technologies I've worked with across my projects.
              These are practical areas of development, not proficiency
              rankings.
            </p>
          </div>

          <div className="expertise-grid">
            {EXPERTISE.map((item) => {
              const Icon = item.icon;

              return (
                <article className="expertise-card" key={item.number}>
                  <div className="expertise-card-top">
                    <Icon size={22} strokeWidth={1.5} />
                    <span>{item.number}</span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className="project-tags">
                    {item.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="additional-skills">
            <span>ALSO FAMILIAR WITH</span>
            <p>
              JavaScript · SQL · Django · Express · React Native ·
              WebSockets · Firebase · Supabase · Git · OpenAPI
            </p>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="education-section section-spacing">
        <div className="site-container">
          <SectionLabel number="04">EDUCATION</SectionLabel>

          <div className="education-row">
            <div>
              <span className="project-category">UNDERGRADUATE DEGREE</span>
              <h2>Computer Systems Engineering</h2>
              <p>
                BSc (Hons) · University of Sunderland
              </p>
              <p className="education-institution">
                ISMT College
              </p>
            </div>

            <span className="education-note">
              TU equivalence certificate
            </span>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section section-spacing">
        <div className="site-container">
          <SectionLabel number="05">CONTACT</SectionLabel>

          <div className="contact-layout">
            <div className="contact-copy">
              <h2>
                Have a problem
                <span> worth solving?</span>
              </h2>

              <p>
                I'm interested in thoughtful engineering work,
                collaborative projects and opportunities to contribute
                to useful products.
              </p>

              <a href={`mailto:${LINKS.email}`} className="contact-email">
                {LINKS.email} <ArrowUpRight size={17} />
              </a>

              <div className="social-links">
                <a href={LINKS.github} target="_blank" rel="noreferrer">
                  <Github size={19} /> GitHub
                </a>
                <a href={LINKS.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={19} /> LinkedIn
                </a>
              </div>
            </div>

            <div className="contact-form-wrapper">
              {status === "success" ? (
                <div className="form-feedback">
                  <CheckCircle2 size={30} />
                  <h3>Message received.</h3>
                  <p>Thank you for reaching out. I'll get back to you.</p>
                  <button
                    className="text-link"
                    onClick={() => setStatus("idle")}
                  >
                    Send another message <ArrowRight size={15} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-header">
                    <span>GET IN TOUCH</span>
                    <span>01 — 03</span>
                  </div>

                  <label>
                    Your name
                    <input
                      name="name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="How should I address you?"
                      required
                    />
                  </label>

                  <label>
                    Email address
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      required
                    />
                  </label>

                  <label>
                    What would you like to discuss?
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Tell me a little about your project or opportunity..."
                      rows={5}
                      required
                    />
                  </label>

                  {status === "error" && (
                    <div className="form-error" role="alert">
                      <AlertCircle size={16} />
                      Unable to send. Check the email configuration or
                      contact me directly.
                    </div>
                  )}

                  <button
                    type="submit"
                    className="button-primary form-submit"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="animate-spin" size={17} />
                        Sending
                      </>
                    ) : (
                      <>
                        Send message <ArrowUpRight size={17} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="site-container footer-inner">
          <a href="#hero" className="brand">
            <span className="brand-mark">IT.</span>
            <span className="brand-name">INJAN THADA</span>
          </a>

          <span>Designed and developed with intention.</span>

          <span>
            © {new Date().getFullYear()} Injan Thada
          </span>
        </div>
      </footer>
    </main>
  );
}
