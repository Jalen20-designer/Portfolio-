import { Server, Database, Smartphone, Code2 } from "lucide-react";

export const profile = {
  name: "Jean Lanierod Carlos",
  shortName: "JC",
  handle: "I build and design fullstack web",
  role: "UI/UX - WEB DESIGNER",
  intro: "Passionate about building and designing useful and meaningful digital solutions.",
  tagline: "I design and build fullstack web and mobile apps.",
  photo: "/images/profile.png",
  avatar: "/images/avatar.svg",
  email: "jeanlanierodvisaya20@gmail.com",
  github: "https://github.com/Jalen20-designer",
  linkedin: "https://www.linkedin.com/in/carlos-jean-lanierod-1074b8454/",
  resume: "/resume.pdf", // put your PDF in /public/resume.pdf
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups = [
  { title: "Frontend", skills: ["JavaScript", "TypeScript", "React", "Vite", "Svelte"] },
  { title: "Backend", skills: ["Node.js", "Express.js", "PHP", "Python", "REST APIs"] },
  { title: "Database", skills: ["MySQL", "PostgreSQL", "Supabase"] },
  { title: "Tools", skills: ["Git", "GitHub", "VS Code", "Figma", "Trello", "Jira"] },
];

// image: put files in /public/images and use "/images/your-file.png". Empty = gradient placeholder.
export const projects = [
  { title: "Desktop CodePal Application",
    description: "Created a desktop extension pet for users to have a cute pet companion.",
    tags: ["PHP", "MySQL", "JavaScript"], image: "", live: "#", github: "https://github.com/Jalen20-designer/CodePal-" },
  { title: "Mylestone Application",
    description: "Mobile app for tracking and managing personal milestones and goals.",
    tags: ["Mobile", "REST API", "Supabase"], image: "", live: "#", github: "https://github.com/Jalen20-designer/MyleStone-App" },
  { title: "Educational Mobile Application",
    description: "Learning app with lessons, short quizzes, and progress tracking built for students.",
    tags: ["Mobile", "Node.js", "PostgreSQL"], image: "", live: "#", github: "#" },
  { title: "Inventory Management System",
    description: "Tracks stock levels, suppliers, and item movement with searchable records and low-stock alerts.",
    tags: ["React", "Express.js", "MySQL"], image: "", live: "#", github: "https://github.com/Jalen20-designer/warehouse-logistics-project" },
];

export const services = [
  { title: "Fullstack Development", icon: Server, text: "Building end-to-end applications from responsive interfaces to secure REST APIs and server logic." },
  { title: "Web Development", icon: Code2, text: "Building responsive, accessible interfaces with React and modern CSS." },
  { title: "Mobile Application Development", icon: Smartphone, text: "Creating mobile apps that solve everyday problems with a simple user experience." },
  { title: "Database Design", icon: Database, text: "Modeling clean relational schemas in MySQL and PostgreSQL for reliable data." },
];

// Replace with your real school, years, and experiences.
export const timeline = [
  { period: "2023 - Present", title: "BS in Computer Science", place: "Gordon College", text: "Coursework in data structures, algorithms, databases, software engineering, and web development." },
];
