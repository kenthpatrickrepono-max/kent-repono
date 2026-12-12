import React, { useState, useEffect, useRef } from "react";


    

    /* Inline Crisp SVG Icons */
    const Icon = ({ name, className = "w-4 h-4" }) => {
      switch (name) {
        case "compass":
          return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
              <circle cx="12" cy="12" r="10" />
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
            </svg>
          );
        case "menu":
          return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          );
        case "x":
          return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          );
        case "arrowDown":
          return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          );
        case "arrowUpRight":
          return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          );
        case "chevronLeft":
          return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
              <path d="m15 18-6-6 6-6" />
            </svg>
          );
        case "chevronRight":
          return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
              <path d="m9 18 6-6-6-6" />
            </svg>
          );
        case "upload":
          return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" x2="12" y1="3" y2="15" />
            </svg>
          );
        case "shieldCheck":
          return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
              <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          );
        case "crosshair":
          return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
              <circle cx="12" cy="12" r="10" />
              <line x1="22" x2="18" y1="12" y2="12" />
              <line x1="6" x2="2" y1="12" y2="12" />
              <line x1="12" x2="12" y1="6" y2="2" />
              <line x1="12" x2="12" y1="22" y2="18" />
            </svg>
          );
        case "sun":
          return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m6.34 17.66-1.41 1.41" />
              <path d="m19.07 4.93-1.41 1.41" />
            </svg>
          );
        case "moon":
          return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          );
        case "fileText":
          return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
              <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
              <path d="M14 2v4a2 2 0 0 0 2 2h4" />
              <path d="M10 9H8" />
              <path d="M16 13H8" />
              <path d="M16 17H8" />
            </svg>
          );
        case "download":
          return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" x2="12" y1="15" y2="3" />
            </svg>
          );
        case "printer":
          return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
              <rect x="6" y="14" width="12" height="8" rx="1" />
            </svg>
          );
        case "camera":
          return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
              <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
              <circle cx="12" cy="13" r="3" />
            </svg>
          );
        case "archive":
          return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
              <rect width="20" height="5" x="2" y="3" rx="1" />
              <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
              <path d="M10 12h4" />
            </svg>
          );
        default:
          return null;
      }
    };

    const CALIBRATION_STEPS = [
      { code: "STUDIO_INIT", text: "Initializing Crimson Reach Agency Engine v1.0 [Davao City · 7.0731° N]..." },
      { code: "GRID_SYNC", text: "Calibrating editorial obsidian layout & crimson light fields..." },
      { code: "CREATIVE_ID", text: "Verifying lead developer: Kenth Repono [BSIT · Year 3]..." },
      { code: "CASE_STUDIES", text: "Mounting 08 shipped builds, Curriculum Vitae & skill matrix..." },
      { code: "IMMERSION", text: "Loading Davao Day Tour field dossier: Jairosoft, Inc. & PLDT VITRO..." },
      { code: "READY", text: "Crimson Reach studio live. Welcome." },
    ];

    const SKILLS_LIST = [
      {
        num: "01",
        category: "Front end",
        tools: "React, Next.js, TypeScript, Tailwind",
        description: "Responsive interfaces that load fast and work on a phone.",
      },
      {
        num: "02",
        category: "Back end",
        tools: "Node.js, Express, MongoDB, PostgreSQL",
        description: "REST APIs and the databases behind them.",
      },
      {
        num: "03",
        category: "Mobile",
        tools: "React Native (Expo), Java for Android",
        description: "So far a retail POS app and an Android savings tracker.",
      },
      {
        num: "04",
        category: "UI / UX",
        tools: "Figma, prototyping",
        description: "Wireframes and clickable prototypes before any code gets written.",
      },
      {
        num: "05",
        category: "AI & automation",
        tools: "ChatGPT, Claude, LangChain, n8n, Make, Zapier",
        description: "Prompting, small AI features, and workflows that take over repetitive tasks.",
      },
    ];

    const TOOLBOX = {
      development: ["VS Code", "Git", "GitHub", "MongoDB", "PostgreSQL"],
      aiAutomation: ["ChatGPT", "Claude", "LangChain", "n8n", "Make", "Zapier"],
    };

    const JOURNEY_ITEMS = [
      {
        period: "Nov 2026",
        title: "Industry immersion – Davao Day Tour",
        org: "Jairosoft, Inc. & PLDT VITRO",
        description:
          "Visited a software company and a hyperscale data center with our BSIT class to see Agile development, software architecture, and data center operations up close.",
      },
      {
        period: "Now",
        title: "BS Information Technology",
        org: "Holy Cross of Davao College · 3rd year",
        description:
          "Third year of the BSIT program: web development, programming, databases, and networking.",
      },
    ];

    const CERTIFICATES_LIST = [
      {
        id: "01",
        type: "Certificate",
        date: "May 2026",
        title: "Networking Basics",
        issuer: "Cisco Networking Academy",
        description: "How networks are built, IP addressing, and how devices communicate.",
        style: "cisco",
      },
      {
        id: "02",
        type: "Certificate",
        date: "Dec 2026",
        title: "Introduction to Data Science",
        issuer: "Cisco Networking Academy",
        description: "What data science is, how data is collected and analyzed, and where it gets used.",
        style: "cisco",
      },
      {
        id: "03",
        type: "Course badge",
        date: "Dec 2026",
        title: "AI Fluency: Framework and foundations",
        issuer: "Claude Academy",
        description: "Working with AI effectively, efficiently, and responsibly.",
        style: "claude",
      },
      {
        id: "04",
        type: "Certificate",
        date: "Nov 25, 2026",
        title: "Davao Day Tour Immersion",
        issuer: "Jairosoft, Inc. & PLDT VITRO, Inc.",
        description: "Full-day industry immersion on Agile enterprise engineering and Tier-III data center operations.",
        style: "tour",
      },
      {
        id: "05",
        type: "Certificate",
        date: "Oct 2026",
        title: "Frontend Web Architecture",
        issuer: "Holy Cross of Davao College · BSIT",
        description: "Component architecture, responsive UI systems, and modern React & Next.js development.",
        style: "cisco",
      },
    ];

    const FIELD_TRIP_STOPS = [
      {
        num: "01",
        time: "7:30 AM",
        label: "Assembly & Send-off",
        venue: "HCDC Campus",
        title: "Assembly & Send-off",
        bullets: ["Meet the tour guides", "Bus assignments", "Depart 8:00 AM"],
        description:
          "We assembled at the HCDC campus, met our tour guides, and boarded the bus — 47 BSIT students and one faculty adviser heading out for a full day of company visits.",
        visual: "hcdc",
      },
      {
        num: "02",
        time: "9:00 AM",
        label: "Jairosoft, Inc.",
        venue: "Davao City",
        title: "Jairosoft, Inc.",
        bullets: [
          "Agile · Scrum · SAFe",
          "ASP.NET Core · C# · Azure",
          "TDD & QA",
        ],
        description:
          "Our first company visit was Jairosoft, a software firm built around Agile teams of Sitecore-certified architects, project managers, full-stack developers, and test engineers. We saw how they run projects with Scrum and SAFe, design systems using SOLID principles, Domain-Driven Design, and N-tier architecture, and build on ASP.NET Core, C#, and Azure — with QA covering test-driven development, unit testing, and Selenium.",
        visual: "jairosoft",
      },
      {
        num: "03",
        time: "12:00 PM",
        label: "Lunch Break",
        venue: "Buffet 101, SM Lanang",
        title: "Lunch Break",
        bullets: ["International buffet", "Recap with classmates"],
        description:
          "A well-earned eat-all-you-can buffet at Buffet 101 in SM Lanang — and a chance to compare notes on the morning's visit before heading to the data center.",
        visual: "lunch",
      },
      {
        num: "04",
        time: "2:00 PM",
        label: "PLDT VITRO, Inc.",
        venue: "PLDT InnoLab & VITRO Data Center",
        title: "PLDT VITRO, Inc.",
        bullets: [
          "PLDT InnoLab presentation",
          "Data center tour",
          "Hyperscale infrastructure",
        ],
        description:
          "We started with a presentation at PLDT InnoLab, then toured the VITRO data center in small batches of ten. VITRO, a subsidiary of ePLDT under the PLDT Group, is the country's leading hyperscale data center provider — delivering secure, reliable, and compliant infrastructure for enterprises, hyperscalers, and telcos.",
        visual: "vitro",
      },
    ];

    const TAKEAWAYS = [
      {
        num: "01",
        title: "Theory has a home",
        description:
          "Design patterns, SOLID, and Agile stopped being exam topics once we saw a real team using them every day.",
      },
      {
        num: "02",
        title: "Quality is a team",
        description:
          "Jairosoft treats testing as its own discipline — TDD, unit tests, and automation are built in, not bolted on.",
      },
      {
        num: "03",
        title: "The cloud is physical",
        description:
          "Walking through VITRO showed that every app we build depends on power, cooling, and security in a real building.",
      },
      {
        num: "04",
        title: "A clearer direction",
        description:
          "Seeing both software and infrastructure up close helped me picture where I want to fit in the industry.",
      },
    ];

    const SERVICES_LIST = [
      {
        num: "01",
        title: "Websites & web apps",
        description: "Landing pages to full-stack apps, built with React or Next.js.",
      },
      {
        num: "02",
        title: "Mobile apps",
        description: "Cross-platform apps with React Native and Expo.",
      },
      {
        num: "03",
        title: "UI design",
        description: "Wireframes and prototypes in Figma, ready to hand to a developer.",
      },
      {
        num: "04",
        title: "Adding AI to a workflow",
        description:
          "Working out where tools like ChatGPT or Claude actually save time, then wiring them in.",
      },
    ];

    const RESUME_DATA = {
      fullName: "Kenth Repono",
      role: "BSIT Student · Full-Stack Web & Mobile Developer",
      location: "Talomo, Davao City, Philippines",
      email: "kenth.repono@hcdc.edu.ph",
      altEmail: "kenth.repono@gmail.com",
      github: "github.com/kenthpatrickrepono-max",
      summary:
        "Third-year BS Information Technology student at Holy Cross of Davao College focused on building fast, practical web and mobile applications with React, Next.js, TypeScript, Node.js, and React Native, alongside AI-assisted workflow automation.",
      education: [
        {
          period: "2024 – Present",
          degree: "Bachelor of Science in Information Technology (3rd Year)",
          institution: "Holy Cross of Davao College · Davao City",
          details:
            "Relevant coursework: Web Systems & Technologies, Mobile Application Development, Database Management Systems, Data Communications & Networking, Human-Computer Interaction.",
        },
      ],
      experience: [
        {
          period: "Nov 25, 2026",
          role: "Industry Immersion Participant — Davao Day Tour",
          company: "Jairosoft, Inc. & PLDT VITRO, Inc.",
          bullets: [
            "Observed Agile Scrum & SAFe engineering workflows, SOLID/DDD architecture, and automated QA pipelines (TDD & Selenium) at Jairosoft, Inc.",
            "Toured PLDT InnoLab and the VITRO hyperscale data center to inspect Tier-III power, cooling, and physical security infrastructure.",
          ],
        },
        {
          period: "2025 – 2026",
          role: "Independent Student Developer & UI Prototyper",
          company: "Academic & Personal Builds · Davao City",
          bullets: [
            "Designed and shipped 8+ end-to-end web and mobile applications including RetailPOS, Pocket Savings Goal, and TaskForge.",
            "Built automated task-routing workflows using n8n, Make, and LLM APIs to reduce repetitive manual operations.",
          ],
        },
      ],
    };

    const PROJECTS = [
      {
        id: "01",
        filter: "Mobile",
        meta: "Mobile app — React Native · TypeScript · Firebase",
        title: "RetailPOS",
        description:
          "Point-of-sale app for retail stores built with Expo (React Native) and TypeScript, backed by Firebase Firestore and Storage, with a fully documented database schema.",
        githubUrl: "https://github.com",
        previewType: "pos",
      },
      {
        id: "02",
        filter: "Mobile",
        meta: "Mobile app — Java · Android · Node.js API · PostgreSQL",
        title: "Pocket – Savings Goal",
        description:
          "Native Android app for saving toward a goal: set a target, log contributions, and watch it fill to 100%. Backed by an Express REST API on Render and PostgreSQL on Aiven.",
        githubUrl: "https://github.com",
        previewType: "pocket",
      },
      {
        id: "03",
        filter: "Web",
        meta: "Web app — React · Express · MySQL",
        title: "TaskForge",
        description:
          "Full-stack task manager with priority levels, a productivity dashboard, search and filters, and dark mode. React + Vite + Tailwind front end, Express API, MySQL storage, Docker-ready.",
        githubUrl: "https://github.com",
        previewType: "taskforge",
      },
      {
        id: "04",
        filter: "Web",
        meta: "Web app — PHP · JavaScript · CSS",
        title: "Model 7 Desk Calculator",
        description:
          'Calculator with an HTML/CSS front end and a PHP backend that does all the math. Every calculation is saved to a persistent "paper tape" you can browse, clear, or export as CSV.',
        githubUrl: "https://github.com",
        previewType: "calculator",
      },
      {
        id: "05",
        filter: "Web",
        meta: "Web app — HTML · CSS · JavaScript",
        title: "Currency Converter",
        description:
          "A currency converter built and then redesigned for my Human-Computer Interaction course, focused on a clear, easy-to-use interface.",
        githubUrl: "https://github.com",
        previewType: "currency",
      },
      {
        id: "06",
        filter: "Web",
        meta: "Web app — React · localStorage",
        title: "Auth Portal",
        description:
          "Login and registration flow in React with success and error feedback, a dashboard after sign-in, and accounts saved in the browser.",
        githubUrl: "https://github.com",
        previewType: "auth",
      },
      {
        id: "07",
        filter: "Small builds",
        meta: "Small build — React · Vite",
        title: "Stopwatch",
        description:
          "A stopwatch built with React hooks and Vite, with start, stop, and reset controls.",
        githubUrl: "https://github.com",
        previewType: "stopwatch",
      },
      {
        id: "08",
        filter: "Small builds",
        meta: "Small build — Next.js · Tailwind CSS",
        title: "IT Tour '26 Field Dossier",
        description:
          "Interactive portfolio documenting industry visits to Jairosoft, Inc. and PLDT VITRO, Inc. (November 25, 2026) in Davao City, including field notes and verified certificates.",
        githubUrl: "https://github.com",
        previewType: "tour",
      },
    ];

    /* Crimson Dark Agency Monogram Crest (JL) */
    function BlueprintLogo({ size = "md", dark = true }) {
      const dims = size === "lg" ? "w-14 h-14" : size === "sm" ? "w-9 h-9" : "w-11 h-11";
      return (
        <div
          className={`relative flex items-center justify-center ${dims} shrink-0 group select-none bp-logo-wrap`}
        >
          <div className="absolute inset-0.5 rounded-full bg-rose-600/30 blur-md bp-aura pointer-events-none" />

          <svg
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="relative w-full h-full drop-shadow-[0_0_16px_rgba(225,29,72,0.65)] bp-logo-svg"
          >
            <defs>
              <linearGradient id="krCrimsonGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#fda4af" />
                <stop offset="50%" stopColor="#e11d48" />
                <stop offset="100%" stopColor="#9f1239" />
              </linearGradient>
              <linearGradient id="krCrimsonSweep" x1="32" y1="32" x2="58" y2="12" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#fb7185" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#e11d48" stopOpacity="0" />
              </linearGradient>
            </defs>

            <circle
              cx="32"
              cy="32"
              r="30.2"
              stroke="#e11d48"
              strokeOpacity="0.6"
              strokeWidth="1.2"
              strokeDasharray="4 3 14 3"
              className="bp-orbit-cw"
            />

            <ellipse
              cx="32"
              cy="32"
              rx="26"
              ry="13"
              transform="rotate(-28 32 32)"
              stroke="#fb7185"
              strokeOpacity="0.55"
              strokeWidth="1.1"
              strokeDasharray="6 4"
              className="bp-orbit-ccw"
            />

            <rect
              x="12"
              y="12"
              width="40"
              height="40"
              rx="10"
              fill={dark ? "#0d0608" : "#fff1f2"}
              stroke="url(#krCrimsonGrad)"
              strokeWidth="2"
            />

            <path
              d="M32 32 L50 16 A24 24 0 0 1 54 32 Z"
              fill="url(#krCrimsonSweep)"
              className="bp-orbit-cw"
            />

            <path
              d="M16 20V16H20M44 16H48V20M48 44V48H44M20 48H16V44"
              stroke="#fb7185"
              strokeOpacity="0.75"
              strokeWidth="1.3"
              strokeLinecap="round"
            />

            <path
              d="M19 22V42M29 22L20.5 32L29.5 42"
              stroke="url(#krCrimsonGrad)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d="M34.5 42V22H41.5C44.3 22 46 23.7 46 26.5C46 29.3 44.3 31.2 41.5 31.2H34.5M40.5 31.2L46 42"
              stroke={dark ? "#fff1f2" : "#881337"}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <circle cx="46.5" cy="21.5" r="2.4" fill="#fb7185" className="bp-beacon-pulse" />
          </svg>
        </div>
      );
    }

    /* Crimson Dark Agency Interactive Constellation & Ambient Light Field */
    function SpatialBlueprintCanvas({ dark }) {
      const canvasRef = useRef(null);

      useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId;
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const nodeCount = Math.min(54, Math.max(24, Math.floor((width * height) / 26000)));
        const nodes = Array.from({ length: nodeCount }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          r: 1.4 + Math.random() * 1.8,
          isGold: Math.random() > 0.78,
        }));

        const pointer = { x: width * 0.5, y: height * 0.35, active: false };
        const onMouseMove = (e) => {
          pointer.x = e.clientX;
          pointer.y = e.clientY;
          pointer.active = true;
        };
        const onTouchMove = (e) => {
          if (e.touches[0]) {
            pointer.x = e.touches[0].clientX;
            pointer.y = e.touches[0].clientY;
            pointer.active = true;
          }
        };
        const onLeave = () => {
          pointer.active = false;
        };

        window.addEventListener("mousemove", onMouseMove, { passive: true });
        window.addEventListener("touchmove", onTouchMove, { passive: true });
        window.addEventListener("mouseleave", onLeave);

        const resize = () => {
          width = canvas.width = window.innerWidth;
          height = canvas.height = window.innerHeight;
        };
        window.addEventListener("resize", resize);

        const render = () => {
          ctx.clearRect(0, 0, width, height);

          // Ambient crimson studio spotlight
          const spotX = pointer.active ? pointer.x : width * 0.72;
          const spotY = pointer.active ? pointer.y : height * 0.25;
          const glow = ctx.createRadialGradient(spotX, spotY, 0, spotX, spotY, 380);
          glow.addColorStop(0, dark ? "rgba(225, 29, 72, 0.14)" : "rgba(225, 29, 72, 0.08)");
          glow.addColorStop(0.55, dark ? "rgba(159, 18, 57, 0.05)" : "rgba(244, 63, 94, 0.03)");
          glow.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, width, height);

          for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            n.x += n.vx;
            n.y += n.vy;

            if (n.x < 0 || n.x > width) n.vx *= -1;
            if (n.y < 0 || n.y > height) n.vy *= -1;

            for (let j = i + 1; j < nodes.length; j++) {
              const m = nodes[j];
              const d = Math.hypot(n.x - m.x, n.y - m.y);
              if (d < 145) {
                const alpha = (1 - d / 145) * (dark ? 0.24 : 0.18);
                ctx.beginPath();
                ctx.moveTo(n.x, n.y);
                ctx.lineTo(m.x, m.y);
                ctx.strokeStyle = `rgba(225, 29, 72, ${alpha})`;
                ctx.lineWidth = 0.85;
                ctx.stroke();
              }
            }

            if (pointer.active) {
              const pd = Math.hypot(n.x - pointer.x, n.y - pointer.y);
              if (pd < 180) {
                const alpha = (1 - pd / 180) * 0.45;
                ctx.beginPath();
                ctx.moveTo(n.x, n.y);
                ctx.lineTo(pointer.x, pointer.y);
                ctx.strokeStyle = `rgba(251, 113, 133, ${alpha})`;
                ctx.lineWidth = 1;
                ctx.stroke();
              }
            }

            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
            ctx.fillStyle = n.isGold
              ? dark
                ? "rgba(251, 191, 36, 0.65)"
                : "rgba(217, 119, 6, 0.55)"
              : dark
              ? "rgba(244, 63, 94, 0.7)"
              : "rgba(225, 29, 72, 0.5)";
            ctx.fill();
          }

          animationFrameId = requestAnimationFrame(render);
        };

        animationFrameId = requestAnimationFrame(render);
        return () => {
          cancelAnimationFrame(animationFrameId);
          window.removeEventListener("mousemove", onMouseMove);
          window.removeEventListener("touchmove", onTouchMove);
          window.removeEventListener("mouseleave", onLeave);
          window.removeEventListener("resize", resize);
        };
      }, [dark]);

      return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div
            className={`absolute inset-0 ${
              dark ? "crimson-grid-dark" : "crimson-grid-light"
            } opacity-80`}
          />
          <canvas ref={canvasRef} className="w-full h-full" />
          <div className="absolute inset-0 crimson-grain opacity-40" />
          <div
            className={`absolute inset-0 ${
              dark
                ? "bg-[radial-gradient(circle_at_top_right,rgba(225,29,72,0.16),transparent_48%),radial-gradient(circle_at_center,transparent_45%,rgba(5,3,4,0.78)_100%)]"
                : "bg-[radial-gradient(circle_at_top_right,rgba(225,29,72,0.1),transparent_48%),radial-gradient(circle_at_center,transparent_55%,rgba(255,241,242,0.65)_100%)]"
            }`}
          />
        </div>
      );
    }

    /* Top-Layer Interactive Crimson Silk & Ember Pointer Trail (Zero-Lag) */
    function MatrixPointerTrailOverlay({ dark }) {
      const canvasRef = useRef(null);

      useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d", { alpha: true });
        if (!ctx) return;

        let animationFrameId;
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const maxPoints = 26;
        const trailPoints = [];
        const maxSparks = 48;
        const sparks = [];
        let lastX = null;
        let lastY = null;
        let hasActiveContent = false;

        const addPointerSample = (x, y, burst = false) => {
          hasActiveContent = true;
          trailPoints.push({ x, y, life: 1 });
          if (trailPoints.length > maxPoints) {
            trailPoints.shift();
          }

          const dist = lastX !== null && lastY !== null ? Math.hypot(x - lastX, y - lastY) : 16;
          lastX = x;
          lastY = y;

          const count = burst ? 8 : dist > 12 ? 1 : 0;
          for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = burst ? 1.2 + Math.random() * 2.2 : 0.3 + Math.random() * 0.85;
            sparks.push({
              x: x + (Math.random() - 0.5) * 6,
              y: y + (Math.random() - 0.5) * 6,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed - 0.25,
              size: 1.5 + Math.random() * 2,
              life: 1,
              isAmber: Math.random() > 0.65,
            });
          }
          if (sparks.length > maxSparks) {
            sparks.splice(0, sparks.length - maxSparks);
          }
        };

        const onMouseMove = (e) => addPointerSample(e.clientX, e.clientY, false);
        const onMouseDown = (e) => addPointerSample(e.clientX, e.clientY, true);
        const onTouchStart = (e) => {
          for (let i = 0; i < e.touches.length; i++) {
            addPointerSample(e.touches[i].clientX, e.touches[i].clientY, true);
          }
        };
        const onTouchMove = (e) => {
          for (let i = 0; i < e.touches.length; i++) {
            addPointerSample(e.touches[i].clientX, e.touches[i].clientY, false);
          }
        };
        const onResize = () => {
          width = canvas.width = window.innerWidth;
          height = canvas.height = window.innerHeight;
        };

        window.addEventListener("mousemove", onMouseMove, { passive: true });
        window.addEventListener("mousedown", onMouseDown, { passive: true });
        window.addEventListener("touchstart", onTouchStart, { passive: true });
        window.addEventListener("touchmove", onTouchMove, { passive: true });
        window.addEventListener("resize", onResize, { passive: true });

        const render = () => {
          if (hasActiveContent) {
            ctx.clearRect(0, 0, width, height);

            if (trailPoints.length > 1) {
              ctx.lineCap = "round";
              ctx.lineJoin = "round";

              for (let i = 1; i < trailPoints.length; i++) {
                const prev = trailPoints[i - 1];
                const curr = trailPoints[i];
                const ratio = i / trailPoints.length;
                const alpha = curr.life * ratio * (dark ? 0.85 : 0.65);

                ctx.beginPath();
                ctx.moveTo(prev.x, prev.y);
                ctx.lineTo(curr.x, curr.y);
                ctx.strokeStyle =
                  ratio > 0.72
                    ? `rgba(251, 113, 133, ${alpha})`
                    : `rgba(225, 29, 72, ${alpha})`;
                ctx.lineWidth = Math.max(1.2, ratio * 4);
                ctx.stroke();
              }
            }

            for (let i = trailPoints.length - 1; i >= 0; i--) {
              trailPoints[i].life -= 0.065;
              if (trailPoints[i].life <= 0) {
                trailPoints.splice(i, 1);
              }
            }

            for (let i = sparks.length - 1; i >= 0; i--) {
              const p = sparks[i];
              p.x += p.vx;
              p.y += p.vy;
              p.life -= 0.04;

              if (p.life <= 0) {
                sparks.splice(i, 1);
                continue;
              }

              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
              ctx.fillStyle = p.isAmber
                ? `rgba(251, 191, 36, ${p.life})`
                : `rgba(244, 63, 94, ${p.life})`;
              ctx.fill();
            }

            if (trailPoints.length === 0 && sparks.length === 0) {
              hasActiveContent = false;
              ctx.clearRect(0, 0, width, height);
            }
          }

          animationFrameId = requestAnimationFrame(render);
        };

        animationFrameId = requestAnimationFrame(render);
        return () => {
          cancelAnimationFrame(animationFrameId);
          window.removeEventListener("mousemove", onMouseMove);
          window.removeEventListener("mousedown", onMouseDown);
          window.removeEventListener("touchstart", onTouchStart);
          window.removeEventListener("touchmove", onTouchMove);
          window.removeEventListener("resize", onResize);
        };
      }, [dark]);

      return (
        <canvas
          ref={canvasRef}
          style={{ willChange: "transform" }}
          className="fixed inset-0 pointer-events-none z-[110] w-full h-full"
        />
      );
    }

    function ProjectVisualPreview({ project, dark }) {
      const stageRef = useRef(null);
      const [tilt, setTilt] = useState({ rx: 4, ry: -6, gx: 50, gy: 35, active: false });

      const updateTiltFromClientXY = (clientX, clientY) => {
        const el = stageRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const nx = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        const ny = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
        const ry = (nx - 0.5) * 20;
        const rx = (0.5 - ny) * 16;
        setTilt({
          rx,
          ry,
          gx: nx * 100,
          gy: ny * 100,
          active: true,
        });
      };

      const resetTilt = () => {
        setTilt({ rx: 4, ry: -6, gx: 50, gy: 35, active: false });
      };

      return (
        <div
          ref={stageRef}
          onMouseMove={(e) => updateTiltFromClientXY(e.clientX, e.clientY)}
          onMouseLeave={resetTilt}
          onTouchMove={(e) => {
            if (e.touches[0]) {
              updateTiltFromClientXY(e.touches[0].clientX, e.touches[0].clientY);
            }
          }}
          onTouchEnd={resetTilt}
          style={{ perspective: "1200px" }}
          className="w-full select-none"
        >
          <div
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
                tilt.active ? 1.015 : 1
              })`,
              transition: tilt.active
                ? "transform 90ms cubic-bezier(0.22, 1, 0.36, 1)"
                : "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className={`relative w-full aspect-[4/3] rounded-2xl border p-5 sm:p-7 flex flex-col justify-between shadow-[0_24px_55px_-12px_rgba(0,0,0,0.88)] ${
              dark
                ? "border-rose-500/45 bg-gradient-to-br from-[#19080c] via-[#0d0507] to-[#070304] text-rose-50"
                : "border-rose-300 bg-gradient-to-br from-white via-rose-50/70 to-rose-100/80 text-rose-950"
            }`}
          >
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(244, 63, 94, 0.25), rgba(225, 29, 72, 0.06) 42%, transparent 70%)`,
              }}
              className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-200"
            />

            <div
              aria-hidden="true"
              style={{ transform: "translateZ(6px)" }}
              className="pointer-events-none absolute inset-3 rounded-xl border border-rose-500/20 bg-[radial-gradient(rgba(225,29,72,0.16)_1px,transparent_1px)] [background-size:16px_16px]"
            />

            <div
              style={{ transform: "translateZ(24px)" }}
              className="relative flex items-center justify-between text-[11px] font-mono-code"
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70 shadow-[0_0_8px_#fb7185]" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full border backdrop-blur-sm ${
                  dark
                    ? "border-rose-500/35 bg-black/80 text-rose-300"
                    : "border-rose-300 bg-white/85 text-rose-700"
                }`}
              >
                CRIMSON 3D · CASE.{project.id}
              </span>
            </div>

            <div style={{ transform: "translateZ(46px)" }} className="relative my-auto">
              {project.previewType === "pos" && (
                <div className="grid grid-cols-12 gap-3 pt-2">
                  <div
                    className={`col-span-7 rounded-xl border p-3 space-y-2 shadow-[0_14px_28px_rgba(0,0,0,0.55)] ${
                      dark
                        ? "border-rose-500/30 bg-[#0c0406]/95"
                        : "border-rose-200 bg-white/95"
                    }`}
                  >
                    <div className="text-[10px] font-mono-code uppercase tracking-wider text-rose-400">
                      Catalog · Firestore
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {["Espresso · ₱120", "Matcha · ₱145", "Croissant · ₱95", "Cold Brew · ₱135"].map(
                        (item) => (
                          <div
                            key={item}
                            className={`p-2 rounded-lg border text-[10px] font-mono-code shadow-sm ${
                              dark
                                ? "border-rose-900/80 bg-rose-950/50 text-rose-100"
                                : "border-rose-200 bg-rose-50/70 text-rose-950"
                            }`}
                          >
                            {item}
                          </div>
                        )
                      )}
                    </div>
                  </div>
                  <div
                    style={{ transform: "translateZ(14px)" }}
                    className={`col-span-5 rounded-xl border p-3 flex flex-col justify-between shadow-[0_18px_32px_rgba(0,0,0,0.6)] ${
                      dark
                        ? "border-amber-400/35 bg-[#0c0406]/95"
                        : "border-rose-400 bg-white/95"
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-mono-code uppercase text-amber-400">Cart #042</div>
                      <div className="flex justify-between text-[11px]">
                        <span>2× Espresso</span>
                        <span>₱240</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span>1× Croissant</span>
                        <span>₱95</span>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-dashed border-rose-500/40 flex justify-between font-mono-code text-xs font-bold">
                      <span>TOTAL</span>
                      <span className="text-rose-400">₱335.00</span>
                    </div>
                  </div>
                </div>
              )}

              {project.previewType === "pocket" && (
                <div
                  className={`rounded-xl border p-4 space-y-3 shadow-[0_16px_32px_rgba(0,0,0,0.55)] ${
                    dark ? "border-rose-500/30 bg-[#0c0406]/95" : "border-rose-200 bg-white/95"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-mono-code uppercase text-rose-400">Savings Goal</p>
                      <p className="text-base font-bold">Laptop Upgrade Fund</p>
                    </div>
                    <span className="font-mono-code text-sm font-bold text-amber-400">78%</span>
                  </div>
                  <div
                    className={`w-full h-2.5 rounded-full overflow-hidden ${
                      dark ? "bg-rose-950" : "bg-rose-100"
                    }`}
                  >
                    <div className="h-full bg-gradient-to-r from-rose-600 to-amber-400 w-[78%]" />
                  </div>
                  <div className="flex justify-between text-[11px] font-mono-code">
                    <span>Saved: ₱35,100</span>
                    <span className="opacity-70">Target: ₱45,000</span>
                  </div>
                </div>
              )}

              {project.previewType === "taskforge" && (
                <div
                  className={`rounded-xl border p-4 space-y-2.5 shadow-[0_16px_32px_rgba(0,0,0,0.55)] ${
                    dark ? "border-rose-500/30 bg-[#0c0406]/95" : "border-rose-200 bg-white/95"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono-code">
                    <span className="text-rose-400 uppercase">Sprint Board · MySQL</span>
                    <span className="text-amber-400">3 Active</span>
                  </div>
                  {[
                    { task: "Ship REST API auth middleware", tag: "HIGH" },
                    { task: "Responsive mobile drawer navigation", tag: "MED" },
                    { task: "Docker Compose production build", tag: "DONE" },
                  ].map((row) => (
                    <div
                      key={row.task}
                      className={`flex items-center justify-between p-2 rounded-lg border text-xs ${
                        dark
                          ? "border-rose-900/70 bg-rose-950/40"
                          : "border-rose-200 bg-rose-50/60"
                      }`}
                    >
                      <span className="truncate pr-2">{row.task}</span>
                      <span className="font-mono-code text-[10px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">
                        {row.tag}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {project.previewType === "calculator" && (
                <div className="grid grid-cols-12 gap-3 pt-1">
                  <div
                    className={`col-span-7 rounded-xl border p-3 space-y-2 shadow-[0_16px_32px_rgba(0,0,0,0.55)] ${
                      dark ? "border-rose-500/30 bg-[#0c0406]/95" : "border-rose-200 bg-white/95"
                    }`}
                  >
                    <div className="text-right font-mono-code text-base font-bold text-rose-400">
                      1,248.50
                    </div>
                    <div className="grid grid-cols-4 gap-1.5 text-center font-mono-code text-[11px]">
                      {["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "C", "0", "=", "+"].map(
                        (btn) => (
                          <div
                            key={btn}
                            className={`py-1 rounded ${
                              btn === "="
                                ? "bg-rose-600 text-white font-bold"
                                : dark
                                ? "bg-rose-950/60 text-rose-100"
                                : "bg-rose-50 border border-rose-200"
                            }`}
                          >
                            {btn}
                          </div>
                        )
                      )}
                    </div>
                  </div>
                  <div
                    className={`col-span-5 rounded-xl border p-3 font-mono-code text-[10px] space-y-1.5 shadow-[0_16px_32px_rgba(0,0,0,0.55)] ${
                      dark ? "border-amber-400/30 bg-[#0c0406]/95" : "border-rose-200 bg-white/95"
                    }`}
                  >
                    <div className="text-amber-400 uppercase">Paper Tape</div>
                    <div className="opacity-75">450 × 2.5 = 1125</div>
                    <div className="opacity-75">1125 + 123.5 = 1248.5</div>
                    <div className="pt-2 text-[9px] underline text-rose-400">Export CSV</div>
                  </div>
                </div>
              )}

              {project.previewType === "currency" && (
                <div
                  className={`rounded-xl border p-4 space-y-3 shadow-[0_16px_32px_rgba(0,0,0,0.55)] ${
                    dark ? "border-rose-500/30 bg-[#0c0406]/95" : "border-rose-200 bg-white/95"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono-code">
                    <span>USD ($)</span>
                    <span className="text-amber-400">⇄</span>
                    <span>PHP (₱)</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 font-mono-code">
                    <div
                      className={`p-2.5 rounded-lg border text-sm ${
                        dark
                          ? "border-rose-900/70 bg-rose-950/40"
                          : "border-rose-200 bg-rose-50/60"
                      }`}
                    >
                      100.00 USD
                    </div>
                    <div
                      className={`p-2.5 rounded-lg border text-sm text-rose-400 font-bold ${
                        dark
                          ? "border-rose-900/70 bg-rose-950/40"
                          : "border-rose-200 bg-rose-50/60"
                      }`}
                    >
                      5,842.00 PHP
                    </div>
                  </div>
                </div>
              )}

              {project.previewType === "auth" && (
                <div
                  className={`rounded-xl border p-4 space-y-2.5 max-w-xs mx-auto w-full shadow-[0_16px_32px_rgba(0,0,0,0.55)] ${
                    dark ? "border-rose-500/30 bg-[#0c0406]/95" : "border-rose-200 bg-white/95"
                  }`}
                >
                  <div className="font-mono-code text-[10px] uppercase text-rose-400">
                    Sign In · React State
                  </div>
                  <div
                    className={`p-2 rounded-lg border text-[11px] font-mono-code ${
                      dark
                        ? "border-rose-900/70 bg-rose-950/40"
                        : "border-rose-200 bg-rose-50/60"
                    }`}
                  >
                    kenth.repono@hcdc.edu.ph
                  </div>
                  <div
                    className={`p-2 rounded-lg border text-[11px] font-mono-code ${
                      dark
                        ? "border-rose-900/70 bg-rose-950/40"
                        : "border-rose-200 bg-rose-50/60"
                    }`}
                  >
                    ••••••••••••
                  </div>
                  <div className="py-1.5 text-center rounded-lg bg-rose-600 text-white font-bold font-mono-code text-xs">
                    Enter Studio →
                  </div>
                </div>
              )}

              {project.previewType === "stopwatch" && (
                <div
                  className={`rounded-xl border p-5 text-center space-y-3 shadow-[0_16px_32px_rgba(0,0,0,0.55)] ${
                    dark ? "border-rose-500/30 bg-[#0c0406]/95" : "border-rose-200 bg-white/95"
                  }`}
                >
                  <div className="font-mono-code text-2xl sm:text-3xl font-bold tracking-wider">
                    00:14:<span className="text-rose-400">38.42</span>
                  </div>
                  <div className="flex justify-center gap-2 font-mono-code text-[11px]">
                    <span className="px-3 py-1 rounded-lg bg-rose-600 text-white font-bold">Start</span>
                    <span
                      className={`px-3 py-1 rounded-lg border ${
                        dark ? "border-rose-800" : "border-rose-300"
                      }`}
                    >
                      Stop
                    </span>
                    <span
                      className={`px-3 py-1 rounded-lg border ${
                        dark ? "border-rose-800" : "border-rose-300"
                      }`}
                    >
                      Reset
                    </span>
                  </div>
                </div>
              )}

              {project.previewType === "tour" && (
                <div
                  className={`rounded-xl border p-4 space-y-2.5 shadow-[0_16px_32px_rgba(0,0,0,0.55)] ${
                    dark ? "border-rose-500/30 bg-[#0c0406]/95" : "border-rose-200 bg-white/95"
                  }`}
                >
                  <div className="flex justify-between font-mono-code text-[10px]">
                    <span className="text-rose-400">NOV 25, 2026</span>
                    <span className="text-amber-400">DAVAO CITY</span>
                  </div>
                  <div className="text-xs font-bold">Jairosoft, Inc. &amp; PLDT VITRO, Inc.</div>
                  <p className="text-[11px] leading-relaxed opacity-80">
                    Enterprise software workflows &amp; Tier-III colocation data center immersion.
                  </p>
                </div>
              )}
            </div>

            <div
              style={{ transform: "translateZ(22px)" }}
              className="relative flex items-center justify-between text-[10px] font-mono-code pt-2 opacity-90"
            >
              <span>{project.title}</span>
              <span className="text-rose-400">Swipe or click card →</span>
            </div>
          </div>
        </div>
      );
    }

    /* Interactive Stacked Deck of Cards for Projects */
    function ProjectCardDeck({ projects, activeIndex, onNext, onPrev, onSelect, dark }) {
      const [dragX, setDragX] = useState(0);
      const [isDragging, setIsDragging] = useState(false);
      const [flyDirection, setFlyDirection] = useState(null);
      const startXRef = useRef(null);

      const count = projects.length;
      if (count === 0) return null;

      const triggerDeal = (dir) => {
        if (flyDirection) return;
        setFlyDirection(dir);
        setTimeout(() => {
          if (dir === "left") onNext();
          else onPrev();
          setFlyDirection(null);
          setDragX(0);
        }, 240);
      };

      const handlePointerDown = (clientX) => {
        if (flyDirection) return;
        startXRef.current = clientX;
        setIsDragging(true);
      };

      const handlePointerMove = (clientX) => {
        if (!isDragging || startXRef.current === null) return;
        setDragX(clientX - startXRef.current);
      };

      const handlePointerEnd = () => {
        if (!isDragging) return;
        setIsDragging(false);
        if (dragX < -65) {
          triggerDeal("left");
        } else if (dragX > 65) {
          triggerDeal("right");
        } else {
          setDragX(0);
        }
        startXRef.current = null;
      };

      const stackDepth = Math.min(4, count);
      const stackSlots = [];
      for (let offset = stackDepth - 1; offset >= 0; offset--) {
        const idx = (activeIndex + offset) % count;
        stackSlots.push({ project: projects[idx], offset, idx });
      }

      return (
        <div className="relative w-full pt-4 pb-8 px-2 sm:px-6 select-none">
          <div
            onMouseDown={(e) => handlePointerDown(e.clientX)}
            onMouseMove={(e) => handlePointerMove(e.clientX)}
            onMouseUp={handlePointerEnd}
            onMouseLeave={handlePointerEnd}
            onTouchStart={(e) => {
              if (e.touches[0]) handlePointerDown(e.touches[0].clientX);
            }}
            onTouchMove={(e) => {
              if (e.touches[0]) handlePointerMove(e.touches[0].clientX);
            }}
            onTouchEnd={handlePointerEnd}
            className="relative w-full aspect-[4/3] cursor-grab active:cursor-grabbing"
          >
            {stackSlots.map(({ project, offset, idx }) => {
              const isTop = offset === 0;

              const fanTransforms = [
                { x: 0, y: 0, rot: 0, scale: 1, opacity: 1 },
                { x: 14, y: 12, rot: 3.5, scale: 0.96, opacity: 0.85 },
                { x: -12, y: 22, rot: -3.2, scale: 0.92, opacity: 0.65 },
                { x: 8, y: 31, rot: 2.2, scale: 0.88, opacity: 0.45 },
              ];
              const base = fanTransforms[offset] || fanTransforms[3];

              let transformStyle = `translate3d(${base.x}px, ${base.y}px, 0) rotate(${base.rot}deg) scale(${base.scale})`;
              let opacityVal = base.opacity;

              if (isTop) {
                if (flyDirection === "left") {
                  transformStyle = "translate3d(-120%, -18px, 0) rotate(-14deg) scale(0.95)";
                  opacityVal = 0;
                } else if (flyDirection === "right") {
                  transformStyle = "translate3d(120%, -18px, 0) rotate(14deg) scale(0.95)";
                  opacityVal = 0;
                } else if (isDragging && dragX !== 0) {
                  transformStyle = `translate3d(${dragX}px, ${Math.abs(dragX) * -0.06}px, 0) rotate(${
                    dragX * 0.045
                  }deg) scale(1.01)`;
                }
              }

              return (
                <div
                  key={`${project.id}-${offset}`}
                  onClick={() => {
                    if (Math.abs(dragX) > 8) return;
                    if (isTop) {
                      triggerDeal("left");
                    } else {
                      onSelect(idx);
                    }
                  }}
                  style={{
                    zIndex: 30 - offset,
                    transform: transformStyle,
                    opacity: opacityVal,
                    transition:
                      isTop && isDragging
                        ? "none"
                        : "transform 360ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease",
                  }}
                  className="absolute inset-0"
                >
                  {isTop ? (
                    <ProjectVisualPreview project={project} dark={dark} />
                  ) : (
                    <div
                      className={`w-full h-full rounded-2xl border p-5 flex flex-col justify-between shadow-xl backdrop-blur-md transition-colors ${
                        dark
                          ? "border-rose-500/35 bg-[#120609]/95 text-rose-200"
                          : "border-rose-300 bg-rose-50/95 text-rose-900"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono-code opacity-75">
                        <span>DECK // #{project.id}</span>
                        <span>{project.filter.toUpperCase()}</span>
                      </div>
                      <div className="text-right font-mono-code text-xs opacity-60">{project.title}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    function GitHubContributionsCard({ dark }) {
      const [hoveredCell, setHoveredCell] = useState(null);

      const months = [
        { label: "Dec", col: 0 },
        { label: "Jan", col: 5 },
        { label: "Feb", col: 9 },
        { label: "Mar", col: 14 },
        { label: "Apr", col: 19 },
        { label: "May", col: 23 },
        { label: "Jun", col: 28 },
        { label: "Jul", col: 32 },
        { label: "Aug", col: 37 },
        { label: "Sep", col: 41 },
        { label: "Oct", col: 45 },
      ];

      const activeMap = {
        "6-0": 3,
        "1-9": 2,
        "2-11": 4,
        "6-12": 3,
        "4-15": 3,
        "6-16": 1,
        "6-17": 2,
        "1-22": 1,
        "2-23": 2,
      };

      const getCellColor = (level) => {
        if (level === 0) {
          return dark
            ? "bg-[#161b22] border border-slate-800/70"
            : "bg-slate-200/80 border border-slate-300/60";
        }
        if (level === 1) return "bg-[#0e4429] border border-[#0e4429]";
        if (level === 2) return "bg-[#006d32] border border-[#006d32]";
        if (level === 3) return "bg-[#26a641] border border-[#26a641]";
        return "bg-[#39d353] border border-[#39d353]";
      };

      const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

      return (
        <div
          className={`mt-14 rounded-2xl border p-5 sm:p-6 backdrop-blur-md ${
            dark
              ? "border-rose-500/30 bg-[#0d0507]/90 text-rose-50"
              : "border-rose-300 bg-white/95 text-rose-950"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="font-mono-code text-xs flex items-center gap-2">
              <span className="text-rose-400 font-semibold">GitHub Contributions</span>
              <span className="text-rose-300/60">· @kenthpatrickrepono-max</span>
            </div>
            {hoveredCell ? (
              <span className="font-mono-code text-[11px] text-amber-400">
                {hoveredCell.count} contribution{hoveredCell.count === 1 ? "" : "s"} on{" "}
                {hoveredCell.day}, Week {hoveredCell.col + 1}
              </span>
            ) : (
              <span className="font-mono-code text-[11px] text-rose-300/60">
                Dec 2025 – Oct 2026
              </span>
            )}
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="min-w-[680px]">
              <div className="grid grid-cols-[36px_repeat(48,minmax(0,1fr))] gap-[3px] mb-1.5 font-mono-code text-[11px] text-rose-300/70">
                <div />
                {Array.from({ length: 48 }).map((_, colIdx) => {
                  const found = months.find((m) => m.col === colIdx);
                  return (
                    <div key={colIdx} className="col-span-1 overflow-visible whitespace-nowrap">
                      {found ? found.label : ""}
                    </div>
                  );
                })}
              </div>

              <div className="space-y-[3px]">
                {Array.from({ length: 7 }).map((_, rowIdx) => (
                  <div
                    key={rowIdx}
                    className="grid grid-cols-[36px_repeat(48,minmax(0,1fr))] gap-[3px] items-center"
                  >
                    <span className="font-mono-code text-[11px] text-rose-300/70 pr-1">
                      {rowIdx === 1 ? "Mon" : rowIdx === 3 ? "Wed" : rowIdx === 5 ? "Fri" : ""}
                    </span>

                    {Array.from({ length: 48 }).map((__, colIdx) => {
                      const key = `${rowIdx}-${colIdx}`;
                      const level = activeMap[key] || 0;
                      const count = level === 0 ? 0 : level * 2;
                      return (
                        <button
                          key={key}
                          type="button"
                          onMouseEnter={() =>
                            setHoveredCell({ day: dayNames[rowIdx], col: colIdx, count })
                          }
                          onMouseLeave={() => setHoveredCell(null)}
                          aria-label={`${count} contributions on ${dayNames[rowIdx]} week ${colIdx + 1}`}
                          className={`aspect-square w-full rounded-[2px] transition-transform hover:scale-125 ${getCellColor(
                            level
                          )}`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-rose-500/20 flex flex-wrap items-center justify-between gap-2 text-[11px] text-rose-300/70">
            <a
              href="https://docs.github.com/articles/why-are-my-contributions-not-showing-up-on-my-profile"
              target="_blank"
              rel="noreferrer"
              className="hover:text-rose-300 transition-colors"
            >
              Learn how we count contributions
            </a>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span key={lvl} className={`w-2.5 h-2.5 rounded-[2px] ${getCellColor(lvl)}`} />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      );
    }

    export default function CrimsonReachPortfolio() {
      const [isCalibrating, setIsCalibrating] = useState(true);
      const [calProgress, setCalProgress] = useState(0);

      const [darkMode, setDarkMode] = useState(true);
      const [themeBurst, setThemeBurst] = useState(null);
      const [menuOpen, setMenuOpen] = useState(false);
      const [scrollProgress, setScrollProgress] = useState(0);
      const themeBtnRef = useRef(null);

      const handleToggleTheme = () => {
        const nextDark = !darkMode;
        let x = window.innerWidth - 64;
        let y = 32;
        if (themeBtnRef.current) {
          const rect = themeBtnRef.current.getBoundingClientRect();
          x = rect.left + rect.width / 2;
          y = rect.top + rect.height / 2;
        }
        const maxDist = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        );
        setThemeBurst({
          id: Date.now(),
          x,
          y,
          size: maxDist * 2.15,
          toDark: nextDark,
        });
        setDarkMode(nextDark);
      };

      useEffect(() => {
        if (!themeBurst) return;
        const timer = setTimeout(() => setThemeBurst(null), 1650);
        return () => clearTimeout(timer);
      }, [themeBurst]);

      const [workFilter, setWorkFilter] = useState("All");
      const [activeProjectIndex, setActiveProjectIndex] = useState(0);
      const [authorPhoto, setAuthorPhoto] = useState("/images/author.jpg");
      const [photoError, setPhotoError] = useState(true);
      const [tourPhotos, setTourPhotos] = useState({
        "02": "/images/tour/jairosoft-jit.jpg",
        "03": "/images/tour/lunch-buffet101.jpg",
        "04": "/images/tour/vitro-davao.jpg",
      });
      const [certStartIndex, setCertStartIndex] = useState(0);
      const [selectedCert, setSelectedCert] = useState(null);
      const [showResumeModal, setShowResumeModal] = useState(false);
      const [activeStopIndex, setActiveStopIndex] = useState(0);
      const [contactForm, setContactForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
      const fileInputRef = useRef(null);

      useEffect(() => {
        const interval = setInterval(() => {
          setCalProgress((prev) => {
            if (prev >= 100) {
              clearInterval(interval);
              setTimeout(() => setIsCalibrating(false), 320);
              return 100;
            }
            return prev + 4;
          });
        }, 55);
        return () => clearInterval(interval);
      }, []);

      useEffect(() => {
        const handleScroll = () => {
          const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
          if (totalScroll <= 0) {
            setScrollProgress(0);
            return;
          }
          const pct = Math.min(100, Math.max(0, (window.scrollY / totalScroll) * 100));
          setScrollProgress(pct);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
      }, []);

      const filteredProjects =
        workFilter === "All"
          ? PROJECTS
          : PROJECTS.filter((p) => p.filter === workFilter);

      const safeIndex =
        filteredProjects.length > 0 ? activeProjectIndex % filteredProjects.length : 0;
      const currentProject = filteredProjects[safeIndex] || PROJECTS[0];

      const handleFilterChange = (category) => {
        setWorkFilter(category);
        setActiveProjectIndex(0);
      };

      const handleNextProject = () => {
        setActiveProjectIndex((prev) => (prev + 1) % filteredProjects.length);
      };

      const handlePrevProject = () => {
        setActiveProjectIndex(
          (prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length
        );
      };

      const handlePhotoUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") {
            setAuthorPhoto(reader.result);
            setPhotoError(false);
          }
        };
        reader.readAsDataURL(file);
      };

      const handleTourPhotoUpload = (stopNum, e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") {
            setTourPhotos((prev) => ({ ...prev, [stopNum]: reader.result }));
          }
        };
        reader.readAsDataURL(file);
      };

      const handleDownloadResumeTxt = () => {
        const content = [
          `${RESUME_DATA.fullName.toUpperCase()} — CURRICULUM VITAE`,
          `${RESUME_DATA.role}`,
          `${RESUME_DATA.location} | ${RESUME_DATA.email} | ${RESUME_DATA.github}`,
          ``,
          `SUMMARY`,
          `${RESUME_DATA.summary}`,
          ``,
          `EDUCATION`,
          ...RESUME_DATA.education.map(
            (ed) => `• ${ed.degree} — ${ed.institution} (${ed.period})\n  ${ed.details}`
          ),
          ``,
          `EXPERIENCE & INDUSTRY IMMERSION`,
          ...RESUME_DATA.experience.map(
            (ex) =>
              `• ${ex.role} | ${ex.company} (${ex.period})\n  - ${ex.bullets.join("\n  - ")}`
          ),
          ``,
          `TECHNICAL SKILLS`,
          ...SKILLS_LIST.map((s) => `• ${s.category}: ${s.tools}`),
          ``,
          `SELECTED PROJECTS`,
          ...PROJECTS.map((p) => `• ${p.title} (${p.meta}): ${p.description}`),
          ``,
          `CERTIFICATIONS`,
          ...CERTIFICATES_LIST.map((c) => `• ${c.title} — ${c.issuer} (${c.date})`),
        ].join("\n");

        const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Kenth_Repono_CV_2026.txt";
        a.click();
        URL.revokeObjectURL(url);
      };

      const handleNextCerts = () => {
        setCertStartIndex((prev) => (prev + 1) % CERTIFICATES_LIST.length);
      };

      const handlePrevCerts = () => {
        setCertStartIndex(
          (prev) => (prev - 1 + CERTIFICATES_LIST.length) % CERTIFICATES_LIST.length
        );
      };

      const visibleCertificates = [
        CERTIFICATES_LIST[certStartIndex % CERTIFICATES_LIST.length],
        CERTIFICATES_LIST[(certStartIndex + 1) % CERTIFICATES_LIST.length],
        CERTIFICATES_LIST[(certStartIndex + 2) % CERTIFICATES_LIST.length],
      ];

      const handleSendMessage = (e) => {
        e.preventDefault();
        const subject = encodeURIComponent(
          contactForm.subject || `Portfolio Inquiry from ${contactForm.name || "Visitor"}`
        );
        const body = encodeURIComponent(
          `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\n${contactForm.message}`
        );
        window.location.href = `mailto:kenth.repono@hcdc.edu.ph?subject=${subject}&body=${body}`;
      };

      const scrollToSection = (id) => {
        setMenuOpen(false);
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      };

      const filterCounts = {
        All: PROJECTS.length,
        Web: PROJECTS.filter((p) => p.filter === "Web").length,
        Mobile: PROJECTS.filter((p) => p.filter === "Mobile").length,
        "Small builds": PROJECTS.filter((p) => p.filter === "Small builds").length,
      };

      const visibleStepsCount = Math.max(
        1,
        Math.ceil((calProgress / 100) * CALIBRATION_STEPS.length)
      );

      return (
        <div
          className={`min-h-screen w-full overflow-x-hidden transition-colors duration-500 relative font-sans-body ${
            darkMode
              ? "bg-[#070506] text-stone-100 selection:bg-rose-600 selection:text-white"
              : "bg-[#fff8f8] text-stone-900 selection:bg-rose-600 selection:text-white"
          }`}
        >
          {/* Crimson Dark Agency Ambient Light Field & Constellation */}
          <SpatialBlueprintCanvas dark={darkMode} />

          {/* Top-Layer Interactive Crimson Silk Pointer Trail */}
          <MatrixPointerTrailOverlay dark={darkMode} />

          {/* Crimson Reach Studio Calibration Splash Overlay */}
          {isCalibrating && (
            <div className="fixed inset-0 z-[100] bg-[#070506]/95 backdrop-blur-xl flex items-center justify-center p-6 font-mono-code">
              <div className="w-full max-w-lg rounded-2xl border border-rose-500/45 bg-[#100609] p-6 sm:p-8 space-y-6 shadow-[0_0_55px_rgba(225,29,72,0.3)]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <BlueprintLogo size="sm" dark={true} />
                    <div>
                      <p className="text-xs font-bold text-rose-400">
                        CRIMSON_REACH // STUDIO v1.0
                      </p>
                      <p className="text-[10px] text-rose-200/60">
                        PORTFOLIO ENGINE INITIALIZATION
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsCalibrating(false)}
                    className="px-3 py-1 rounded-full border border-rose-500/40 text-[10px] text-rose-200 hover:bg-rose-600 hover:text-white transition-colors"
                  >
                    [SKIP]
                  </button>
                </div>

                <div className="space-y-2 text-xs min-h-[132px]">
                  {CALIBRATION_STEPS.slice(0, visibleStepsCount).map((step, i) => (
                    <div key={step.code} className="flex items-start gap-2.5">
                      <span className="text-amber-400 font-bold shrink-0">[{step.code}]</span>
                      <span
                        className={
                          i === visibleStepsCount - 1
                            ? "text-stone-100"
                            : "text-rose-200/65"
                        }
                      >
                        {step.text}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <div className="w-full h-2 rounded-full bg-rose-950 overflow-hidden border border-rose-500/30">
                    <div
                      className="h-full bg-gradient-to-r from-rose-600 to-amber-400 transition-all duration-150"
                      style={{ width: `${calProgress}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-rose-300/75">
                    <span>LOADING AGENCY DOSSIER...</span>
                    <span className="text-amber-400 font-bold">{calProgress}%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Theme Switch Radial Shockwave & Mode HUD Toast */}
          {themeBurst && (
            <>
              <div
                key={`wave-${themeBurst.id}`}
                style={{
                  left: themeBurst.x,
                  top: themeBurst.y,
                  width: themeBurst.size,
                  height: themeBurst.size,
                  background: themeBurst.toDark
                    ? "radial-gradient(circle, rgba(225,29,72,0.42) 0%, rgba(7,5,6,0.88) 55%, transparent 72%)"
                    : "radial-gradient(circle, rgba(251,191,36,0.45) 0%, rgba(255,248,248,0.92) 55%, transparent 72%)",
                }}
                className="fixed rounded-full pointer-events-none z-[95] theme-ripple-wave"
              />
              <div
                key={`hud-${themeBurst.id}`}
                className={`fixed top-20 right-5 sm:right-8 z-[96] pointer-events-none px-3.5 py-2 rounded-full border backdrop-blur-xl font-mono-code text-[11px] font-bold flex items-center gap-2 shadow-lg theme-hud-toast ${
                  themeBurst.toDark
                    ? "bg-[#100609]/95 border-rose-500/50 text-rose-200 shadow-[0_0_24px_rgba(225,29,72,0.35)]"
                    : "bg-white/95 border-rose-400/60 text-rose-950 shadow-[0_0_24px_rgba(251,191,36,0.45)]"
                }`}
              >
                <Icon
                  name={themeBurst.toDark ? "moon" : "sun"}
                  className={`w-3.5 h-3.5 shrink-0 ${
                    themeBurst.toDark ? "text-rose-400" : "text-amber-500"
                  }`}
                />
                <span>
                  {themeBurst.toDark
                    ? "MODE // CRIMSON_OBSIDIAN [DARK]"
                    : "MODE // IVORY_STUDIO [LIGHT]"}
                </span>
              </div>
            </>
          )}

          {/* ================= STICKY CRIMSON AGENCY HEADER ================= */}
          <header
            className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-300 ${
              darkMode
                ? "bg-[#070506]/85 border-rose-500/25"
                : "bg-[#fff8f8]/85 border-rose-200"
            }`}
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
              <button
                onClick={() => scrollToSection("hero")}
                className="flex items-center gap-3 text-left group shrink-0"
              >
                <BlueprintLogo size="sm" dark={darkMode} />
                <div>
                  <span className="font-display font-bold text-base tracking-tight block whitespace-nowrap group-hover:text-rose-400 transition-colors">
                    Kenth Repono
                  </span>
                  <span className="font-mono-code text-[10px] text-rose-400/80 hidden sm:block whitespace-nowrap">
                    CRIMSON_REACH // Davao City
                  </span>
                </div>
              </button>

              <nav
                aria-label="Primary"
                className={`hidden lg:flex items-center gap-0.5 px-1.5 py-1 rounded-full border text-xs font-medium ${
                  darkMode
                    ? "bg-[#100609]/85 border-rose-500/20"
                    : "bg-white/85 border-rose-200"
                }`}
              >
                {[
                  { id: "about", label: "About" },
                  { id: "resume", label: "CV" },
                  { id: "skills", label: "Skills" },
                  { id: "work", label: "Project" },
                  { id: "journey", label: "Journey" },
                  { id: "field-trip", label: "Tour" },
                  { id: "contact", label: "Contact" },
                ].map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className={`px-3 py-1.5 rounded-full whitespace-nowrap transition-colors ${
                      darkMode
                        ? "text-stone-300 hover:text-white hover:bg-rose-600/90"
                        : "text-stone-700 hover:text-white hover:bg-rose-600"
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  ref={themeBtnRef}
                  onClick={handleToggleTheme}
                  aria-label="Toggle color theme"
                  title={darkMode ? "Switch to Ivory Studio Light Mode" : "Switch to Crimson Dark Mode"}
                  className={`relative w-16 h-9 px-1.5 flex items-center justify-between rounded-full border overflow-hidden transition-all duration-500 group ${
                    darkMode
                      ? "border-rose-500/45 bg-[#100609] shadow-[0_0_16px_rgba(225,29,72,0.28)] hover:border-amber-400"
                      : "border-rose-300 bg-rose-100/90 shadow-[0_0_16px_rgba(251,191,36,0.45)] hover:border-rose-600"
                  }`}
                >
                  <span
                    style={{
                      transform: darkMode ? "translateX(28px) rotate(0deg)" : "translateX(0px) rotate(180deg)",
                      transition: "transform 480ms cubic-bezier(0.34, 1.56, 0.64, 1)",
                    }}
                    className={`absolute left-1.5 w-6 h-6 rounded-full flex items-center justify-center shadow-md ${
                      darkMode
                        ? "bg-rose-600 text-white shadow-[0_0_12px_#e11d48]"
                        : "bg-amber-400 text-rose-950 shadow-[0_0_12px_#fbbf24]"
                    }`}
                  >
                    <Icon name={darkMode ? "moon" : "sun"} className="w-3.5 h-3.5" />
                  </span>

                  <span
                    className={`z-10 pl-1 transition-all duration-300 ${
                      darkMode ? "opacity-45 scale-90 text-amber-300" : "opacity-0 scale-50"
                    }`}
                  >
                    <Icon name="sun" className="w-3 h-3" />
                  </span>
                  <span
                    className={`z-10 pr-1 transition-all duration-300 ${
                      darkMode ? "opacity-0 scale-50" : "opacity-55 scale-90 text-rose-700"
                    }`}
                  >
                    <Icon name="moon" className="w-3 h-3" />
                  </span>
                </button>

                <button
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-label="Open navigation menu"
                  className={`lg:hidden w-9 h-9 flex items-center justify-center rounded-full border transition-colors ${
                    darkMode
                      ? "border-rose-500/35 bg-[#100609] text-rose-300 hover:border-rose-400"
                      : "border-rose-300 bg-white text-rose-900 hover:border-rose-600"
                  }`}
                >
                  <Icon name={menuOpen ? "x" : "menu"} className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="w-full h-[2px] bg-transparent">
              <div
                className="h-full bg-gradient-to-r from-rose-600 via-rose-500 to-amber-400 transition-all duration-150"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>

            {menuOpen && (
              <div
                className={`lg:hidden border-b px-5 py-4 font-mono-code ${
                  darkMode
                    ? "bg-[#070506]/95 border-rose-500/30"
                    : "bg-[#fff8f8]/95 border-rose-200"
                }`}
              >
                <div className="grid grid-cols-3 gap-2 text-xs font-medium">
                  {[
                    { id: "hero", label: "Top" },
                    { id: "about", label: "About" },
                    { id: "resume", label: "CV" },
                    { id: "skills", label: "Skills" },
                    { id: "work", label: "Project" },
                    { id: "journey", label: "Journey" },
                    { id: "field-trip", label: "Tour" },
                    { id: "contact", label: "Contact" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`px-3 py-2 rounded-xl border text-center transition-colors ${
                        darkMode
                          ? "border-rose-500/25 bg-[#100609] text-stone-200 hover:border-rose-500/60 hover:text-white"
                          : "border-rose-200 bg-white text-stone-900 hover:border-rose-400"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </header>

          {/* ================= MAIN CONTENT CONTAINER ================= */}
          <main className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8 overflow-x-hidden">
            {/* ================= HERO SECTION ================= */}
            <section id="hero" className="pt-10 sm:pt-14 pb-20 sm:pb-28">
              <div
                className={`flex flex-wrap items-center justify-between gap-3 pb-4 border-b font-mono-code text-[11px] ${
                  darkMode
                    ? "border-rose-500/25 text-stone-400"
                    : "border-rose-200 text-stone-600"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="crosshair" className="w-3.5 h-3.5 text-rose-500" />
                    Davao City, Philippines
                  </span>
                  <span>·</span>
                  <span>BSIT · Year 3</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/40 text-rose-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                  <span>Looking for an internship</span>
                </div>
              </div>

              <div className="pt-10 sm:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-8 space-y-6 min-w-0">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/15 border border-rose-500/35 text-rose-400 font-mono-code text-xs">
                    <Icon name="compass" className="w-3.5 h-3.5 shrink-0" />
                    <span>CRIMSON DARK AGENCY EDITION · 2026</span>
                  </div>

                  <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-[5.25rem] leading-[1.03] tracking-tight crimson-glow break-words">
                    Kenth{" "}
                    <span className="bg-gradient-to-r from-rose-400 via-rose-500 to-amber-300 bg-clip-text text-transparent">
                      Repono
                    </span>
                    <span className="text-rose-500">.</span>
                  </h1>

                  <p
                    className={`text-sm sm:text-lg leading-relaxed max-w-2xl break-words ${
                      darkMode ? "text-stone-300" : "text-stone-700"
                    }`}
                  >
                    I&apos;m a third-year IT student in Davao. I build web and mobile apps, mostly with
                    React, Node and TypeScript, and lately a lot of small automations with AI tools.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
                    <button
                      onClick={() => scrollToSection("work")}
                      className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs sm:text-sm transition-all shadow-[0_0_28px_rgba(225,29,72,0.45)]"
                    >
                      <span>See the projects</span>
                      <Icon name="arrowDown" className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setShowResumeModal(true)}
                      className={`inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full border text-xs sm:text-sm font-semibold transition-colors ${
                        darkMode
                          ? "border-amber-400/50 bg-amber-400/10 text-amber-300 hover:bg-amber-400 hover:text-stone-950"
                          : "border-rose-400 bg-rose-100 text-rose-950 hover:bg-rose-600 hover:text-white"
                      }`}
                    >
                      <Icon name="fileText" className="w-4 h-4" />
                      <span>View CV / Résumé</span>
                    </button>
                    <button
                      onClick={() => scrollToSection("contact")}
                      className={`inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full border text-xs sm:text-sm font-semibold transition-colors ${
                        darkMode
                          ? "border-rose-500/40 bg-[#100609]/80 text-rose-200 hover:border-rose-400"
                          : "border-rose-300 bg-white text-stone-900 hover:border-rose-600"
                      }`}
                    >
                      <span>Get in touch</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-4 flex justify-start lg:justify-end">
                  <div
                    className={`w-full max-w-[270px] rounded-2xl border p-4 backdrop-blur-md shadow-[0_0_45px_rgba(225,29,72,0.2)] ${
                      darkMode
                        ? "border-rose-500/35 bg-[#100609]/85"
                        : "border-rose-200 bg-white/90"
                    }`}
                  >
                    <div className="relative group aspect-[3/4] w-full overflow-hidden rounded-xl border border-rose-500/40">
                      {!photoError ? (
                        <img
                          src={authorPhoto}
                          alt="Kenth Repono"
                          onError={() => setPhotoError(true)}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-between p-4 text-center bg-gradient-to-b from-[#1e090f] via-[#100609] to-[#070506] relative font-mono-code">
                          <div className="w-full flex items-center justify-between text-[9px] text-rose-300/75">
                            <span>ID // 0xJL</span>
                            <span className="text-amber-400">BSIT-3</span>
                          </div>

                          <div className="relative flex flex-col items-center my-auto">
                            <div className="w-24 h-24 rounded-full border-2 border-rose-500/60 bg-rose-950/70 flex items-center justify-center shadow-[0_0_25px_rgba(225,29,72,0.38)] overflow-hidden">
                              <svg viewBox="0 0 100 100" className="w-full h-full">
                                <circle cx="50" cy="36" r="17" fill="#fb7185" fillOpacity="0.9" />
                                <path
                                  d="M20 92 C20 68, 80 68, 80 92"
                                  fill="#e11d48"
                                  fillOpacity="0.85"
                                />
                                <rect
                                  x="35"
                                  y="31"
                                  width="12"
                                  height="6"
                                  rx="1.5"
                                  fill="#070506"
                                  stroke="#fbbf24"
                                  strokeWidth="1.2"
                                />
                                <rect
                                  x="53"
                                  y="31"
                                  width="12"
                                  height="6"
                                  rx="1.5"
                                  fill="#070506"
                                  stroke="#fbbf24"
                                  strokeWidth="1.2"
                                />
                                <line
                                  x1="47"
                                  y1="34"
                                  x2="53"
                                  y2="34"
                                  stroke="#fbbf24"
                                  strokeWidth="1.2"
                                />
                              </svg>
                            </div>
                            <p className="mt-3 text-xs font-bold text-white font-display">Kenth Repono</p>
                            <p className="text-[10px] text-rose-300 mt-0.5">
                              HCDC · Davao City
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-600/25 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/40 text-[10px] font-semibold transition-colors"
                          >
                            <Icon name="upload" className="w-3 h-3" />
                            Upload Photo
                          </button>
                        </div>
                      )}
                      {!photoError && (
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-black/90 text-rose-200 border border-rose-500/50 text-[10px] font-mono-code"
                        >
                          <Icon name="upload" className="w-3 h-3 text-rose-400" />
                          Replace
                        </button>
                      )}
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </div>
                    <div className="pt-3 flex items-center justify-between font-mono-code text-[10px] text-stone-400">
                      <span>Fig. 1 — The author</span>
                      <span className="text-rose-400">Davao, 2026</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ================= 01 ABOUT SECTION ================= */}
            <section
              id="about"
              className={`py-20 sm:py-28 border-t scroll-mt-16 ${
                darkMode ? "border-rose-500/20" : "border-rose-200"
              }`}
            >
              <div className="font-mono-code text-xs mb-4 flex items-center gap-2">
                <span className="text-rose-500 font-bold">01</span>
                <span className="text-stone-400">// About</span>
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight tracking-tight max-w-2xl mb-12 crimson-glow">
                A student who likes shipping small, working things
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div
                  className={`lg:col-span-6 rounded-2xl border p-6 sm:p-8 space-y-5 text-sm sm:text-base leading-relaxed backdrop-blur-md ${
                    darkMode
                      ? "border-rose-500/25 bg-[#100609]/75 text-stone-300"
                      : "border-rose-200 bg-white/85 text-stone-800"
                  }`}
                >
                  <p>
                    <span className="font-display text-3xl font-bold text-rose-500 mr-1.5">I&apos;m</span>
                    Kenth, a third-year BSIT student at Holy Cross of Davao College. I got into
                    programming by tinkering late at night, and I still learn best by building something
                    and seeing where it breaks.
                  </p>
                  <p>
                    Most of what I make is web and mobile apps for class and for myself: a point-of-sale
                    app, a savings tracker, a task manager. I care about the design side too, so I
                    usually sketch a screen in Figma before I write the code for it.
                  </p>
                  <p>
                    Lately I&apos;ve been working with AI tools and automation platforms like n8n, mainly
                    to cut down on repetitive work.
                  </p>
                </div>

                <div
                  className={`lg:col-span-6 rounded-2xl border p-6 sm:p-8 space-y-6 backdrop-blur-md ${
                    darkMode
                      ? "border-rose-500/25 bg-[#100609]/75"
                      : "border-rose-200 bg-white/85"
                  }`}
                >
                  <div
                    className={`divide-y border-t border-b ${
                      darkMode
                        ? "divide-rose-500/15 border-rose-500/15"
                        : "divide-rose-200 border-rose-200"
                    }`}
                  >
                    {[
                      { label: "Studying", value: "BS Information Technology, 3rd year" },
                      { label: "School", value: "Holy Cross of Davao College" },
                      { label: "Based in", value: "Davao City, Philippines" },
                      { label: "Field visits", value: "Jairosoft, Inc. and PLDT VITRO (2026)" },
                    ].map((row) => (
                      <div key={row.label} className="py-3.5 grid grid-cols-12 gap-4 text-xs sm:text-sm">
                        <span className="col-span-4 font-mono-code text-rose-400/80">{row.label}</span>
                        <span className="col-span-8 font-medium">{row.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <p className="font-mono-code text-xs text-amber-400">&gt; Usually working in</p>
                    <p className="font-mono-code text-xs leading-relaxed opacity-90">
                      React / Next.js / TypeScript / Node.js / Python / Tailwind CSS / MongoDB /
                      PostgreSQL / Figma / Git
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* ================= 02 CV / RÉSUMÉ SECTION ================= */}
            <section
              id="resume"
              className={`py-20 sm:py-28 border-t scroll-mt-16 ${
                darkMode ? "border-rose-500/20" : "border-rose-200"
              }`}
            >
              <div className="font-mono-code text-xs mb-4 flex items-center gap-2">
                <span className="text-rose-500 font-bold">02</span>
                <span className="text-stone-400">// Curriculum Vitae &amp; Résumé</span>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
                <div>
                  <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight tracking-tight crimson-glow">
                    Curriculum Vitae
                  </h2>
                  <p
                    className={`text-xs sm:text-sm mt-2 max-w-xl ${
                      darkMode ? "text-stone-400" : "text-stone-600"
                    }`}
                  >
                    Academic background, industry immersion experience, and core engineering competencies
                    formatted for internship applications.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowResumeModal(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs transition-all shadow-[0_0_24px_rgba(225,29,72,0.4)]"
                  >
                    <Icon name="fileText" className="w-3.5 h-3.5" />
                    <span>Full Résumé Sheet</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadResumeTxt}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs font-semibold transition-colors ${
                      darkMode
                        ? "border-rose-500/35 bg-[#100609]/85 text-rose-200 hover:border-rose-400"
                        : "border-rose-300 bg-white text-stone-900 hover:border-rose-600"
                    }`}
                  >
                    <Icon name="download" className="w-3.5 h-3.5" />
                    <span>Download CV (.txt)</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div
                  className={`lg:col-span-5 rounded-2xl border p-6 sm:p-8 space-y-6 backdrop-blur-md ${
                    darkMode
                      ? "border-rose-500/25 bg-[#100609]/75"
                      : "border-rose-200 bg-white/85"
                  }`}
                >
                  <div className="pb-3 border-b border-rose-500/20 flex items-center justify-between font-mono-code">
                    <span className="text-xs font-bold text-rose-400">&gt; EDUCATION</span>
                    <span className="text-[11px] text-stone-400">2024 – PRESENT</span>
                  </div>

                  {RESUME_DATA.education.map((edu) => (
                    <div key={edu.degree} className="space-y-2">
                      <span className="inline-block font-mono-code text-[11px] px-2.5 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300">
                        {edu.period}
                      </span>
                      <h3 className="font-display font-bold text-lg leading-snug">{edu.degree}</h3>
                      <p className="text-xs text-rose-400">{edu.institution}</p>
                      <p
                        className={`text-xs leading-relaxed pt-1 ${
                          darkMode ? "text-stone-300" : "text-stone-700"
                        }`}
                      >
                        {edu.details}
                      </p>
                    </div>
                  ))}

                  <div className="pt-4 border-t border-rose-500/20 space-y-2.5 text-xs">
                    <p className="font-mono-code font-bold text-amber-400">&gt; AVAILABILITY &amp; STATUS</p>
                    <div className="flex justify-between">
                      <span className="text-stone-400">Target Role</span>
                      <span>Software / Web / Mobile Intern</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">Location</span>
                      <span>Davao City / Remote</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">Certificates</span>
                      <span>5 Verified Credentials</span>
                    </div>
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 rounded-2xl border p-6 sm:p-8 space-y-6 backdrop-blur-md ${
                    darkMode
                      ? "border-rose-500/25 bg-[#100609]/75"
                      : "border-rose-200 bg-white/85"
                  }`}
                >
                  <div className="pb-3 border-b border-rose-500/20 flex items-center justify-between font-mono-code">
                    <span className="text-xs font-bold text-rose-400">
                      &gt; EXPERIENCE &amp; INDUSTRY IMMERSION
                    </span>
                    <span className="text-[11px] text-stone-400">PRACTICAL TRACK</span>
                  </div>

                  <div className="space-y-6">
                    {RESUME_DATA.experience.map((exp) => (
                      <div
                        key={exp.role}
                        className="p-4 sm:p-5 rounded-xl border border-rose-500/20 bg-rose-950/15 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display font-bold text-base sm:text-lg">{exp.role}</h3>
                          <span className="font-mono-code text-[11px] font-bold text-amber-400">[{exp.period}]</span>
                        </div>
                        <p className="text-xs text-rose-400">{exp.company}</p>
                        <ul
                          className={`space-y-1.5 text-xs leading-relaxed pt-1 ${
                            darkMode ? "text-stone-300" : "text-stone-700"
                          }`}
                        >
                          {exp.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <span className="text-rose-500 shrink-0">▸</span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ================= 03 SKILLS SECTION ================= */}
            <section
              id="skills"
              className={`py-20 sm:py-28 border-t scroll-mt-16 ${
                darkMode ? "border-rose-500/20" : "border-rose-200"
              }`}
            >
              <div className="font-mono-code text-xs mb-4 flex items-center gap-2">
                <span className="text-rose-500 font-bold">03</span>
                <span className="text-stone-400">// Skills</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-12">
                <h2 className="md:col-span-7 font-display font-bold text-3xl sm:text-5xl leading-tight tracking-tight crimson-glow">
                  What I work on, and with what
                </h2>
                <p className="md:col-span-5 text-sm leading-relaxed text-stone-400">
                  The tools I&apos;ve actually used in projects so far, grouped by the kind of work.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {SKILLS_LIST.map((skill) => (
                  <div
                    key={skill.num}
                    className={`rounded-2xl border p-6 transition-all backdrop-blur-md ${
                      darkMode
                        ? "border-rose-500/25 bg-[#100609]/75 hover:border-rose-500"
                        : "border-rose-200 bg-white/85 hover:border-rose-600"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3 font-mono-code">
                      <span className="text-xs text-rose-500 font-bold">[{skill.num}]</span>
                      <span className="text-[11px] text-rose-300/80">{skill.tools}</span>
                    </div>
                    <h3 className="font-display font-bold text-xl mb-1.5">{skill.category}</h3>
                    <p className={`text-sm ${darkMode ? "text-stone-400" : "text-stone-600"}`}>
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-3">
                  <h3 className="font-display font-bold text-2xl">Toolbox</h3>
                </div>

                <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {[
                    { label: "Development", items: TOOLBOX.development },
                    { label: "AI & automation", items: TOOLBOX.aiAutomation },
                  ].map((group) => (
                    <div
                      key={group.label}
                      className={`rounded-2xl border p-5 backdrop-blur-md ${
                        darkMode
                          ? "border-rose-500/25 bg-[#100609]/75"
                          : "border-rose-200 bg-white/85"
                      }`}
                    >
                      <div className="pb-2.5 mb-3 border-b border-rose-500/20 font-mono-code text-xs text-rose-400">
                        &gt; {group.label}
                      </div>
                      <ul className="space-y-2 text-sm">
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ================= 04 WORK SECTION ================= */}
            <section
              id="work"
              className={`py-20 sm:py-28 border-t scroll-mt-16 ${
                darkMode ? "border-rose-500/20" : "border-rose-200"
              }`}
            >
              <div className="font-mono-code text-xs mb-4 flex items-center gap-2">
                <span className="text-rose-500 font-bold">04</span>
                <span className="text-stone-400">// Project</span>
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight tracking-tight mb-8 crimson-glow">
                Things I&apos;ve built
              </h2>

              <div className="flex flex-wrap items-center gap-2.5 mb-10 font-mono-code text-xs">
                {["All", "Web", "Mobile", "Small builds"].map((tab) => {
                  const active = workFilter === tab;
                  return (
                    <button
                      key={tab}
                      onClick={() => handleFilterChange(tab)}
                      className={`px-4 py-2 rounded-full border transition-all ${
                        active
                          ? "bg-rose-600 text-white border-rose-500 font-bold shadow-[0_0_24px_rgba(225,29,72,0.45)]"
                          : darkMode
                          ? "border-rose-500/25 bg-[#100609]/80 text-stone-300 hover:text-white"
                          : "border-rose-200 bg-white text-stone-700 hover:text-black"
                      }`}
                    >
                      {tab}
                      <sup className="ml-1 text-[10px]">{filterCounts[tab]}</sup>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6">
                  <ProjectCardDeck
                    projects={filteredProjects}
                    activeIndex={safeIndex}
                    onNext={handleNextProject}
                    onPrev={handlePrevProject}
                    onSelect={(idx) => setActiveProjectIndex(idx)}
                    dark={darkMode}
                  />
                </div>

                <div
                  className={`lg:col-span-6 rounded-2xl border p-6 sm:p-8 space-y-5 backdrop-blur-md ${
                    darkMode
                      ? "border-rose-500/30 bg-[#100609]/80"
                      : "border-rose-200 bg-white/90"
                  }`}
                >
                  <div className="flex items-baseline gap-2 font-mono-code">
                    <span className="font-display font-bold text-5xl text-rose-500">
                      {String(safeIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="text-xs text-stone-400">
                      / {String(filteredProjects.length).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="font-mono-code text-[11px] text-rose-400">{currentProject.meta}</p>

                  <h3 className="font-display font-bold text-2xl sm:text-3xl">{currentProject.title}</h3>

                  <p className={`text-sm leading-relaxed ${darkMode ? "text-stone-300" : "text-stone-700"}`}>
                    {currentProject.description}
                  </p>

                  <div className="pt-2">
                    <a
                      href={currentProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-600/20 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/40 font-mono-code text-xs font-bold transition-all"
                    >
                      <span>Source on GitHub</span>
                      <Icon name="arrowUpRight" className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="pt-4 border-t border-rose-500/20 space-y-3">
                    <div className="flex items-center gap-1.5 max-w-xs">
                      {filteredProjects.map((proj, idx) => (
                        <button
                          key={proj.id}
                          onClick={() => setActiveProjectIndex(idx)}
                          aria-label={`View ${proj.title}`}
                          className={`h-1.5 flex-1 rounded-full transition-all ${
                            idx === safeIndex
                              ? "bg-rose-500"
                              : darkMode
                              ? "bg-rose-950 hover:bg-rose-800"
                              : "bg-rose-200 hover:bg-rose-300"
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center justify-between max-w-xs font-mono-code">
                      <p className="text-[11px] text-stone-400">
                        Swipe deck or click to deal
                      </p>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={handlePrevProject}
                          aria-label="Previous project"
                          className={`p-1.5 rounded-full border ${
                            darkMode
                              ? "border-rose-500/35 hover:border-rose-400"
                              : "border-rose-300 hover:border-rose-600"
                          }`}
                        >
                          <Icon name="chevronLeft" className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={handleNextProject}
                          aria-label="Next project"
                          className={`p-1.5 rounded-full border ${
                            darkMode
                              ? "border-rose-500/35 hover:border-rose-400"
                              : "border-rose-300 hover:border-rose-600"
                          }`}
                        >
                          <Icon name="chevronRight" className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <GitHubContributionsCard dark={darkMode} />
            </section>

            {/* ================= 05 JOURNEY & CERTIFICATES SECTION ================= */}
            <section
              id="journey"
              className={`py-20 sm:py-28 border-t scroll-mt-16 ${
                darkMode ? "border-rose-500/20" : "border-rose-200"
              }`}
            >
              <div className="font-mono-code text-xs mb-4 flex items-center gap-2">
                <span className="text-rose-500 font-bold">05</span>
                <span className="text-stone-400">// Journey</span>
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight tracking-tight mb-12 crimson-glow">
                So far
              </h2>

              <div
                className={`rounded-2xl border divide-y backdrop-blur-md ${
                  darkMode
                    ? "border-rose-500/25 bg-[#100609]/75 divide-rose-500/15"
                    : "border-rose-200 bg-white/85 divide-rose-200"
                }`}
              >
                {JOURNEY_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
                  >
                    <div className="md:col-span-3 font-mono-code text-xs font-bold text-rose-400">[{item.period}]</div>
                    <div className="md:col-span-9 space-y-1.5">
                      <h3 className="font-display font-bold text-2xl">{item.title}</h3>
                      <p className="font-mono-code text-xs text-rose-400/90">{item.org}</p>
                      <p
                        className={`text-sm leading-relaxed pt-1 max-w-2xl ${
                          darkMode ? "text-stone-300" : "text-stone-700"
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-14 space-y-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-mono-code text-[11px] uppercase tracking-widest text-rose-400">
                      Immersion Log
                    </p>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl">
                      Field Notes &amp; Observations
                    </h3>
                  </div>
                  <span className="font-mono-code text-[11px] text-stone-400">
                    Handwritten journal · 2 entries
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      src: "/images/journey/notes-jairosoft.jpg",
                      company: "Jairosoft, Inc.",
                      date: "November 25, 2026",
                      summary: "Bubble no-code prototyping, Agile teams, Sitecore-certified architects & QA.",
                    },
                    {
                      src: "/images/journey/notes-pldt-vitro.jpg",
                      company: "PLDT VITRO, Inc.",
                      date: "November 26, 2026",
                      summary: "NFV reference architecture, PACU cooling, redundancy & Novec 1230 fire suppression.",
                    },
                  ].map((note) => (
                    <figure
                      key={note.src}
                      className={`group rounded-2xl border overflow-hidden backdrop-blur-md ${
                        darkMode
                          ? "border-rose-500/25 bg-[#100609]/80"
                          : "border-rose-200 bg-white/90"
                      }`}
                    >
                      <div className="aspect-[3/4] w-full overflow-hidden bg-black/40">
                        <img
                          src={note.src}
                          alt={`${note.company} field notes`}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      </div>
                      <figcaption className="p-5 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-display text-base font-bold">{note.company}</p>
                          <span className="font-mono-code text-[10px] text-rose-400">{note.date}</span>
                        </div>
                        <p className={`text-xs leading-relaxed ${darkMode ? "text-stone-400" : "text-stone-600"}`}>
                          {note.summary}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              <div className="pt-16 space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-2xl sm:text-3xl">Certificates</h3>

                  <div className="flex items-center gap-3 font-mono-code text-xs">
                    <span className="text-stone-400">
                      {String(certStartIndex + 1).padStart(2, "0")}–
                      {String(Math.min(certStartIndex + 3, CERTIFICATES_LIST.length)).padStart(2, "0")}{" "}
                      / {String(CERTIFICATES_LIST.length).padStart(2, "0")}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={handlePrevCerts}
                        aria-label="Previous certificates"
                        className={`w-8 h-8 flex items-center justify-center rounded-full border ${
                          darkMode
                            ? "border-rose-500/35 hover:border-rose-400"
                            : "border-rose-300 hover:border-rose-600"
                        }`}
                      >
                        <Icon name="chevronLeft" className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={handleNextCerts}
                        aria-label="Next certificates"
                        className={`w-8 h-8 flex items-center justify-center rounded-full border ${
                          darkMode
                            ? "border-rose-500/35 hover:border-rose-400"
                            : "border-rose-300 hover:border-rose-600"
                        }`}
                      >
                        <Icon name="chevronRight" className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {visibleCertificates.map((cert) => (
                    <div
                      key={cert.id}
                      onClick={() => setSelectedCert(cert)}
                      className={`cursor-pointer group rounded-2xl border p-4 flex flex-col justify-between space-y-4 backdrop-blur-md transition-all ${
                        darkMode
                          ? "border-rose-500/25 bg-[#100609]/80 hover:border-rose-500"
                          : "border-rose-200 bg-white/90 hover:border-rose-600"
                      }`}
                    >
                      {cert.style === "claude" ? (
                        <div className="aspect-[4/3] w-full rounded-xl bg-gradient-to-br from-rose-700 to-amber-900 p-5 flex items-center justify-center relative overflow-hidden">
                          <div className="w-36 h-36 rounded-full bg-black/95 text-rose-100 p-4 flex flex-col items-center justify-center text-center shadow-lg border border-rose-400/50">
                            <span className="font-mono-code text-[7px] uppercase tracking-widest text-amber-400">
                              COURSE COMPLETION BADGE
                            </span>
                            <p className="font-display font-bold text-xs leading-tight mt-1.5">{cert.title}</p>
                            <span className="font-mono-code text-[8px] mt-1.5 text-rose-400">Kenth Repono</span>
                          </div>
                          <span className="absolute bottom-2.5 left-3 font-mono-code text-[9px] text-white font-semibold">
                            * Claude Academy
                          </span>
                          <span className="absolute bottom-2.5 right-3 font-mono-code text-[8px] text-rose-100">
                            DEC 2026
                          </span>
                        </div>
                      ) : (
                        <div
                          className={`aspect-[4/3] w-full rounded-xl p-5 flex flex-col justify-between relative overflow-hidden border ${
                            darkMode
                              ? "bg-[#070506] border-rose-500/25 text-stone-100"
                              : "bg-rose-50/70 border-rose-200 text-stone-900"
                          }`}
                        >
                          <div className="flex justify-between items-start font-mono-code">
                            <span className="text-[8px] font-bold uppercase tracking-wider text-rose-400">
                              {cert.issuer}
                            </span>
                            <Icon name="shieldCheck" className="w-4 h-4 text-rose-500" />
                          </div>
                          <div className="text-center space-y-1 my-auto px-2">
                            <p className="text-[8px] text-stone-400">
                              This certificate is awarded to
                            </p>
                            <p className="font-display font-bold text-sm">Kenth Repono</p>
                            <p className="text-[8px] text-stone-400">
                              for successfully completing
                            </p>
                            <p className="font-semibold text-xs text-rose-400">{cert.title}</p>
                          </div>
                          <div className="flex justify-between items-end font-mono-code text-[8px] text-stone-400">
                            <span>Verified Credential</span>
                            <span>{cert.date}</span>
                          </div>
                        </div>
                      )}

                      <div className="space-y-2">
                        <div className="flex items-center justify-between font-mono-code text-[11px]">
                          <span className="text-stone-400">{cert.type}</span>
                          <span className="text-rose-400">{cert.date}</span>
                        </div>
                        <h4 className="font-display font-bold text-lg group-hover:text-rose-400 transition-colors">
                          {cert.title}
                        </h4>
                        <p className="font-mono-code text-[11px] text-stone-400">{cert.issuer}</p>
                        <p
                          className={`text-xs leading-relaxed ${
                            darkMode ? "text-stone-300" : "text-stone-700"
                          }`}
                        >
                          {cert.description}
                        </p>
                      </div>

                      <div className="pt-1">
                        <span className="inline-flex items-center gap-1.5 font-mono-code text-xs text-rose-400 font-bold">
                          <span>View {cert.type.toLowerCase()}</span>
                          <Icon name="arrowUpRight" className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ================= 06 FIELD TRIP — DAVAO DAY TOUR SECTION ================= */}
            <section
              id="field-trip"
              className={`py-20 sm:py-28 border-t scroll-mt-16 ${
                darkMode ? "border-rose-500/20" : "border-rose-200"
              }`}
            >
              <div className="font-mono-code text-xs mb-4 flex items-center gap-2">
                <span className="text-rose-500 font-bold">06</span>
                <span className="text-stone-400">// Field trip &amp; Tour Photos</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-10">
                <h2 className="md:col-span-6 font-display font-bold text-3xl sm:text-5xl leading-tight tracking-tight crimson-glow">
                  Davao Day Tour
                </h2>
                <p
                  className={`md:col-span-6 text-sm leading-relaxed ${
                    darkMode ? "text-stone-300" : "text-stone-700"
                  }`}
                >
                  One day, two tech companies. Our BSIT class left the classroom to see how software
                  gets built at Jairosoft and how the infrastructure behind it runs inside the VITRO
                  data center.
                </p>
              </div>

              <div
                className={`grid grid-cols-1 sm:grid-cols-3 rounded-2xl border divide-y sm:divide-y-0 sm:divide-x backdrop-blur-md ${
                  darkMode
                    ? "border-rose-500/25 bg-[#100609]/75 divide-rose-500/15"
                    : "border-rose-200 bg-white/85 divide-rose-200"
                }`}
              >
                <div className="p-5">
                  <p className="font-mono-code text-[10px] mb-1 text-rose-400">Where</p>
                  <p className="text-xs sm:text-sm font-medium">Davao City, Philippines</p>
                </div>
                <div className="p-5">
                  <p className="font-mono-code text-[10px] mb-1 text-rose-400">When</p>
                  <p className="text-xs sm:text-sm font-medium">November 25, 2026 · 1 day</p>
                </div>
                <div className="p-5">
                  <p className="font-mono-code text-[10px] mb-1 text-rose-400">With</p>
                  <p className="text-xs sm:text-sm font-medium">BSIT · Holy Cross of Davao College</p>
                </div>
              </div>

              <div className="py-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { value: "1", label: "Day" },
                  { value: "2", label: "Companies" },
                  { value: "47", label: "Students" },
                  { value: "9.5", label: "Hours" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className={`p-5 rounded-2xl border backdrop-blur-md ${
                      darkMode
                        ? "border-rose-500/25 bg-[#100609]/75"
                        : "border-rose-200 bg-white/85"
                    }`}
                  >
                    <div className="font-display font-bold text-3xl sm:text-4xl text-rose-500">{stat.value}</div>
                    <div className="font-mono-code text-[11px] mt-1 text-stone-400">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div
                  className={`lg:col-span-4 lg:sticky lg:top-20 rounded-2xl border p-6 space-y-5 backdrop-blur-md ${
                    darkMode
                      ? "border-rose-500/30 bg-[#100609]/85"
                      : "border-rose-200 bg-white/90"
                  }`}
                >
                  <div>
                    <div className="flex items-baseline gap-2 font-mono-code">
                      <span className="font-display font-bold text-4xl text-rose-500">
                        {FIELD_TRIP_STOPS[activeStopIndex].num}
                      </span>
                      <span className="text-xs text-stone-400">/ 04</span>
                    </div>
                    <p className="text-sm font-semibold mt-1">
                      {FIELD_TRIP_STOPS[activeStopIndex].label}
                    </p>
                    <div className="mt-3 w-12 h-[2px] bg-rose-500" />
                  </div>

                  <div className="space-y-3 font-mono-code text-xs">
                    {FIELD_TRIP_STOPS.map((stop, idx) => {
                      const isCurrent = idx === activeStopIndex;
                      return (
                        <button
                          key={stop.num}
                          onClick={() => {
                            setActiveStopIndex(idx);
                            const el = document.getElementById(`tour-stop-${stop.num}`);
                            if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                          }}
                          className="w-full text-left flex items-center gap-4 py-1 group"
                        >
                          <span
                            className={`w-16 shrink-0 ${
                              isCurrent ? "text-amber-400 font-bold" : "text-stone-500"
                            }`}
                          >
                            {stop.time}
                          </span>
                          <span
                            className={`${
                              isCurrent
                                ? "font-bold text-rose-400"
                                : "opacity-75 group-hover:text-rose-400"
                            } transition-colors`}
                          >
                            {stop.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-12">
                  {FIELD_TRIP_STOPS.map((stop, idx) => (
                    <article
                      key={stop.num}
                      id={`tour-stop-${stop.num}`}
                      onMouseEnter={() => setActiveStopIndex(idx)}
                      className={`rounded-2xl border overflow-hidden backdrop-blur-md ${
                        darkMode
                          ? "border-rose-500/30 bg-[#100609]/80"
                          : "border-rose-200 bg-white/90"
                      }`}
                    >
                      <div
                        className={`relative aspect-[16/9] w-full overflow-hidden ${
                          stop.visual === "hcdc"
                            ? "bg-gradient-to-br from-rose-950 via-[#100609] to-stone-950"
                            : stop.visual === "jairosoft"
                            ? "bg-gradient-to-br from-red-950 via-rose-950 to-black"
                            : stop.visual === "lunch"
                            ? "bg-gradient-to-br from-amber-950 via-rose-950 to-black"
                            : "bg-gradient-to-br from-rose-950 via-black to-red-950"
                        } flex flex-col justify-between text-rose-50 border-b border-rose-500/25`}
                      >
                        {tourPhotos[stop.num] ? (
                          <img
                            src={tourPhotos[stop.num]}
                            alt={`${stop.title} — Davao Day Tour`}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                        ) : (
                          <svg
                            viewBox="0 0 800 450"
                            className="absolute inset-0 w-full h-full opacity-45 pointer-events-none"
                            preserveAspectRatio="xMidYMid slice"
                          >
                            <defs>
                              <pattern
                                id={`tour-grid-${stop.num}`}
                                width="40"
                                height="40"
                                patternUnits="userSpaceOnUse"
                              >
                                <path
                                  d="M 40 0 L 0 0 0 40"
                                  fill="none"
                                  stroke="#e11d48"
                                  strokeWidth="0.6"
                                  strokeOpacity="0.35"
                                />
                              </pattern>
                            </defs>
                            <rect width="800" height="450" fill={`url(#tour-grid-${stop.num})`} />
                            {stop.visual === "hcdc" && (
                              <g stroke="#fb7185" strokeWidth="1.5" fill="none">
                                <rect x="220" y="95" width="360" height="270" rx="8" />
                                <line x1="400" y1="135" x2="400" y2="235" stroke="#fbbf24" strokeWidth="3" />
                                <line x1="365" y1="170" x2="435" y2="170" stroke="#fbbf24" strokeWidth="3" />
                                <rect x="260" y="265" width="280" height="100" strokeOpacity="0.5" />
                              </g>
                            )}
                            {stop.visual === "jairosoft" && (
                              <g stroke="#fb7185" strokeWidth="1.5" fill="none">
                                <rect x="190" y="80" width="420" height="290" rx="10" />
                                <line x1="190" y1="150" x2="610" y2="150" strokeOpacity="0.5" />
                                <line x1="190" y1="220" x2="610" y2="220" strokeOpacity="0.5" />
                                <line x1="190" y1="290" x2="610" y2="290" strokeOpacity="0.5" />
                                <circle cx="400" cy="225" r="70" stroke="#fbbf24" strokeDasharray="6 4" />
                              </g>
                            )}
                            {stop.visual === "lunch" && (
                              <g stroke="#fb7185" strokeWidth="1.5" fill="none">
                                <ellipse cx="400" cy="245" rx="220" ry="90" />
                                <circle cx="310" cy="230" r="24" stroke="#fbbf24" />
                                <circle cx="400" cy="245" r="28" stroke="#fbbf24" />
                                <circle cx="490" cy="230" r="24" stroke="#fbbf24" />
                              </g>
                            )}
                            {stop.visual === "vitro" && (
                              <g stroke="#fb7185" strokeWidth="1.5" fill="none">
                                {[180, 290, 400, 510].map((xPos) => (
                                  <g key={xPos}>
                                    <rect x={xPos} y="95" width="90" height="265" rx="6" />
                                    <line x1={xPos + 15} y1="130" x2={xPos + 75} y2="130" stroke="#fbbf24" />
                                    <line x1={xPos + 15} y1="160" x2={xPos + 75} y2="160" />
                                    <line x1={xPos + 15} y1="190" x2={xPos + 75} y2="190" stroke="#fbbf24" />
                                    <line x1={xPos + 15} y1="220" x2={xPos + 75} y2="220" />
                                  </g>
                                ))}
                              </g>
                            )}
                          </svg>
                        )}

                        <div className="relative z-10 p-6 flex flex-col justify-between h-full bg-gradient-to-t from-black/80 via-black/25 to-black/60">
                          <div className="flex flex-wrap justify-between items-start gap-2 font-mono-code text-[10px]">
                            <span className="px-3 py-1 rounded-full bg-black/75 border border-rose-500/40">
                              Stop {stop.num} · {stop.venue}
                            </span>
                            <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-600/25 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-400/50 transition-colors">
                              <Icon name="camera" className="w-3 h-3" />
                              <span>{tourPhotos[stop.num] ? "Replace Photo" : "Add Tour Photo"}</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleTourPhotoUpload(stop.num, e)}
                                className="hidden"
                              />
                            </label>
                          </div>

                          {!tourPhotos[stop.num] && (
                            <div className="my-auto text-center space-y-1">
                              <p className="font-mono-code text-[11px] uppercase tracking-widest text-rose-400">
                                {stop.venue}
                              </p>
                              <h4 className="font-display font-bold text-2xl sm:text-3xl crimson-glow">
                                {stop.title}
                              </h4>
                            </div>
                          )}

                          <div className="flex items-center justify-between font-mono-code">
                            <span className="inline-block px-3 py-1 rounded-full bg-black/85 border border-rose-500/40 text-[11px] text-amber-400">
                              {stop.time}
                            </span>
                            <span className="text-[10px] text-rose-200/80">Nov 25, 2026</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6">
                        <div className="sm:col-span-5 space-y-2.5">
                          <p className="font-mono-code text-[11px] text-rose-400">{stop.venue}</p>
                          <h3 className="font-display font-bold text-xl">{stop.title}</h3>
                          <ul className="font-mono-code text-[11px] space-y-1 pt-1 text-stone-400">
                            {stop.bullets.map((b) => (
                              <li key={b}>— {b}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="sm:col-span-7">
                          <p
                            className={`text-sm leading-relaxed ${
                              darkMode ? "text-stone-300" : "text-stone-700"
                            }`}
                          >
                            {stop.description}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div className="mt-16 pt-12 border-t border-rose-500/20 space-y-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-mono-code text-[11px] uppercase tracking-widest text-rose-400">
                      Field Archive
                    </p>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl">Davao Tour Photos</h3>
                  </div>
                  <span className="font-mono-code text-[11px] text-stone-400">
                    Nov 25, 2026 · 4 photos
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {[
                    {
                      src: "/images/tour/jairosoft-jit.jpg",
                      title: "Jairosoft, Inc. (JIT)",
                      caption: "Stop 02 · Morning company visit",
                    },
                    {
                      src: "/images/tour/lunch-buffet101.jpg",
                      title: "Buffet 101, SM Lanang",
                      caption: "Stop 03 · Lunch break with classmates",
                    },
                    {
                      src: "/images/tour/pldt-innolab.jpg",
                      title: "PLDT InnoLab",
                      caption: "Stop 04 · Industry presentation",
                    },
                    {
                      src: "/images/tour/vitro-davao.jpg",
                      title: "VITRO Davao · ePLDT",
                      caption: "Stop 04 · Hyperscale data center tour",
                    },
                  ].map((photo) => (
                    <figure
                      key={photo.src}
                      className={`group rounded-2xl border overflow-hidden backdrop-blur-md ${
                        darkMode
                          ? "border-rose-500/25 bg-[#100609]/75"
                          : "border-rose-200 bg-white/85"
                      }`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-black/50">
                        <img
                          src={photo.src}
                          alt={photo.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <figcaption className="p-4 space-y-1">
                        <p className="font-display text-sm font-bold">{photo.title}</p>
                        <p className="font-mono-code text-[10px] text-rose-400">{photo.caption}</p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              <div className="mt-16 pt-12 border-t border-rose-500/20 space-y-10">
                <h3 className="font-display font-bold text-2xl sm:text-3xl">What I took home</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {TAKEAWAYS.map((item) => (
                    <div
                      key={item.num}
                      className={`p-5 rounded-2xl border space-y-2 backdrop-blur-md ${
                        darkMode
                          ? "border-rose-500/25 bg-[#100609]/75"
                          : "border-rose-200 bg-white/85"
                      }`}
                    >
                      <span className="font-mono-code text-[11px] text-rose-500 font-bold">[{item.num}]</span>
                      <h4 className="font-display text-sm font-bold">{item.title}</h4>
                      <p
                        className={`text-xs leading-relaxed ${
                          darkMode ? "text-stone-400" : "text-stone-600"
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                <blockquote
                  className={`rounded-2xl border-l-4 border-rose-500 p-6 sm:p-8 max-w-2xl space-y-2 backdrop-blur-md ${
                    darkMode ? "bg-[#100609]/80" : "bg-white/90 shadow-sm"
                  }`}
                >
                  <p className="font-display font-bold text-xl sm:text-2xl leading-snug">
                    “The trip didn&apos;t just show me where tech is going – it showed me where I fit
                    in it.”
                  </p>
                  <footer className="font-mono-code text-[11px] text-rose-400">
                    — Personal reflection, Davao Day Tour
                  </footer>
                </blockquote>
              </div>
            </section>

            {/* ================= 07 CONTACT SECTION ================= */}
            <section
              id="contact"
              className={`py-20 sm:py-28 border-t scroll-mt-16 ${
                darkMode ? "border-rose-500/20" : "border-rose-200"
              }`}
            >
              <div className="font-mono-code text-xs mb-4 flex items-center gap-2">
                <span className="text-rose-500 font-bold">07</span>
                <span className="text-stone-400">// Contact</span>
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight tracking-tight max-w-2xl mb-12 crimson-glow">
                Have an internship opening or a small project?{" "}
                <span className="text-rose-500">Write to me</span>
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div
                  className={`lg:col-span-5 rounded-2xl border p-6 sm:p-8 divide-y backdrop-blur-md ${
                    darkMode
                      ? "border-rose-500/25 bg-[#100609]/75 divide-rose-500/15"
                      : "border-rose-200 bg-white/85 divide-rose-200"
                  }`}
                >
                  <div className="py-3.5 grid grid-cols-12 gap-3 items-center text-xs">
                    <span className="col-span-4 font-mono-code text-stone-400">Email</span>
                    <a
                      href="mailto:kenth.repono@gmail.com"
                      className="col-span-8 underline decoration-rose-500 underline-offset-4 hover:text-rose-400 truncate"
                    >
                      kenth.repono@gmail.com
                    </a>
                  </div>

                  <div className="py-3.5 grid grid-cols-12 gap-3 items-center text-xs">
                    <span className="col-span-4 font-mono-code text-stone-400">School email</span>
                    <a
                      href="mailto:kenth.repono@hcdc.edu.ph"
                      className="col-span-8 underline decoration-rose-500 underline-offset-4 hover:text-rose-400 truncate"
                    >
                      kenth.repono@hcdc.edu.ph
                    </a>
                  </div>

                  <div className="py-3.5 grid grid-cols-12 gap-3 items-center text-xs">
                    <span className="col-span-4 font-mono-code text-stone-400">GitHub</span>
                    <a
                      href="https://github.com/kenthpatrickrepono-max"
                      target="_blank"
                      rel="noreferrer"
                      className="col-span-8 underline decoration-rose-500 underline-offset-4 hover:text-rose-400"
                    >
                      @kenthpatrickrepono-max
                    </a>
                  </div>

                  <div className="py-3.5 grid grid-cols-12 gap-3 items-start text-xs">
                    <span className="col-span-4 font-mono-code text-stone-400">School</span>
                    <span className="col-span-8">Holy Cross of Davao College · BSIT</span>
                  </div>

                  <div className="py-3.5 grid grid-cols-12 gap-3 items-start text-xs">
                    <span className="col-span-4 font-mono-code text-stone-400">Location</span>
                    <span className="col-span-8">Davao City, Philippines</span>
                  </div>

                  <div className="py-3.5 grid grid-cols-12 gap-3 items-start text-xs">
                    <span className="col-span-4 font-mono-code text-stone-400">Open to</span>
                    <span className="col-span-8 text-rose-400 font-medium">
                      Internships and freelance work
                    </span>
                  </div>
                </div>

                <form
                  onSubmit={handleSendMessage}
                  className={`lg:col-span-7 rounded-2xl border p-6 sm:p-8 space-y-6 backdrop-blur-md ${
                    darkMode
                      ? "border-rose-500/30 bg-[#100609]/80"
                      : "border-rose-200 bg-white/90"
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block font-mono-code text-[11px] text-stone-400">Name</label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className={`w-full bg-transparent border-b py-2 text-sm outline-none transition-colors ${
                          darkMode
                            ? "border-rose-500/30 focus:border-rose-500"
                            : "border-rose-300 focus:border-rose-600"
                        }`}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block font-mono-code text-[11px] text-stone-400">Email</label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className={`w-full bg-transparent border-b py-2 text-sm outline-none transition-colors ${
                          darkMode
                            ? "border-rose-500/30 focus:border-rose-500"
                            : "border-rose-300 focus:border-rose-600"
                        }`}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block font-mono-code text-[11px] text-stone-400">Subject</label>
                    <input
                      type="text"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      className={`w-full bg-transparent border-b py-2 text-sm outline-none transition-colors ${
                        darkMode
                          ? "border-rose-500/30 focus:border-rose-500"
                          : "border-rose-300 focus:border-rose-600"
                      }`}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block font-mono-code text-[11px] text-stone-400">Message</label>
                    <textarea
                      rows={4}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className={`w-full bg-transparent border-b py-2 text-sm outline-none resize-none transition-colors ${
                        darkMode
                          ? "border-rose-500/30 focus:border-rose-500"
                          : "border-rose-300 focus:border-rose-600"
                      }`}
                    />
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs transition-all shadow-[0_0_24px_rgba(225,29,72,0.4)]"
                    >
                      <span>Send message</span>
                      <span>→</span>
                    </button>
                    <p className="font-mono-code text-[10px] text-stone-400">
                      Opens your email app with this message filled in
                    </p>
                  </div>
                </form>
              </div>
            </section>
          </main>

          {/* ================= FOOTER ================= */}
          <footer
            className={`relative z-10 border-t py-8 font-mono-code text-[11px] ${
              darkMode
                ? "border-rose-500/20 text-stone-400"
                : "border-rose-200 text-stone-600"
            }`}
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <BlueprintLogo size="sm" dark={darkMode} />
                <span className={`font-display font-bold text-sm ${darkMode ? "text-white" : "text-stone-900"}`}>
                  Kenth Repono
                </span>
              </div>
              <span>© 2026 · Davao City · Crimson Dark Agency Edition</span>
              <button
                onClick={() => scrollToSection("hero")}
                className="hover:text-rose-400 transition-colors"
              >
                Back to top ↑
              </button>
            </div>
          </footer>

          {/* ================= CERTIFICATE INSPECTION MODAL ================= */}
          {selectedCert && (
            <div
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setSelectedCert(null)}
            >
              <div
                className={`w-full max-w-lg rounded-2xl border p-6 sm:p-8 space-y-5 shadow-[0_0_50px_rgba(225,29,72,0.28)] ${
                  darkMode
                    ? "border-rose-500/45 bg-[#100609] text-stone-100"
                    : "border-rose-300 bg-white text-stone-900"
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono-code text-[11px] text-rose-400">
                      {selectedCert.type} · {selectedCert.date}
                    </span>
                    <h3 className="font-display font-bold text-2xl mt-1">{selectedCert.title}</h3>
                  </div>
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="p-2 rounded-full border border-rose-500/35 hover:border-rose-400"
                  >
                    <Icon name="x" className="w-4 h-4" />
                  </button>
                </div>

                <div
                  className={`p-6 rounded-xl border text-center space-y-2 ${
                    darkMode
                      ? "bg-[#070506] border-rose-500/25"
                      : "bg-rose-50/70 border-rose-200"
                  }`}
                >
                  <p className="font-mono-code text-[10px] uppercase tracking-widest text-rose-400">
                    {selectedCert.issuer}
                  </p>
                  <p className="text-xs text-stone-400">Awarded to</p>
                  <p className="font-display font-bold text-2xl">Kenth Repono</p>
                  <p className="text-xs text-stone-300 max-w-sm mx-auto pt-1">
                    {selectedCert.description}
                  </p>
                  <p className="font-mono-code text-[10px] text-amber-400 pt-3">Issued {selectedCert.date}</p>
                </div>
              </div>
            </div>
          )}

          {/* ================= FULL CV / RÉSUMÉ MODAL ================= */}
          {showResumeModal && (
            <div
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
              onClick={() => setShowResumeModal(false)}
            >
              <div
                className={`w-full max-w-3xl my-8 rounded-2xl border p-6 sm:p-10 space-y-6 shadow-[0_0_60px_rgba(225,29,72,0.3)] max-h-[88vh] overflow-y-auto ${
                  darkMode
                    ? "border-rose-500/45 bg-[#100609] text-stone-100"
                    : "border-rose-300 bg-white text-stone-900"
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-rose-500/25">
                  <div>
                    <span className="font-mono-code text-[11px] uppercase tracking-widest text-rose-400">
                      CURRICULUM VITAE // 2026
                    </span>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl mt-1">{RESUME_DATA.fullName}</h3>
                    <p className="text-xs text-rose-400 mt-0.5">{RESUME_DATA.role}</p>
                    <p className="font-mono-code text-[11px] text-stone-400 mt-1">
                      {RESUME_DATA.location} · {RESUME_DATA.email} · {RESUME_DATA.github}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleDownloadResumeTxt}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs"
                    >
                      <Icon name="download" className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-rose-500/40 hover:border-rose-400 text-xs"
                    >
                      <Icon name="printer" className="w-3.5 h-3.5" />
                      <span>Print</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowResumeModal(false)}
                      aria-label="Close résumé"
                      className="p-2 rounded-full border border-rose-500/35 hover:border-rose-400"
                    >
                      <Icon name="x" className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono-code text-xs font-bold text-rose-400">&gt; PROFILE SUMMARY</h4>
                  <p className="text-xs sm:text-sm leading-relaxed opacity-90">{RESUME_DATA.summary}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-mono-code text-xs font-bold text-rose-400">&gt; EDUCATION</h4>
                  {RESUME_DATA.education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="p-4 rounded-xl border border-rose-500/25 bg-rose-950/15 space-y-1"
                    >
                      <div className="flex flex-wrap justify-between gap-2 text-xs font-bold">
                        <span>{edu.degree}</span>
                        <span className="font-mono-code text-amber-400">{edu.period}</span>
                      </div>
                      <p className="text-xs text-rose-400">{edu.institution}</p>
                      <p className="text-xs opacity-80 pt-1">{edu.details}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <h4 className="font-mono-code text-xs font-bold text-rose-400">
                    &gt; EXPERIENCE &amp; DAVAO DAY TOUR IMMERSION
                  </h4>
                  {RESUME_DATA.experience.map((exp) => (
                    <div
                      key={exp.role}
                      className="p-4 rounded-xl border border-rose-500/25 bg-rose-950/15 space-y-1.5"
                    >
                      <div className="flex flex-wrap justify-between gap-2 text-xs font-bold">
                        <span>{exp.role}</span>
                        <span className="font-mono-code text-amber-400">{exp.period}</span>
                      </div>
                      <p className="text-xs text-rose-400">{exp.company}</p>
                      <ul className="text-xs space-y-1 opacity-85 pt-1">
                        {exp.bullets.map((b) => (
                          <li key={b}>• {b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-rose-500/25 bg-rose-950/15 space-y-2">
                    <h4 className="font-mono-code text-xs font-bold text-rose-400">&gt; TECHNICAL SKILLS</h4>
                    <ul className="text-xs space-y-1 opacity-85">
                      {SKILLS_LIST.map((s) => (
                        <li key={s.num}>
                          <strong className="text-rose-300">{s.category}:</strong> {s.tools}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl border border-rose-500/25 bg-rose-950/15 space-y-2">
                    <h4 className="font-mono-code text-xs font-bold text-rose-400">&gt; KEY PROJECTS &amp; CERTS</h4>
                    <ul className="text-xs space-y-1 opacity-85">
                      {PROJECTS.slice(0, 4).map((p) => (
                        <li key={p.id}>
                          <strong className="text-rose-300">{p.title}</strong> — {p.filter}
                        </li>
                      ))}
                      {CERTIFICATES_LIST.slice(0, 3).map((c) => (
                        <li key={c.id}>
                          <strong className="text-amber-300">Cert:</strong> {c.title} ({c.date})
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      );
    }

    