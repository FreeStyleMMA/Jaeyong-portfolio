import {
  GitBranch,
  Mail,
  Menu,
  X,
  ShieldCheck,
  Network,
  Server,
  Code2,
  FolderGit2,
  Terminal,
  ArrowUpRight,
  ChevronDown,
  UserRound,
  BookOpen,
  BriefcaseBusiness
} from "lucide-react";

import { useState } from "react";
import { profile, skills, projects, labs } from "./data/portfolio";
import "./App.css";

const navigation = [
  { id: "home", label: "HOME", icon: UserRound },
  { id: "about", label: "ABOUT ME", icon: UserRound },
  { id: "skills", label: "TECHNICAL SKILLS", icon: Code2 },
  { id: "projects", label: "PROJECTS", icon: FolderGit2 },
  { id: "lab", label: "SECURITY LAB", icon: Terminal },
  { id: "contact", label: "CONTACT", icon: Mail }
];

function Sidebar({ active, onNavigate, open, setOpen }) {
  return (
    <>
      <button
        className="mobile-menu"
        onClick={() => setOpen(!open)}
        aria-label="메뉴 열기"
      >
        {open ? <X /> : <Menu />}
      </button>

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <ShieldCheck size={30} />
          <span>JY<span className="blue">.SEC</span></span>
        </div>

        <div className="sidebar-profile">
          <div className="profile-avatar">JY</div>
          <h3>{profile.name}</h3>
          <p>Security Engineer</p>
        </div>

        <div className="nav-label">PORTFOLIO</div>

        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`nav-item ${active === item.id ? "active" : ""}`}
                onClick={() => {
                  onNavigate(item.id);
                  setOpen(false);
                }}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="availability">
            <span className="status-dot" />
            OPEN TO OPPORTUNITIES
          </div>

          <a href={profile.github} target="_blank" rel="noreferrer">
            <GitBranch size={18} /> GitHub
          </a>
          <a href={`mailto:${profile.email}`}>
            <Mail size={18} /> Email
          </a>
        </div>
      </aside>
    </>
  );
}

function SectionTitle({ number, title, subtitle }) {
  return (
    <div className="section-heading">
      <span className="section-number">{number} / PORTFOLIO</span>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

function Hero({ onNavigate }) {
  return (
    <section id="home" className="hero section">
      <div className="hero-content">
        <div className="eyebrow">
          <span className="status-dot" />
          ASPIRING SECURITY ENGINEER
        </div>

        <h1>
          Securing Networks.
          <br />
          <span>Protecting Systems.</span>
        </h1>

        <h2>{profile.name} <small>/ {profile.englishName}</small></h2>

        <p className="hero-description">
          {profile.introduction}
        </p>

        <div className="hero-tags">
          <span>NETWORK SECURITY</span>
          <span>INFRASTRUCTURE</span>
          <span>VULNERABILITY ASSESSMENT</span>
        </div>

        <div className="hero-actions">
          <button
            className="primary-button"
            onClick={() => onNavigate("projects")}
          >
            Explore Projects <ArrowUpRight size={17} />
          </button>

          <button
            className="secondary-button"
            onClick={() => onNavigate("contact")}
          >
            Contact Me <Mail size={17} />
          </button>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-circle">
          <ShieldCheck size={100} strokeWidth={1} />
        </div>
        <div className="visual-label">
          <span>SECURITY</span>
          <strong>01 / 07</strong>
        </div>
      </div>

      <div className="scroll-indicator">
        SCROLL TO EXPLORE <ChevronDown size={16} />
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <SectionTitle
        number="01"
        title="About Me"
        subtitle="My background, experiences and direction."
      />

      <div className="about-grid">
        <div className="about-main">
          <span className="small-label">INTRODUCTION</span>
          <h3>
            새로운 분야에 도전하며
            <br />
            <span className="blue">전문성을 만들어가는 사람.</span>
          </h3>

          <p>
            광고홍보학과 졸업 후 전통주 양조사와 소믈리에를
            경험했습니다. 다양한 분야에서 문제를 해결하고
            협업하는 경험을 쌓았으며, 현재는 사이버 보안
            전문가를 목표로 새로운 도전을 이어가고 있습니다.
          </p>

          <p>
            네트워크와 시스템의 구조를 이해하고,
            보안 위협을 분석하며 실제 환경에서
            안전한 인프라를 구축하는 역량을 키우고 있습니다.
          </p>
        </div>

        <div className="career-card">
          <span className="small-label">CAREER JOURNEY</span>

          <div className="career-item">
            <span>01</span>
            <div>
              <h4>Advertising & PR</h4>
              <p>중앙대학교 광고홍보학과</p>
            </div>
          </div>

          <div className="career-item">
            <span>02</span>
            <div>
              <h4>Traditional Liquor</h4>
              <p>양조 및 제품 관리 경험</p>
            </div>
          </div>

          <div className="career-item">
            <span>03</span>
            <div>
              <h4>Cyber Security</h4>
              <p>Network Security Engineer 목표</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const icons = [Network, Server, ShieldCheck, Code2];

  return (
    <section id="skills" className="section">
      <SectionTitle
        number="02"
        title="Technical Skills"
        subtitle="Technologies and tools I have studied and practiced."
      />

      <div className="skills-grid">
        {skills.map((skill, index) => {
          const Icon = icons[index];

          return (
            <article className="skill-card" key={skill.category}>
              <div className="skill-icon"><Icon size={25} /></div>
              <h3>{skill.category}</h3>
              <p>{skill.description}</p>

              <div className="skill-tags">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <SectionTitle
        number="03"
        title="Featured Projects"
        subtitle="Practical experience through development and security projects."
      />

      <div className="projects-list">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-number">{project.number}</div>

            <div className="project-content">
              <span className="small-label">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <div className="project-meta">
              <span>{project.period}</span>
              <span className="project-status">{project.status}</span>
              <a href={project.link} aria-label="프로젝트 상세 보기">
                <ArrowUpRight size={22} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function SecurityLab() {
  return (
    <section id="lab" className="section">
      <SectionTitle
        number="04"
        title="Security Lab"
        subtitle="Hands-on security practices and technical research."
      />

      <div className="lab-grid">
        {labs.map((lab, index) => (
          <article className="lab-card" key={lab.title}>
            <span className="lab-number">LAB / 0{index + 1}</span>
            <Terminal size={27} />
            <h3>{lab.title}</h3>
            <p>{lab.description}</p>
            <span className="lab-tool">{lab.tool}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <SectionTitle
        number="05"
        title="Contact"
        subtitle="Let's connect and build something secure."
      />

      <div className="contact-card">
        <h3>Thank you for visiting.</h3>
        <p>보안 엔지니어로 성장하기 위한 여정을 기록합니다.</p>

        <div className="contact-links">
          <a href={profile.github} target="_blank" rel="noreferrer">
            <GitBranch /> GitHub <ArrowUpRight size={16} />
          </a>
          <a href={`mailto:${profile.email}`}>
            <Mail /> {profile.email} <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (id) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <div className="portfolio">
      <Sidebar
        active={active}
        onNavigate={navigate}
        open={menuOpen}
        setOpen={setMenuOpen}
      />

      <main className="main-content">
        <Hero onNavigate={navigate} />
        <About />
        <Skills />
        <Projects />
        <SecurityLab />
        <Contact />

        <footer>
          © 2026 SHIN JAEYONG. ALL RIGHTS RESERVED.
        </footer>
      </main>
    </div>
  );
}
