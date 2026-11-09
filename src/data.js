// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Chanaka Ekanayake",
  greeting: "Hi, I'm",
  roles: [
    "Software Engineer Intern",
    "Backend Developer",
    "AI Engineer Intern",
    "React Developer",
    "Data Science Enthusiast",
  ],
  description:
    "IT undergraduate at the Institute of Technology, University of Moratuwa. I build software end to end — RESTful APIs in Java and Spring Boot, React interfaces that consume them, and machine learning models in Python — and I care about making it reliable, tested and well documented.",
  location: "Colombo, Sri Lanka",
  email: "chanakapekanayake@gmail.com",
  resume: "/resume/Chanaka_Ekanayake_CV.pdf",
  photo: "/images/chanaka.webp",
  // Web3Forms access key for the contact form. Safe to be public: it can only
  // deliver submissions to the inbox it was registered with.
  web3formsKey: "54e0e221-be95-4b7f-ad46-1e217fc7a6f0",
  githubUser: "Chanaka02",
  socials: {
    github: "https://github.com/Chanaka02",
    linkedin: "https://www.linkedin.com/in/chanaka-ekanayake",
    x: "https://x.com/Chanaka_01",
    email: "mailto:chanakapekanayake@gmail.com",
  },
};

// Stats bar under the hero. "projects" is replaced at runtime with your live
// count of non-fork public GitHub repos; `value` is the fallback if GitHub
// can't be reached. "technologies" and "certifications" are computed below.
export const stats = [
  { key: "projects", value: 10, suffix: "+", label: "Projects built", note: "Public repos on GitHub" },
  { key: "experience", value: 1, suffix: "+", label: "Year of experience", note: "Building software since 2025" },
  { key: "technologies", value: 0, suffix: "+", label: "Technologies", note: "Languages, frameworks & tools" },
  { key: "certifications", value: 0, suffix: "", label: "Certifications", note: "MongoDB · Docker" },
];

export const about = {
  paragraphs: [
    "I'm a National Diploma in IT student at ITUM who enjoys working across the whole stack. Most of my work is on the backend — layered Spring Boot services with Spring Data JPA, DTOs, validation and global exception handling — paired with React frontends that handle loading, validation and error states properly.",
    "I've also built machine learning experiments in Python: a Random Forest heart disease classifier, K-Means and Ward hierarchical clustering for customer segmentation. Right now I'm helping integrate an AI-based surplus prediction module into a food redistribution platform.",
    "Outside of code I follow Web3 and DeFi, analysing on-chain markets with GeckoTerminal, DexScreener and DEXTools.",
  ],
  facts: [
    { label: "Based in", value: "Colombo, Sri Lanka" },
    { label: "Studying", value: "NDT in IT · ITUM" },
    { label: "Focus", value: "Backend · Full stack · AI" },
    { label: "Status", value: "Open to internships" },
  ],
};

export const skills = [
  { group: "Languages", items: ["Java 17", "Python", "JavaScript (ES6+)", "SQL", "HTML5", "CSS3"] },
  {
    group: "Backend & APIs",
    items: ["Spring Boot 3", "Spring Data JPA", "Hibernate", "REST APIs", "Bean Validation", "Lombok", "Node.js / Express"],
  },
  { group: "Frontend", items: ["React", "Hooks & state", "Responsive layouts", "Form validation"] },
  {
    group: "AI / ML & Data",
    items: ["scikit-learn", "Random Forest", "K-Means", "Hierarchical clustering", "pandas", "NumPy", "Matplotlib", "Seaborn"],
  },
  { group: "Databases", items: ["MySQL", "MongoDB", "H2", "Schema design", "JPA relationships"] },
  {
    group: "Tools & DevOps",
    items: ["Docker", "Docker Compose", "Git & GitHub", "GitHub Actions", "Maven", "Postman", "Jupyter", "Colab"],
  },
];

