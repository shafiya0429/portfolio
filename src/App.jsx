
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  X,
  Code2,
  Sparkles,
  GraduationCap,
  Braces,
  Database,
  Layers3,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Sun,
  Moon,
  Award,
  Download
} from "lucide-react";

/* ================= PROJECT DATA ================= */

const projects = [
  {
    number: "01",
    name: "LeadAlert",
    type: "Full Stack Development · Social Media Automation",
    shortDescription:
      "Developed a Smart Social Media Lead Management System that centralizes customer enquiries from Facebook and Instagram Lead Ads, helping businesses manage leads, track enquiry status, identify duplicates, and streamline customer follow-ups.",
    problem:
      "Businesses running social media advertisements receive customer enquiries across different platforms. Managing these enquiries manually can result in missed opportunities, duplicate records, delayed responses, and difficulty tracking potential customers.",
    solution:
      "Designed a centralized lead management platform that integrates with Meta platforms to retrieve social media enquiries, process lead information, and display it through a dashboard. The system also supports lead tracking and email and SMS notification workflows.",
    workflow: [
      "Users register and securely log in to the application.",
      "Businesses create and manage their business profiles.",
      "Facebook Pages and Instagram Professional accounts are connected through Meta authentication.",
      "Meta Graph API and Webhooks are used to retrieve and receive lead information.",
      "The Django backend processes lead data and stores it in the MySQL database.",
      "The React dashboard displays collected leads with search, sorting, filtering, and status management.",
      "Email and SMS notification workflows inform businesses about new customer enquiries."
    ],
    features: [
      "User registration and login",
      "Forgot password and password reset functionality",
      "Business profile management",
      "Facebook Page integration through Meta authentication",
      "Instagram Professional account integration",
      "Meta Graph API integration for lead retrieval",
      "Webhook-based lead event handling",
      "Centralized lead collection and management dashboard",
      "Duplicate lead detection",
      "Lead search, sorting, and filtering",
      "Lead status tracking and management",
      "Email notification integration",
      "SMS notification integration",
      "Notification history management"
    ],
    stack: [
      "Python",
      "Django",
      "Django REST Framework",
      "React",
      "JavaScript",
      "MySQL",
      "Meta Graph API",
      "Webhooks",
      "JWT Authentication"
    ],
    role:
      "Worked on full-stack application development, including Django backend implementation, REST API integration, React frontend connectivity, database operations, Meta API integration, lead management workflows, and notification handling.",
    github: "",
    demo: ""
  },

  {
    number: "02",
    name: "AI-Powered Multilingual Video Conferencing",
    type: "Artificial Intelligence · Speech Processing · Communication",
    shortDescription:
      "Designed an AI-powered multilingual video conferencing solution that aims to reduce language barriers by combining speech recognition and language translation for more accessible online communication.",
    problem:
      "Online meetings involving participants who speak different languages can create communication barriers. Participants may find it difficult to understand conversations, follow discussions, and collaborate effectively when language support is limited.",
    solution:
      "Proposed a multilingual communication solution that applies speech recognition and language translation concepts to convert spoken conversations into text and make translated content available to participants in their preferred languages.",
    workflow: [
      "Participants join an online video conferencing session.",
      "Spoken audio is captured for speech processing.",
      "Speech recognition technology converts spoken content into text.",
      "The recognized text is processed by a language translation component.",
      "Translated content is made available to support cross-language understanding.",
      "Participants can follow conversations with assistance from multilingual text output."
    ],
    features: [
      "Multilingual communication support",
      "Speech recognition and audio-to-text conversion",
      "Language translation support",
      "Text-based representation of spoken conversations",
      "Cross-language communication assistance",
      "Improved accessibility for multilingual meetings",
      "AI-based speech processing workflow"
    ],
    stack: [
      "Python",
      "Artificial Intelligence",
      "Speech Recognition",
      "Natural Language Processing",
      "Language Translation",
      "Web Technologies"
    ],
    role:
      "Focused on the project concept and application of AI-based speech processing and language translation to address real-world communication challenges and improve multilingual collaboration.",
    github: "",
    demo: ""
  },

  {
    number: "03",
    name: "Student Management System",
    type: "Full Stack Development · Web Application",
    shortDescription:
      "Developed a full-stack Student Management System using Django and React. The application provides a user-friendly interface for managing student information through REST API integration.",
    problem:
      "Managing student information manually can be time-consuming and difficult to maintain. Educational institutions need an organized way to store, access, and manage student records.",
    solution:
      "Developed a full-stack web application using React for the frontend and Django REST Framework for the backend. Integrated REST APIs to enable communication between the frontend and backend and manage student information.",
    workflow: [
      "Users access the Student Management System through the React frontend.",
      "The frontend communicates with the Django backend using REST APIs.",
      "Django REST Framework processes incoming API requests.",
      "Student information is stored and managed in the SQLite database.",
      "The application retrieves student records and displays them in the React interface.",
      "Users can manage student information through the available application features."
    ],
    features: [
      "Student information management",
      "React-based user interface",
      "Django REST API integration",
      "Backend data processing using Django",
      "SQLite database integration",
      "Frontend and backend communication",
      "Full-stack application development"
    ],
    stack: [
      "Python",
      "Django",
      "Django REST Framework",
      "React",
      "JavaScript",
      "SQLite",
      "HTML",
      "CSS",
      "Bootstrap"
    ],
    role:
      "Developed the full-stack application using Django and React. Worked on backend API development, frontend implementation, database integration, and connecting React components with Django REST APIs. Also deployed the frontend application using GitHub Pages.",
    github: "https://github.com/shafiya0429/student-management-system",
    demo: "https://shafiya0429.github.io/student-management-system/"
  }
];

