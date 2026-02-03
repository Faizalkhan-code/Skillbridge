// Dummy data for the SkillBridge prototype

const studentProfile = {
  name: "Aisha Rao",
  college: "Phoenix Institute of Technology",
  degree: "B.Tech, Computer Science (Final Year)",
  location: "Bengaluru, India",
  visibility: true,
  skills: [
    "React.js",
    "JavaScript",
    "UI/UX Fundamentals",
    "REST APIs",
    "Git & GitHub",
    "Agile basics",
  ],
};

const certificates = [
  {
    id: "cert-frontend",
    name: "Frontend Developer Nanoprogram",
    partner: "BrightPath Academy",
    issuedOn: "Jan 2026",
  },
  {
    id: "cert-uiux",
    name: "Practical UI/UX for Developers",
    partner: "DesignLaunch Studio",
    issuedOn: "Oct 2025",
  },
  {
    id: "cert-backend",
    name: "APIs & Node.js Foundations",
    partner: "CodeCraft Labs",
    issuedOn: "Aug 2025",
  },
];

const portfolioProjects = [
  {
    id: "proj-skillbridge",
    title: "SkillBridge Student Dashboard",
    description:
      "Designed and built a responsive dashboard interface that visualizes course progress, internship applications, and verified credentials.",
    outcome: "Used to pitch a student‑first employability platform.",
    skills: ["React.js", "Responsive design", "Storytelling"],
  },
  {
    id: "proj-habit",
    title: "Habit Tracker Web App",
    description:
      "Created a simple web app that helps students track daily study habits, streaks, and focus time using local storage.",
    outcome: "Adopted by peers to plan exam preparation.",
    skills: ["JavaScript", "CSS Grid", "Product thinking"],
  },
  {
    id: "proj-ngo",
    title: "NGO Donation Landing Page",
    description:
      "Built a clean landing page for a local NGO to communicate impact and increase donations.",
    outcome: "Helped the NGO run a successful crowdfunding campaign.",
    skills: ["UI/UX", "Content hierarchy", "Accessibility basics"],
  },
];

const courses = [
  {
    id: "course-react",
    name: "Industry‑Ready React Developer",
    partner: "BrightPath Academy",
    mode: "Online",
    duration: "12 weeks",
    level: "Intermediate",
    focus: "Frontend",
  },
  {
    id: "course-uiux",
    name: "Student‑Centric UI/UX Bootcamp",
    partner: "DesignLaunch Studio",
    mode: "Hybrid",
    duration: "6 weeks",
    level: "Beginner",
    focus: "Design",
  },
  {
    id: "course-backend",
    name: "Node.js & API Engineering",
    partner: "CodeCraft Labs",
    mode: "Online",
    duration: "10 weeks",
    level: "Intermediate",
    focus: "Backend",
  },
  {
    id: "course-data",
    name: "Data Analytics for Internships",
    partner: "InsightBridge Academy",
    mode: "Offline",
    duration: "8 weeks",
    level: "Beginner",
    focus: "Data",
  },
  {
    id: "course-softskills",
    name: "Career Communication for Tech Roles",
    partner: "CampusReady Collective",
    mode: "Online",
    duration: "4 weeks",
    level: "All levels",
    focus: "Soft skills",
  },
  {
    id: "course-cloud",
    name: "Cloud Fundamentals with Projects",
    partner: "SkyLabs Academy",
    mode: "Online",
    duration: "6 weeks",
    level: "Beginner",
    focus: "Cloud",
  },
  {
    id: "course-mobile",
    name: "Intro to Mobile App Development",
    partner: "NextGen Coders",
    mode: "Offline",
    duration: "8 weeks",
    level: "Beginner",
    focus: "Mobile",
  },
  {
    id: "course-product",
    name: "Product Thinking for Student Projects",
    partner: "Launchpad Studio",
    mode: "Online",
    duration: "5 weeks",
    level: "All levels",
    focus: "Product",
  },
];

const internships = [
  {
    id: "int-frontend",
    company: "NovaStack Labs",
    role: "Frontend Engineering Intern",
    duration: "3 months",
    location: "Remote‑first",
    skills: ["React.js", "JavaScript", "Git"],
  },
  {
    id: "int-product",
    company: "CampusLaunch",
    role: "Product & UX Intern",
    duration: "10 weeks",
    location: "Hybrid – Bengaluru",
    skills: ["UI/UX fundamentals", "User research", "Figma"],
  },
  {
    id: "int-data",
    company: "InsightWave Analytics",
    role: "Data Analytics Intern",
    duration: "3 months",
    location: "Remote",
    skills: ["Spreadsheets", "SQL basics", "Data storytelling"],
  },
  {
    id: "int-backend",
    company: "CloudBridge Systems",
    role: "Backend Engineering Intern",
    duration: "4 months",
    location: "Hybrid – Pune",
    skills: ["Node.js", "APIs", "Databases"],
  },
  {
    id: "int-community",
    company: "StudentSkill Hub",
    role: "Community & Support Intern",
    duration: "2 months",
    location: "Remote",
    skills: ["Communication", "Empathy", "Documentation"],
  },
  {
    id: "int-mobile",
    company: "PocketApps Studio",
    role: "Mobile Developer Intern",
    duration: "3 months",
    location: "On‑site – Chennai",
    skills: ["Mobile basics", "Git", "Team collaboration"],
  },
];

// Dashboard: which courses and internships Aisha is connected to
// This array is synced with localStorage on page load

const enrolledCourseIds = ["course-react", "course-uiux", "course-softskills"];

const internshipApplications = [
  {
    internshipId: "int-frontend",
    status: "In review",
    appliedOn: "18 Jan 2026",
  },
  {
    internshipId: "int-product",
    status: "Interview scheduled",
    appliedOn: "10 Jan 2026",
  },
  {
    internshipId: "int-data",
    status: "Draft application",
    appliedOn: "—",
  },
];