export const projects = [
  {
    title: "AI-Powered Smart Surplus Food Redistribution System",
    type: "Team project · In progress",
    description:
      "A platform connecting supermarkets, NGOs and beneficiaries to redistribute surplus food before it goes to waste.",
    highlights: [
      "REST APIs for food listings, reservations, ticket generation and notifications",
      "Relational database design for listings, reservations, tickets and users",
      "React interfaces with proper loading, validation and error states",
      "Food-expiry monitoring, analytics endpoints and an AI surplus prediction module",
    ],
    tech: ["Spring Boot", "MySQL", "React", "Docker", "Postman"],
    github: null,
    featured: true,
  },
  {
    title: "Watchmark – TV Series Tracker",
    type: "Personal project",
    description:
      "Discover shows, build a personal library and track every episode you watch.",
    highlights: [
      "Show metadata from the TMDB API behind a configurable metadata provider",
      "Separate backend and frontend services run with Docker Compose",
      "GitHub Actions CI, Dependabot and a milestone-based roadmap",
    ],
    tech: ["TMDB API", "MySQL", "Docker Compose", "GitHub Actions"],
    github: "https://github.com/Chanaka02/Watchmark",
  },
  {
    title: "Blog Management System",
    type: "Personal project",
    description:
      "A RESTful Spring Boot backend for users, blog posts, comments, likes and bookmarks.",
    highlights: [
      "18 endpoints across Users, Posts, Comments and Bookmarks",
      "Layered Controller – Service – Repository architecture with DTOs",
      "@Valid validation, global exception handling (incl. 409 Conflict) and pagination",
      "Step-by-step Postman testing guide in the README",
    ],
    tech: ["Java 17", "Spring Boot 3", "Spring Data JPA", "H2 / MySQL", "Lombok"],
    github: "https://github.com/Chanaka02/blog-management-system",
  },
  {
    title: "Machine Learning Labs",
    type: "Python · Jupyter / Colab",
    description:
      "Supervised and unsupervised learning experiments, from data prep to evaluation.",
    highlights: [
      "Heart disease Random Forest on 289 records — 84.5% test accuracy, F1 ≈ 0.84",
      "Compared forests of 10–200 trees using confusion matrices and reports",
      "Customer segmentation into 5 groups with Ward hierarchical clustering",
      "K-Means with the elbow method; Iris clusters validated against real species",
    ],
    tech: ["Python", "scikit-learn", "pandas", "Seaborn"],
    github: "https://github.com/Chanaka02/Machine-Learning-lab",
  },
];

export const journey = [
  {
    period: "2025 – Present",
    title: "National Diploma in Information Technology",
    place: "Institute of Technology, University of Moratuwa (ITUM)",
    detail: "CGPA 3.26. Coursework and projects across software engineering, databases, web and machine learning.",
  },
  {
    period: "2013 – 2021",
    title: "G.C.E. Advanced Level & Ordinary Level",
    place: "St. Thomas' College, Matale",
    detail: "Secondary education.",
  },
];

export const certificates = [
  {
    title: "From Relational Model (SQL) to MongoDB's Document Model",
    issuer: "MongoDB · Credly",
    url: "https://www.credly.com/badges/858dcbfa-9eb0-4ad6-80f5-4b2c6c50ce0b",
  },
  {
    title: "Getting Started with Docker",
    issuer: "Simplilearn SkillUp",
    url: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIxNzQxIiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvMTA4NzI3MDlfMTEyMTU5NDdfMTc5MTcyMDk2MTQ3Mi5wbmciLCJ1c2VybmFtZSI6IkNoYW5ha2EgRWthbmF5YWtlIn0%3D",
  },
];

// Derived stats: technologies rounded down to the nearest 5 (e.g. 38 -> 35+).
const techCount = skills.reduce((n, s) => n + s.items.length, 0);
stats.find((s) => s.key === "technologies").value = Math.floor(techCount / 5) * 5;
stats.find((s) => s.key === "certifications").value = certificates.length;