/* ================= SKILLS DATA ================= */

const skills = [
  { name: "Python", group: "Programming", icon: "Py", level: "Advanced" },
  { name: "Django", group: "Backend", icon: "Dj", level: "Project experience" },
  { name: "Django REST Framework", group: "Backend", icon: "API", level: "Project experience" },
  { name: "React", group: "Frontend", icon: "Re", level: "Project experience" },
  { name: "JavaScript", group: "Frontend", icon: "JS", level: "Project experience" },
  { name: "HTML & CSS", group: "Frontend", icon: "5", level: "Project experience" },
  { name: "Oracle SQL", group: "Database", icon: "SQL", level: "Advanced" },
  { name: "PL/SQL", group: "Database", icon: "PL", level: "Project experience" }
];

/* ================= CERTIFICATIONS DATA ================= */

const certifications = [
  {
    number: "01",
    title: "AI/ML Virtual Internship",
    organization: "AWS Academy",
    description:
      "Virtual internship focused on Artificial Intelligence and Machine Learning."
  },
  {
    number: "02",
    title: "Developer Virtual Internship",
    organization: "AWS Academy",
    description:
      "Developer-focused virtual internship through AWS Academy."
  },
  {
    number: "03",
    title: "Data Analytics Job Simulation",
    organization: "Deloitte Forage",
    description:
      "Job simulation focused on practical data analytics tasks and problem-solving."
  },
  {
    number: "04",
    title: "Frontend Developer Certificate",
    organization: "HackerRank",
    description:
      "Certificate demonstrating frontend development skills."
  }
];

/* ================= ANIMATION ================= */

const reveal = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut"
    }
  }
};

/* ================= SECTION TITLE ================= */

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      className="section-title"
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <span className="eyebrow">
        <Sparkles size={14} />
        {eyebrow}
      </span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </motion.div>
  );
}

