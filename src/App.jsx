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
  { id: "home", label: "홈", icon: UserRound },
  { id: "about", label: "경력 및 활동", icon: UserRound },
  { id: "skills", label: "기술 스택", icon: Code2 },
  { id: "projects", label: "프로젝트 소개", icon: FolderGit2 },
  { id: "lab", label: "학습 성과", icon: Terminal },
  { id: "contact", label: "Contact Me", icon: Mail }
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
          <span>JY<span className="blue">.SECURITY</span></span>
        </div>

        <div className="sidebar-profile">
          <div className="profile-avatar">JY</div>
          <h3>{profile.name}</h3>
          <p>보안 전문가</p>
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
          성장하는 사이버 보안 전문가
        </div>
        {/* !!!이 부분 처리!!! */}
        <h2>
          새롭게 도전하며
          <br />
          <span>끈임없이 성장합니다.</span>
        </h2>

        <h2>{profile.name} <small>/ {profile.englishName}</small></h2>

        <p className="hero-description">
          {profile.introduction}
        </p>

        <div className="hero-tags">
          <span>취약점 분석</span>
          <span>보안 컨설팅</span>
          <span>인프라 보안</span>
          <span>보안 엔지니어링</span>
        </div>

        <div className="hero-actions">
          <button
            className="primary-button"
            onClick={() => onNavigate("projects")}
          >
            프로젝트 목록 <ArrowUpRight size={17} />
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
          {/* <span></span> */}
          <strong>01 / 07</strong>
        </div>
      </div>

      <div className="scroll-indicator">
        스크롤을 내려주세요 <ChevronDown size={16} />
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <SectionTitle
        number="01"
        title="소개"
        // subtitle="My background, experiences and direction."
      />

      <div className="about-grid">
        <div className="about-main">
          <span className="small-label"></span>
          <h3>
            끈임없이 새로운 분야에 도전하며
            <br />
            <span className="blue">꾸준하게 성장해 나가는 사람.</span>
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
          <span className="small-label">이력 사항Y</span>

          <div className="career-item">
            <span>01</span>
            <div>
              <h4>광고홍보학과 졸업</h4>
              <p>중앙대학교 광고홍보학과 졸업</p>
            </div>
          </div>

          <div className="career-item">
            <span>02</span>
            <div>
              <h4>전통주 전문가</h4>
              <p>전통주 양조,제품관리 및 소믈리에를 경험</p>
              <p>2020.06 ~ 2022.12</p>
            </div>
          </div>

          <div className="career-item">
            <span>03</span>
            <div>
              <h4>부트캠프</h4>
              <p>솔데스크 웹/앱 개발 과정 수료</p>
              <p>2025.03 ~ 2025.10</p>
 
            </div>
          </div>
          <div className="career-item">
            <span>04</span>
            <div>
              <h4>사이버 보안</h4>
              <p>사이버 보안 전문가 목표</p>
              <p>2025.10 ~ </p>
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
        title="기술 스택"
        subtitle="제가 공부하고 활용한 기술 스택입니다."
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
        title="프로젝트"
        subtitle="제가 수행한 보안 프로젝트 목록입니다."
      />

      <div className="projects-list">
        {projects.map((project) => (
          <article
            className="project-card"
            key={project.number}
          >
            {/* 프로젝트 번호 */}
            <div className="project-number">
              {project.number}
            </div>

            {/* 프로젝트 내용 */}
            <div className="project-content">
              <span className="small-label">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            {/* 프로젝트 정보 및 상세 보기 */}
            <div className="project-meta">

              <div className="project-info">
                <span>{project.period}</span>

                <span className="project-status">
                  {project.status}
                </span>
              </div>

              <a
  className="project-link"
  href={project.link}
  aria-label={`${project.title} 프로젝트 상세 보기`}
>
  <span className="project-link-label">VIEW</span>
  <span className="project-link-text">
    프로젝트 저장소
  </span>
  <ArrowUpRight size={19} />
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
      />

      <div className="contact-card">
        <h3>방문해 주셔서 감사합니다.</h3>
        <p>저의 보안 엔지니어 성장 여정을 기록합니다.</p>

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
