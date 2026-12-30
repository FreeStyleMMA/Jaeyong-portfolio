
export const profile = {
  name: "신재용",
  englishName: "SHIN JAEYONG",
  role: "보안 전문가",
  introduction:
    "네트워크와 시스템을 이해하고, 위협을 분석하며 안전한 인프라를 구축하는 보안 전문가를 목표로 합니다.",
  email: "sjy0574@gmail.com",
  github: "https://github.com/FreeStyleMMA"
};

export const skills = [
  {
    category: "네트워크",
    description: "네트워크 구조 및 트래픽 분석",
    items: ["TCP/IP", "OSI 7 Layer", "Routing", "Switching", "VLAN", "NAT", "ACL", "Wireshark", "Nmap"]
  },
  {
    category: "INFRASTRUCTURE",
    description: "시스템 및 인프라 운영",
    items: ["Linux", "Ubuntu", "Kali Linux", "Docker", "Nginx", "AWS EC2"]
  },
  {
    category: "보안",
    description: "보안 진단 및 취약점 분석",
    items: ["Burp Suite", "Nmap", "CURL", "Metasploit", "VMware", "Hydra", "Gobuster", "OWASP", "SQL Injection", "XSS", "CSRF", "Snort", "Suricata"]
  },
  {
    category: "개발",
    description: "웹 애플리케이션 개발",
    items: ["Java","Python", "Spring Boot", "React", "JavaScript", "MySQL", "Git"]
  }
];

export const projects = [
  {
    number: "01",
    title: "CoffeeWriter Security Assessment",
    category: "웹 보안",
    description:
      "Spring Boot 기반 웹 애플리케이션의 보안 취약점을 분석하고 보안 설정을 개선한 프로젝트입니다.",
    tags: ["Spring Security", "Burp Suite", "Docker", "AWS"],
    period: "2026",
    status: "완료",
    link: "https://github.com/FreeStyleMMA/CoffeeWriter-Security-Assessment"
  }
  //   {
  //     number: "02",
  //     title: "Network Security Infrastructure",
  //     category: "NETWORK SECURITY",
  //     description:
  //       "네트워크 구조 설계와 접근통제, 보안 장비 및 트래픽 분석을 수행하는 인프라 프로젝트.",
  //     tags: ["Network", "Linux", "Firewall", "IDS / IPS"],
  //     period: "2026",
  //     status: "In Progress",
  //     link: "#"
  //   },
  //   {
  //     number: "03",
  //     title: "Web Vulnerability Analysis",
  //     category: "PENETRATION TESTING",
  //     description:
  //       "TryHackMe 환경에서 다양한 웹 취약점을 재현하고 공격 과정과 대응 방안을 분석.",
  //     tags: ["Kali Linux", "Burp Suite", "OWASP"],
  //     period: "2026",
  //     status: "Completed",
  //     link: "#"
  //   }
];

export const labs = [
  {
    title: "Web Application Security",
    description: "SQL Injection, XSS, CSRF, SSRF 취약점 실습",
    tool: "Burp Suite / Kali Linux"
  }
  // ==================여기에 공부한 내용 추가하기========================
  // {
  //   title: "Network Analysis",
  //   description: "패킷 분석, 포트 스캔, 네트워크 공격 이해",
  //   tool: "Wireshark / Nmap"
  // },
  // {
  //   title: "Linux System Security",
  //   description: "권한 관리, 서비스 설정, 시스템 보안 점검",
  //   tool: "Ubuntu / Kali Linux"
  // }
];