/* ================= PROJECT CARD ================= */

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      className="glass-card project-card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.08 }}
    >
      <div className="project-number">{project.number}</div>

      <div className="project-content">
        <span className="project-type">{project.type}</span>
        <h3>{project.name}</h3>
        <p>{project.shortDescription}</p>

        <div className="tag-list">
          {project.stack.map(tag => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <button
          type="button"
          className="project-details-button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
        >
          {expanded ? "Hide Project Details" : "View Project Details"}
          {expanded ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              className="project-details"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
            >
              <div className="detail-section">
                <h4>01. Problem Statement</h4>
                <p>{project.problem}</p>
              </div>

              <div className="detail-section">
                <h4>02. Proposed Solution</h4>
                <p>{project.solution}</p>
              </div>

              <div className="detail-section">
                <h4>03. Project Workflow</h4>
                <ol className="workflow-list">
                  {project.workflow.map((step, i) => (
                    <li key={i}>
                      <span className="workflow-number">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="detail-section">
                <h4>04. Key Features</h4>
                <ul className="feature-list">
                  {project.features.map((feature, i) => (
                    <li key={i}>
                      <CheckCircle2 size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="detail-section">
                <h4>05. Technologies Used</h4>
                <div className="tag-list">
                  {project.stack.map(tag => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className="detail-section role-section">
                <h4>06. My Role & Responsibilities</h4>
                <p>{project.role}</p>
              </div>

              {(project.github || project.demo) && (
                <div className="project-action-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="button button-outline"
                    >
                      <Github size={16} />
                      GitHub Repository
                      <ArrowUpRight size={16} />
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="button button-primary"
                    >
                      Live Demo
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <a
        className="project-link"
        href={project.github || "https://github.com/shafiya0429"}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open GitHub for ${project.name}`}
      >
        <ArrowUpRight />
      </a>
    </motion.article>
  );
}

/* ================= CERTIFICATIONS ================= */

function Certifications() {
  return (
    <section className="section-wrap section-block" id="certifications">
      <SectionTitle
        eyebrow="MY ACHIEVEMENTS"
        title="Certifications."
        subtitle="Professional learning experiences and technical certifications."
      />

      <div className="certifications-grid">
        {certifications.map((certificate, index) => (
          <motion.article
            className="glass-card certification-card"
            key={certificate.number}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <div className="certification-top">
              <span className="certification-number">
                {certificate.number}
              </span>
              <div className="certification-icon">
                <Award size={25} />
              </div>
            </div>

            <span className="project-type">
              {certificate.organization}
            </span>

            <h3>{certificate.title}</h3>
            <p>{certificate.description}</p>

            <div className="certification-footer">
              <CheckCircle2 size={16} />
              <span>Completed</span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

/* ================= ANIMATED COUNTER ================= */

function Counter({ value, label, suffix = "+" }) {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, latest =>
    Math.round(latest)
  );

  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const controls = animate(motionValue, value, {
        duration: 2,
        ease: "easeOut"
      });

      return () => controls.stop();
    }
  }, [isInView, value, motionValue]);

  return (
    <div className="counter-card" ref={ref}>
      <div className="counter-value">
        <motion.span>{rounded}</motion.span>
        <span>{suffix}</span>
      </div>
      <p>{label}</p>
    </div>
  );
}

/* ================= ACHIEVEMENTS ================= */

function Achievements() {
  return (
    <section className="section-wrap section-block" id="achievements">
      <SectionTitle
        eyebrow="MY PROGRESS"
        title="Learning through action."
        subtitle="A snapshot of my projects, technical learning, and certifications."
      />

      <div className="achievements-grid">
        <Counter value={3} label="Projects" />
        <Counter value={8} label="Technical Skills" />
        <Counter value={4} label="Certifications" />
      </div>
    </section>
  );
}

/* ================= MAIN APP ================= */

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState("");

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("portfolio-theme") !== "light";
  });

  useEffect(() => {
    const theme = darkMode ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [darkMode]);

  const nav = [
    "About",
    "Skills",
    "Projects",
    "Achievements",
    "GitHub",
    "Certifications",
    "Education",
    "Contact"
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* ================= NAVBAR ================= */}

      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span>
            <b>Thotlapalli Shafiya Kouser</b>
            <small>Python Full Stack Developer</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          title={darkMode ? "Light Mode" : "Dark Mode"}
        >
          {darkMode ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <a className="button button-small button-outline top-cta" href="#contact">
          <Mail size={15} />
          Let's connect
        </a>
      </header>

      <main>
        {/* ================= HERO ================= */}

        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div
              className="availability"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <span className="pulse-dot" />
              OPEN TO ENTRY-LEVEL OPPORTUNITIES
            </motion.div>

            <motion.p
              className="hello"
              initial="hidden"
              animate="visible"
              variants={reveal}
            >
              Hello, I'm
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              Thotlapalli Shafiya <span>Kouser</span>
            </motion.h1>

            <motion.h2
              className="hero-role"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
            >
              <TypeAnimation
                sequence={[
                  "Python Full Stack Developer",
                  2000,
                  "React Developer",
                  2000,
                  "Aspiring Software Engineer",
                  2000
                ]}
                wrapper="span"
                speed={50}
                deletionSpeed={60}
                repeat={Infinity}
              />
            </motion.h2>

            <motion.p
              className="hero-summary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              A recent Computer Science graduate who enjoys building
              practical web applications, solving problems, and learning
              new technologies. Ready to contribute, grow, and learn
              with an engineering team.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
            >
              <a className="button button-primary" href="#projects">
                Explore my work
                <ArrowUpRight size={17} />
              </a>

              <a
                className="button button-ghost"
                href="https://github.com/shafiya0429"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} />
                GitHub
              </a>

              <a
                className="button button-outline resume-button"
                href="/Shafiya-Kouser-Resume.pdf"
                download="Shafiya-Kouser-Resume.pdf"
              >
                <Download size={17} />
                Download Resume
              </a>
            </motion.div>

            <div className="hero-social">
              <span>BUILD</span>
              <b>·</b>
              <span>INNOVATE</span>
              <b>·</b>
              <span>GROW</span>
            </div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />

            <div className="float-chip chip-python">Py</div>
            <div className="float-chip chip-react">⚛</div>

            <div className="float-chip chip-db">
              <Database size={21} />
            </div>

            <img
              src="/assets/developer-avatar.png"
              alt="Stylized 3D developer avatar at a laptop"
            />

            <div className="visual-caption">
              <span className="caption-icon">
                <Code2 size={17} />
              </span>
              <span>
                <b>Curious mind.</b>
                <small>Building one project at a time.</small>
              </span>
            </div>
          </motion.div>

          <a className="scroll-cue" href="#about">
            SCROLL TO EXPLORE
            <ChevronDown size={15} />
          </a>
        </section>

        {/* ================= ABOUT ================= */}

        <section className="section-wrap section-block" id="about">
          <SectionTitle
            eyebrow="A LITTLE ABOUT ME"
            title="Learning by building."
            subtitle="A fresher with a strong foundation, hands-on project practice, and a genuine interest in software development."
          />

          <div className="about-grid">
            <motion.article
              className="glass-card about-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="card-icon">
                <Braces />
              </div>

              <h3>My developer story</h3>

              <p>
                I recently completed my B.Tech in Computer Science
                and Engineering from Nalla Malla Reddy Engineering
                College. I am interested in Python Full Stack
                Development and enjoy connecting frontend
                experiences with backend logic and databases.
              </p>

              <p>
                Through academic and personal projects, I have
                practised building features, integrating APIs,
                and approaching problems step by step. I am now
                looking for an entry-level opportunity where I
                can contribute and keep improving.
              </p>

              <div className="trait-row">
                <span>Quick learner</span>
                <span>Adaptable</span>
                <span>Team-oriented</span>
              </div>
            </motion.article>

            <motion.article
              className="glass-card goal-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="goal-orb">
                <Sparkles size={27} />
              </div>

              <span className="eyebrow">CAREER OBJECTIVE</span>

              <h3>Turn ideas into useful software.</h3>

              <p>
                To begin my career as a software developer,
                apply my programming and full-stack skills to
                real-world problems, and grow through
                collaboration, feedback, and continuous learning.
              </p>

              <div className="goal-foot">
                <span className="pulse-dot" />
                Looking for my first professional opportunity
              </div>
            </motion.article>
          </div>
        </section>

        {/* ================= SKILLS ================= */}

        <section className="section-wrap section-block" id="skills">
          <SectionTitle
            eyebrow="MY TOOLKIT"
            title="Skills & technologies."
            subtitle="Click any technology to highlight your selected skill."
          />

          <div className="skills-grid">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                className={`skill-card ${
                  selectedSkill === skill.name ? "active" : ""
                }`}
                onClick={() => setSelectedSkill(skill.name)}
                role="button"
                tabIndex={0}
                aria-pressed={selectedSkill === skill.name}
                onKeyDown={e => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedSkill(skill.name);
                  }
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.055 }}
              >
                <span className={`skill-symbol symbol-${i % 4}`}>
                  {skill.icon}
                </span>

                <span className="skill-name">{skill.name}</span>
                <small>{skill.group}</small>
                <em>{skill.level}</em>
              </motion.div>
            ))}
          </div>

          {selectedSkill && (
            <motion.div
              className="learning-strip selected-skill-info"
              key={selectedSkill}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="learning-icon">
                <Code2 size={18} />
              </span>

              <p>
                <b>Selected technology:</b> {selectedSkill}
              </p>
            </motion.div>
          )}

          <div className="learning-strip">
            <span className="learning-icon">
              <Layers3 size={18} />
            </span>

            <p>
              <b>Always learning:</b> Exploring Generative AI,
              Agentic AI, Docker, and modern software
              engineering practices.
            </p>
          </div>
        </section>

        {/* ================= PROJECTS ================= */}

        <section className="section-wrap section-block" id="projects">
          <SectionTitle
            eyebrow="SELECTED WORK"
            title="Projects that show how I think."
            subtitle="Explore my projects, problem statements, proposed solutions, workflows, and technical responsibilities."
          />

          <div className="project-list">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.number}
                project={project}
                index={i}
              />
            ))}
          </div>

          <p className="project-note">
            Explore the GitHub repositories and live demos
            to learn more about my projects.
          </p>
        </section>

        {/* ================= ACHIEVEMENTS ================= */}

        <Achievements />

       

        {/* ================= CERTIFICATIONS ================= */}

        <Certifications />

        {/* ================= EDUCATION ================= */}

        <section className="section-wrap section-block" id="education">
          <SectionTitle
            eyebrow="MY FOUNDATION"
            title="Education."
            subtitle="The academic foundation behind my interest in technology."
          />

          <div className="education-container">
            <motion.div
              className="glass-card education-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="education-icon">
                <GraduationCap size={27} />
              </div>

              <div className="education-details">
                <span className="project-type">BACHELOR'S DEGREE</span>
                <h3>B.Tech – Computer Science and Engineering</h3>
                <p>Nalla Malla Reddy Engineering College</p>
                <small>Recent Graduate</small>
              </div>

              <span className="education-status">Graduate</span>
            </motion.div>

            <motion.div
              className="glass-card education-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="education-icon">
                <GraduationCap size={27} />
              </div>

              <div className="education-details">
                <span className="project-type">INTERMEDIATE</span>
                <h3>Intermediate – MPC</h3>
                <p>Sri Chaitanya Junior College</p>
                <small>Anantapur, Andhra Pradesh</small>

                <div className="education-score">
                  CGPA: <strong>8.6</strong>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="glass-card education-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="education-icon">
                <GraduationCap size={27} />
              </div>

              <div className="education-details">
                <span className="project-type">
                  SECONDARY SCHOOL CERTIFICATE
                </span>
                <h3>SSC – Class 10</h3>
                <p>Sri Bruhaspathi Vidyanikethan School</p>
                <small>Anantapur, Andhra Pradesh</small>

                <div className="education-score">
                  CGPA: <strong>9.8</strong>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= CONTACT ================= */}

        <section className="section-wrap contact-section section-block" id="contact">
          <div className="contact-glow" />

          <SectionTitle
            eyebrow="LET'S TALK"
            title="Ready for the next step."
            subtitle="I would love to connect with recruiters and teams looking for an enthusiastic entry-level developer."
          />

          <motion.div
            className="contact-card glass-card"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="contact-copy">
              <h3>Have an opportunity or a project in mind?</h3>

              <p>
                Feel free to reach out. I’m happy to discuss
                my projects, technical skills, and how I can
                contribute as a fresher.
              </p>
            </div>

            <div className="contact-links">
              <a href="mailto:kousershafiya5@gmail.com">
                <Mail />
                <span>
                  <small>Email</small>
                  <b>kousershafiya5@gmail.com</b>
                </span>
                <ArrowUpRight className="link-arrow" />
              </a>

              <a
                href="https://www.linkedin.com/in/shafiyakouser"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin />
                <span>
                  <small>LinkedIn</small>
                  <b>linkedin.com/in/shafiyakouser</b>
                </span>
                <ArrowUpRight className="link-arrow" />
              </a>

              <a
                href="https://github.com/shafiya0429"
                target="_blank"
                rel="noreferrer"
              >
                <Github />
                <span>
                  <small>GitHub</small>
                  <b>github.com/shafiya0429</b>
                </span>
                <ArrowUpRight className="link-arrow" />
              </a>

              <div className="location-line">
                <MapPin />
                <span>
                  <small>Location</small>
                  <b>Hyderabad, Telangana, India</b>
                </span>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}

      <footer className="footer">
        <a className="brand" href="#home">
          <span>
            <b>Thotlapalli Shafiya Kouser</b>
            <small>Python Full Stack Developer</small>
          </span>
        </a>

        <p>
          Designed with curiosity <span>✦</span> Built with React
        </p>

        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
