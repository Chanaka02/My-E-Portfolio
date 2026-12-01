// All portfolio content lives here. Edit this file to update the site.

const cgpa = 3.26;

export const profile = {
  name: "Chanaka Ekanayake",
  greeting: "Hi, I'm",
  roles: [
    "Software Engineer",
    "Full-Stack Developer",
    "Backend Developer",
  ],
  description:
    "I'm an IT undergraduate at the Institute of Technology, University of Moratuwa. I build full-stack applications with Java, Spring Boot, React, MySQL and MongoDB, and have hands-on experience with cloud deployment and third-party integrations.",
  availability: "Open to software engineering internships",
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
  { key: "cgpa", value: cgpa, decimals: 2, label: "CGPA", note: "National Diploma in IT" },
  { key: "technologies", value: 0, suffix: "+", label: "Technologies", note: "Languages, frameworks & tools" },
  { key: "certifications", value: 0, suffix: "", label: "Certifications", note: "MongoDB · Docker" },
];

export const about = {
  paragraphs: [
    "I'm studying for the National Diploma in Information Technology at ITUM. I design layered REST APIs with Spring Boot, use DTOs to define API requests and responses, and build React interfaces with form validation and error handling.",
    "On a team food redistribution project, I integrated Brevo for email verification and deployed the application on Render with MongoDB Atlas. I'm familiar with spec-driven development and have run Python experiments in classification and customer segmentation.",
  ],
  facts: [
    { label: "Based in", value: "Colombo, Sri Lanka" },
    { label: "Studying", value: "NDT in IT · ITUM" },
    { label: "Focus", value: "Full-stack development · REST APIs" },
    { label: "Status", value: profile.availability },
  ],
};

export const skills = [
  { group: "Languages", items: ["Java 17", "Python", "JavaScript (ES6+)", "SQL", "HTML5", "CSS3"] },
  {
    group: "Backend & APIs",
    items: ["Spring Boot 3", "Spring Data JPA", "Hibernate", "RESTful API design", "DTOs", "Bean Validation", "Lombok", "Node.js / Express"],
  },
  { group: "Frontend", items: ["React", "Hooks & state", "Responsive layouts", "Form validation"] },
  {
    group: "AI / ML & Data",
    items: ["scikit-learn", "Random Forest", "K-Means", "Hierarchical clustering", "pandas", "NumPy", "Matplotlib", "Seaborn"],
  },
  { group: "Databases", items: ["MySQL", "MongoDB", "MongoDB Atlas", "H2", "Relational database design", "JPA relationships"] },
  {
    group: "Testing & DevOps",
    items: ["Postman (API, functional and negative testing)", "Docker", "Docker Compose", "Git & GitHub", "GitHub Actions", "Maven", "npm", "Render"],
  },
];

export const projects = [
  {
    title: "AI-Powered Smart Surplus Food Redistribution System",
    type: "Team project",
    description:
      "A platform connecting supermarkets, NGOs and beneficiaries to redistribute surplus food before it goes to waste.",
    highlights: [
      "Collaborated on system architecture and document data modelling for three stakeholder groups across five modules",
      "Built REST APIs and React interfaces for food listings, reservations, ticketing and notifications, with validation and error handling",
      "Built CSV-based bulk food uploads and threshold-based food categorization",
      "Integrated Brevo for code-based email verification during registration",
      "Deployed the full-stack application on Render and configured MongoDB Atlas",
    ],
    tech: ["Spring Boot", "MongoDB Atlas", "React", "Docker", "Postman", "Render", "Brevo"],
    github: "https://github.com/Chanaka02/Zero-waste-Smart-Food-Redistribution-System",
    featured: true,
  },
  {
    title: "Blog Management System",
    type: "Personal project",
    description:
      "A RESTful Spring Boot backend for users, blog posts, comments, likes and bookmarks.",
    highlights: [
      "18 REST endpoints across four resources: users, posts, comments and bookmarks",
      "Layered Controller – Service – Repository architecture with DTOs",
      "@Valid validation, global exception handling (incl. 409 Conflict) and pagination",
      "Tested CRUD operations and documented the Postman workflows",
    ],
    tech: ["Java 17", "Spring Boot 3", "Spring Data JPA", "H2 / MySQL", "Postman"],
    github: "https://github.com/Chanaka02/blog-management-system",
  },
  {
    title: "Machine Learning Labs",
    type: "Python · Jupyter / Colab",
    description:
      "Supervised and unsupervised learning experiments, from data prep to evaluation.",
    highlights: [
      "Trained a Random Forest on 289 patient records with an 80/20 split, achieving 84.5% test accuracy and an F1 score of approximately 0.84",
      "Compared forests of 10–200 trees using confusion matrices and reports",
      "Customer segmentation into 5 groups with Ward hierarchical clustering",
      "Applied K-Means with feature scaling and the elbow method",
    ],
    tech: ["Python", "scikit-learn", "pandas", "Seaborn"],
    github: "https://github.com/Chanaka02/Machine-Learning-lab",
  },
  {
    title: "Watchmark – TV Series Tracker",
    type: "Personal project",
    description:
      "Discover shows, build a personal library and track every episode you watch.",
    highlights: [
      "Tracked episodes and integrated show metadata from the TMDB API",
      "Configured separate backend and frontend services with Docker Compose",
      "Set up GitHub Actions CI and Dependabot",
    ],
    tech: ["TMDB API", "MySQL", "Docker Compose", "GitHub Actions"],
    github: "https://github.com/Chanaka02/Watchmark",
  },
];

export const journey = [
  {
    period: "2025 – Present",
    title: "National Diploma in Information Technology",
    place: "Institute of Technology, University of Moratuwa (ITUM)",
    detail: `CGPA ${cgpa}. Coursework and projects across software engineering, databases, web and machine learning.`,
  },
  {
    title: "G.C.E. Advanced Level",
    place: "St. Thomas’ College, Matale",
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
