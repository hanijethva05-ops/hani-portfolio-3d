const base = import.meta.env.BASE_URL;

export const profile = {
  name: "Hani Jethva",
  firstName: "Hani",
  role: "Aspiring Data Analyst",
  location: "Anand, Gujarat, India",
  intro: "Turning raw data into meaningful business insights.",

  // Words shown in the hero (taken from your skills)
  heroSkills: ["SQL", "MySQL", "Excel", "Core Python", "Data Analytics"],
  learning: "Power BI",

  // Your About paragraphs, in your own words
  about: [
    "Hi, I'm Hani Jethva — an aspiring Data Analyst passionate about turning raw data into meaningful business insights.",
    "I enjoy working with SQL, Excel, MySQL and Python to explore data, identify trends and solve business problems. Through hands-on projects, I have developed practical experience in data analysis, dashboard creation and data-driven reporting.",
    "I'm currently learning Power BI and continuously improving my analytical and technical skills. My goal is to grow as a Data Analyst and contribute to meaningful, data-driven decisions.",
  ],

  contact: {
    email: "hanijethva05@gmail.com",
    linkedin: "https://www.linkedin.com/in/hani-jethva-386b1b430/",
    github: "https://github.com/hanijethva05-ops",
  },

  // The resume button looks for this file in the public/resume folder
  resume: {
    url: `${base}resume/Hani_Jethva_Resume.pdf`,
    fileName: "Hani_Jethva_Resume.pdf",
  },
};

// Navigation menu: "id" must match each section's id later
export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "internships", label: "Internships" },
  { id: "workshop", label: "Workshop" },
  { id: "contact", label: "Contact" },
];