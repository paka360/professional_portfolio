import type { Content } from '../lib/types';

/* =====================================================================
   YOUR PORTFOLIO CONTENT. For normal updates, this is the only file you edit.
   =====================================================================
   1. Change only the text between the "quotes".
   2. Keep the quotes, commas, { } and [ ] that sit outside your text.
   3. To put a double quote inside your text, write it as \"
   To remove an item, delete its whole { ... }, block. To add one, copy a block.
   To hide a list or section completely, leave it empty: []
   A code editor such as VS Code underlines mistakes as you type.
   ===================================================================== */

export const portfolio: Content = {

  /* ---------- SECTION A: Who you are ---------- */
  identity: {
    name: "Pakalnah Nii Aflah Sackey",
    shortName: "Pakalnah Sackey",         // Shown in the top bar.
    initials: "PNAS",                      // 1 to 3 letters. They form in the code rain.
    role: "Computer Engineering student",
    location: "Kumasi, Ghana",
    availability: "IT support, technical operations and aspiring cybersecurity professional",
    email: "spakalnahkey@gmail.com",
    resumeFile: "pakalnah_sackey_cv",                       // e.g. "images/resume.pdf". Empty hides the button.
    photo: "prof_pic.png"                             // e.g. "images/me.jpg". Empty shows your initials.
  },

  /* ---------- SECTION B: Home page opening ---------- */
  hero: {
    // Each item is one line of the big headline. Keep lines short.
    headline: ["I fix devices", "and study to secure them"],
    summary: "Computer Engineering student at KNUST with hands-on experience in hardware troubleshooting, mobile phone repair and technical support.",
    primaryButton: "See my work",
    secondaryButton: "Contact me"
  },

  /* ---------- SECTION C: Short introduction (the dossier) ---------- */
  dossier: {
    statement: "Practical problem-solving, from the circuit board to the command line.",
    story: "I have repaired phones, supervised a repair shop and built projects with Python and an ESP32. Alongside my degree, I am interested in software development and cybersecurity and cybersecurity.",
    // These start blacked out. Visitors tap a bar to reveal it.
    facts: [
      { label: "Degree",      value: "BSc Computer Engineering, KNUST" },
      { label: "Graduation",  value: "Expected 2028" },
      { label: "Certificate", value: "Google IT Support Professional" },
      { label: "Programming", value: "Python, C/C++" }
    ]
  },

  /* ---------- SECTION D: What you do (2 to 5 areas) ---------- */
  capabilities: [
    {
      title: "IT and hardware support",
      description: "Diagnosing hardware and software problems, maintaining devices and helping customers choose the right repair.",
      tools: ["Hardware diagnostics", "Mobile phone repairs", "Software troubleshooting", "Device maintenance", "Technical customer support"]
    },
    {
      title: "Linux and operating systems",
      description: "Working with Ubuntu and the command line, with basic system administration and software troubleshooting.",
      tools: ["Ubuntu/Linux", "Linux CLI", "Basic system administration", "Software installation and troubleshooting"]
    },
    {
      title: "Networking and security",
      description: "A foundation in how networks work, how to troubleshoot them and the basics of keeping systems secure.",
      tools: ["Networking fundamentals", "Network troubleshooting", "Network security fundamentals", "Linux security fundamentals", "Basic security concepts and practices"]
    },
    {
      title: "Programming and development",
      description: "Building applications in Python, storing data with SQLite and managing code with Git and GitHub.",
      tools: ["Python", "C/C++", "SQLite", "Git", "GitHub"]
    }
  ],

  /* ---------- SECTION E: Projects ----------
     "id" is used in the web address: lowercase, no spaces, each one different.
     "category" creates the filter buttons.
     "visual" is the diagram used when "image" is empty: "intrusion", "learning", "assistant"
     or "deploy". Each one describes that specific project. Use "" for no diagram.
     The first three appear on the home page.
     Leave "year", "role", "problem", "outcome" or "lessons" as "" to hide that part.
     Only publish work you are allowed to share. Remove client names, real IPs and secrets. */
  projects: [
    {
      id: "esp32-intrusion-detection",
      title: "ESP32 home intrusion detection",
      category: "Embedded security",
      year: "2026",
      summary: "An embedded home security system built around an ESP32, with motion detection and RFID access control.",
      role: "",
      tools: ["ESP32", "Motion sensing", "RFID"],
      image: "",
      imageAlt: "",
      visual: "intrusion",
      problem: "",
      approach: "I worked on the system around an ESP32 microcontroller, integrating motion detection and RFID-based access control. The work involved exploring hardware interfacing, sensor integration and system-level prototyping.",
      outcome: "",
      lessons: "",
      link: "",
      linkLabel: "View the repository"
    },
    {
      id: "loskool",
      title: "LoSkool offline learning platform",
      category: "Software",
      year: "2025",
      summary: "An offline educational platform built with Python and SQLite, designed for students, teachers and parents.",
      role: "Developer",
      tools: ["Python", "SQLite"],
      image: "",
      imageAlt: "",
      visual: "learning",
      problem: "How can educational resources stay accessible where internet connectivity is limited?",
      approach: "I developed the application in Python, using SQLite to manage data, and designed features for students, teachers and parents. I worked on quiz management, learning materials, student progress tracking and performance monitoring.",
      outcome: "",
      lessons: "",
      link: "",
      linkLabel: "View the repository"
    },
    {
      id: "lauri",
      title: "Lauri desktop AI assistant",
      category: "Software",
      year: "2026",
      summary: "A desktop AI assistant with voice recognition, conversation and controlled command execution.",
      role: "Developer",
      tools: ["Python", "PySide6", "Vosk", "Gemini API"],
      image: "",
      imageAlt: "",
      visual: "assistant",
      problem: "",
      approach: "I built the desktop application with Python and PySide6, using Vosk for speech recognition and Google's Gemini API for conversational AI. I implemented controlled command execution to support desktop interaction.",
      outcome: "",
      lessons: "",
      link: "",
      linkLabel: "View the repository"
    },
    {
      id: "portfolio-website",
      title: "Personal portfolio website",
      category: "Web",
      year: "2025",
      summary: "A personal portfolio built with React, Vite and Tailwind CSS, and deployed on Vercel.",
      role: "Developer",
      tools: ["React", "Vite", "Tailwind CSS", "Git", "GitHub", "Vercel"],
      image: "",
      imageAlt: "",
      visual: "deploy",
      problem: "",
      approach: "I developed the site with React, Vite and Tailwind CSS, used Git and GitHub for source control and project management, and deployed it with Vercel.",
      outcome: "",
      lessons: "",
      link: "",
      linkLabel: "View the project"
    }
  ],

  /* ---------- SECTION F: Your story, experience, education and activities (newest first) ---------- */
  about: {
    heading: "From repair bench to computer engineering",
    paragraphs: [
      "I am studying Computer Engineering at Kwame Nkrumah University of Science and Technology (KNUST). My practical background covers hardware troubleshooting, mobile device repair, technical support and business operations.",
      "At an independent phone repair business, I took on daily shop operations after four months. I balanced repairs with sales, basic accounting and customer service. I am also interested in software development and cybersecurity, and I have built Python applications and worked with embedded systems."
    ],
    ethics: ""                            // Optional statement in your own words. Empty hides the section.
  },
  experience: [
    { period: "2022 – 2024", title: "Mobile Phone Repair Technician and Shop Supervisor", place: "Independent mobile phone repair business (part-time and school vacations)",
      details: "Diagnosed and repaired phone hardware and software, including component-level repairs. Took responsibility for daily operations after four months, including opening and closing, sales, payments, basic accounting and customer support." }
  ],
  education: [
    { period: "2025 – 2028 (expected)", title: "BSc Computer Engineering", place: "Kwame Nkrumah University of Science and Technology (KNUST)",
      details: "Coursework: Object-Oriented Programming, Data Structures and Algorithms, Digital System Design, Circuit Theory, Electrical Instrumentation, and Computer Engineering Fundamentals." }
  ],
  activities: [
    { period: "2026", title: "Volunteer and Participant", place: "NASA Space Apps Challenge, Kumasi",
      details: "Joined collaborative problem-solving and research. Supported VR headset activities and participant registration, and helped with venue preparation, event coordination and logistics." },
    { period: "",     title: "Committee Member", place: "KNUST Robotics Club",
      details: "Participate in club activities and contribute to organisational and technical initiatives." }
  ],
  strengths: ["Technical problem-solving", "Customer service", "Communication", "Teamwork and collaboration", "Adaptability", "Time management", "Operational responsibility"],

  /* ---------- SECTION G: Certifications (list only ones you really hold or are studying) ---------- */
  certifications: [
    { name: "Google IT Support Professional Certificate", issuer: "Google", status: "", verifyUrl: "" },
    { name: "Cybersecurity Fundamentals", issuer: "IBM SkillsBuild", status: "", verifyUrl: "" },
    { name: "Professional Foundations", issuer: "ALX", status: "", verifyUrl: "" },
    { name: "Certificate of Participation", issuer: "NASA Space Apps Challenge, Kumasi", status: "2026", verifyUrl: "" }
  ],

  /* ---------- SECTION H: Write-ups, CTF notes and blog posts ([] hides the page) ----------
     To add one, paste this inside the [ ] and edit it. "url" is optional.
     { title: "My first lab note", type: "Lab note", date: "January 2027", summary: "What the reader will learn.", url: "" }, */
  writeups: [],

  /* ---------- SECTION I: Contact details ---------- */
  contact: {
    heading: "Open a secure channel",
    intro: "Get in touch about IT support, technical operations, cybersecurity or any of the projects shown here.",
    // Optional. Paste a form service address (see README, "Contact form").
    // Empty means the form opens the visitor's own email app instead.
    formEndpoint: "",
    pgpFingerprint: "",                   // Optional. Empty hides it. Never paste a PRIVATE key.
    socials: [
      { label: "GitHub",   url: "https://github.com/paka360" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/pakalnah-sackey-2790b2354" }
    ],
    // To add questions: { question: "...", answer: "..." },   Empty hides the section.
    faq: []
  },

  /* ---------- SECTION J: Settings ---------- */
  settings: {
    bootSequence: true                    // Short loading animation on the first visit
  }
};
