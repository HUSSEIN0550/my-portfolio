export const siteConfig = {
  name: "Hussein",
  title: "Computer Engineer | Generative AI & Backend Developer",
  description: "Portfolio website of Ryan Fitzgerald",
  accentColor: "#1d4ed8",
  social: {
    email: "hoseindoghish@gmail.com",
    linkedin: "https://www.linkedin.com/in/hussein-dughaish-925276306",
    twitter: "https://x.com",
    github: "https://github.com/HUSSEIN0550",
  },
  aboutMe:
    "I am a Computer Engineer and AI Application Developer passionate about building intelligent, full-stack web solutions. A graduate of Kütahya Dumlupınar University, I specialize in integrating Large Language Models (LLMs) into responsive web applications using Python, FastAPI, and modern frontend technologies. From automated customer support systems to AI-powered productivity tools, I enjoy transforming raw AI models into practical, high-performance products. I am constantly exploring new advancements in Generative AI and NLP to build software that is both smart and intuitive. I also build computer vision applications with Python and OpenCV. My latest project, Smart Traffic Intelligence, combines vehicle tracking with an interactive dashboard to help users explore traffic patterns and congestion.",
  skills: ["Generative AI & LLMs", "CSS", "FastAPI", "Python", "HTML", "Computer Hardware"],
  projects: [
    {
      name: "Smart Traffic Intelligence",
      description:
        "A Streamlit dashboard that counts vehicles as they cross a virtual line in recorded traffic footage. OpenCV reads the video, YOLO11s detects vehicles, and BoT-SORT tracks them across frames.",
      link: "https://github.com/HUSSEIN0550/smart-traffic-intelligence",
      skills: ["Python", "OpenCV", "YOLO11s", "BoT-SORT", "Streamlit"],
    },
    {
      name: "Smart CRM AI — Automated Support System",
      description:
        "Full-stack AI-powered customer support ticket management system. Automatically performs sentiment analysis, categorizes incoming tickets, and generates context-aware draft replies using Llama 3.1 via Groq API.",
      link: "https://github.com/HUSSEIN0550/smart-crm-ai",
      skills: ["Python", "FastAPI", "SQLAlchemy", "Groq API"],
    },
    {
      name: "IdeaSpark AI — Content & Ideation Platform",
      description:
        "Interactive web application designed to accelerate brainstorming and content creation. Integrates high-speed LLM inference to generate structured ideas and creative outputs through a clean, responsive interface.",
      link: "https://lnkd.in/p/dsMNHrsB",
      skills: ["Python", "JavaScript", "FastAPI", "Llama 3",],
    },
  ],
  experience: [
    {
      company: "Personal & University Projects",
      title: "Software & Game Developer",
      dateRange: "May 2022 - Present",
      bullets: [
        "Built a computer vision pipeline with OpenCV, YOLO11s, and BoT-SORT to detect and track vehicles in recorded traffic footage. Developed a Streamlit dashboard to visualize vehicle counts, congestion alerts, and traffic patterns on a map.",
        "Designed and developed full-stack web applications and AI-powered platforms using Python, FastAPI, JavaScript, and modern CSS frameworks.",
        "Developed interactive 3D games using the Unity engine and C#, focusing on game mechanics, physics, and user experience.",
        "Built cross-platform desktop interfaces and software applications using C# with clean, responsive UI designs.",
      ],
    },
    {
      company: "NATCO Information Technology",
      title: "IT Support Intern",
      dateRange: "Aug 2024 - Oct 2024",
      bullets: [
        "Performed hardware diagnostics, troubleshooting, and routine maintenance for desktop and laptop systems.",
        "Installed, configured, and updated operating systems and essential enterprise software applications.",
        "Assisted the technical team in preparing workstations and ensuring optimal system performance for end-users.",
      ],
    },
  ],
  education: [
    {
      school: "Kütahya Dumlupınar University",
      degree: "Bachelor of Science in Computer Engineering",
      dateRange: "2022 - 2026",
      achievements: [
        "Focused on Software Engineering, Artificial Intelligence, Computer Networks, and Web Technologies",
        "Developed an AI-powered Smart CRM & Support Automation system for the senior graduation project",
      ],
    },
    {
      school: "Al-Rasheed Modern Schools — Sana'a",
      degree: "High School Diploma",
      dateRange: "Graduated 2020",
      achievements: [
        "Completed secondary education with a strong foundation in Mathematics and Physics",
      ],
    },
  ],
};
