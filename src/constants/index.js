import {
  mobile,
  backend,
  web,
  fullstack,
  javascript,
  java,
  html,
  reactjs,
  tailwind,
  postgresql,
  otu,
  rhhs,
  wonderland,
  mackenziehealth,
  staples,
  google,
  whmis,
  aws,
  python,
  cplusplus,
  typescript,
  sunnifyimage,
  knifethrowimage,
  pythonanalysis,
  password_generator,
  powershell,
  cisco,
  connectwise,
  virtualbox,
  kalilinux,
  wireshark,
  nmap,
  metasploit,
  johntheripper,
  hydra,
  aircrackng,
  photoshop,
  premiere,
  cinema4d,
  blender,
  financialflowimage,
  enterpriseapitester,
  github,
  mongodb,
  docker,
  vibesocialmedia,
} from "../assets";

const services = [
  {
    title: "Software Developer",
    icon: fullstack,
  },
  {
    title: "Systems Infrastructure",
    icon: backend,
  },
  {
    title: "Cloud Automation",
    icon: mobile,
  },
  {
    title: "Workflows",
    icon: web,
  },
];

const education = [
  {
    title: "Bachelor of Technology in CSE (B.Tech)",
    company_name: "Himachal Pradesh Tech University, Hamirpur",
    icon: otu,
    iconBg: "#fff",
    date: "2020 - 2024",
    points: [
      "Courses undertaken: Data Structures and Algorithms, OOP, REST API, Software Design, Python Data Analysis, Mathematics, Computer Architecture, Operating Systems, PostgreSQL.",
    ],
  },
  {
    title: "Govt. Sen. Sec. School Sullah",
    company_name: "Himachal Pradesh Board Of School Education",
    icon: rhhs,
    iconBg: "#fff",
    date: "2018-2020",
    points: [
      "District Scholar",
      "12th Grade: 93%",

    ],
  },
  {
    title: "High School",
    company_name: "Himachal Pradesh Board Of School Education",
    icon: rhhs,
    iconBg: "#fff",
    date: "2017-2018",
    points: [
      "",
      "12th Grade: 90%",

    ],
  },
];

const technologies = [
  {
    name: "Java",
    icon: java,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "C++",
    icon: cplusplus,
  },
  {
    name: "Powershell",
    icon: powershell,
  },
  {
    name: "Kali Linux",
    icon: kalilinux,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "PostGreSQL",
    icon: postgresql,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "React Native (Expo)",
    icon: mobile,
  },
  {
    name: "React Native CLI",
    icon: mobile,
  },
  {
    name: "Typescript",
    icon: typescript,
  },
  {
    name: "AWS (Lambda & ECS)",
    icon: aws,
  },
];

const itTools = [
  {
    name: "Powershell",
    icon: powershell,
  },
  {
    name: "Cisco",
    icon: cisco,
  },
  {
    name: "ConnectWise",
    icon: connectwise,
  },
  {
    name: "VirtualBox",
    icon: virtualbox,
  },
  {
    name: "AWS ECS",
    icon: aws,
  },
  {
    name: "GitHub Actions",
    icon: github,
  },
  {
    name: "Docker",
    icon: docker,
  },
  {
    name: "Expo CLI",
    icon: mobile,
  },
];

const cybersecurityTools = [
  {
    name: "Kali Linux",
    icon: kalilinux,
  },
  {
    name: "Wireshark",
    icon: wireshark,
  },
  {
    name: "Nmap",
    icon: nmap,
  },
  {
    name: "Metasploit",
    icon: metasploit,
  },
  {
    name: "John the Ripper",
    icon: johntheripper,
  },
  {
    name: "Hydra",
    icon: hydra,
  },
  {
    name: "Aircrack-ng",
    icon: aircrackng,
  },
];

const designTools = [
  {
    name: "Photoshop",
    icon: photoshop,
  },
  {
    name: "Premiere",
    icon: premiere,
  },
  {
    name: "Cinema 4D",
    icon: cinema4d,
  },
  {
    name: "Blender",
    icon: blender,
  },
];

const experiences = [
  {
    title: "Software Engineer - Paramotor Digital Technology",
    company_name: "Paramotor Digital Technology Pvt. Ltd., Chandigarh",
    icon: wonderland,
    iconBg: "#fff",
    date: "Nov. 2024 - Present",
    points: [
      "Architected and maintain fintech applications in React, Next.js and React Native (Expo) serving 10,000+ active users.",
      "Delivered RewardOn, a B2B rewards platform, across a Next.js client portal, a superadmin dashboard and an Expo mobile app.",
      "Shipped the Yayyy.shop mobile app on Expo Router with Zustand + MMKV, TanStack Query and Firebase Cloud Messaging push notifications.",
      "Automated code review with Claude Code agent skills for PR review, pre-PR checks and env-drift detection across 7 repos.",
      "Engineered a Banking SDK integration with modular, reusable components, reducing third-party dependency issues by 30%.",
      "Orchestrated CI/CD pipelines using GitHub Actions and AWS, cutting deployment time by 60% and enabling daily releases.",
      "Deployed on AWS ECS and Elastic Beanstalk with 99.9% uptime under peak loads of 500 concurrent requests, containerized with Docker.",
    ],
  },
  {
    title: "Software Developer - Development Logics",
    company_name: "Development Logics, Dharamshala",
    date: "Oct. 2023 - May 2024",
    points: [
      "Developed responsive UI components in React.js, increasing mobile user retention by 25% via improved touch interactions.",
      "Created REST APIs with Node.js/Express and tuned database queries, reducing average server response time by 200ms.",
      "Delivered 5 major feature modules in Agile sprints; refactored legacy code, cutting post-deployment bug reports by 15%.",
    ],
  },
  {
    title: "Front End Development intern - IBM ",
    company_name: "IBM by smartInternz",
    icon: staples,
    iconBg: "#1294C8",
    date: "Sep. 2020 - Feb. 2021",
    points: [
      "Program Credibility: Completed AICTE-backed IBM SkillsBuild FED internship (Edunet Foundation), mastering 10+ emerging frontend tools.",
      "Project Impact: Built 5+ dynamic web apps (React, JavaScript) with 40% faster rendering via optimized code practices.",
      "Skill Integration: Leveraged Figma, VS Code, and Git to deliver 100% responsive designs for cross-device compatibility.",
      "Collaborative Learning: Collaborated with 15+ peers on Agile projects, achieving 95% stakeholder satisfaction in hackathons.",
      "Certified Excellence: Earned Top 10% ranking among 500+ interns for innovative UI solutions and API integrations.",
    ],
  },
  {
    title: "Salesforce Developer Virtual Internship - Salesforce",
    company_name: "Salesforce",
    icon: mackenziehealth,
    iconBg: "#fff",
    date: "Aug. 2023 - Oct. 2023",
    points: [
      "Salesforce Fundamentals: Mastered org setup, security models, and data architecture.",
      "Automation Pro: Built flows, process builders, and Apex triggers.",
      "LWC & APIs: Developed dynamic UIs with Lightning Web Components + REST/SOAP.",
      "DevOps Ready: Streamlined deployments via VS Code, CLI, and CI/CD.",
      "Testing Advocate: Automated 50+ test cases for robust Salesforce solutions.",
    ],
  },

];


const extracurricular = [
  {
    title: "Oracle Cloud Data Management 2023 Foundations Associate (1Z0-1105-23)",
    type: "Proof of Completion",
    icon: mongodb,
    iconBg: "#000000",
    date: "July 2023",
    points: ["Cloud Applications, SQL Schema Design, Data Aggregation, Security<Cloud"],
    credential: "https://github.com/ankit1324/certificates/blob/main/oracleCertificate.pdf",
  },
  {
    title: "Developing Front-End Apps with React",
    type: "Professional Certificate",
    icon: github,
    iconBg: "#000000",
    date: "Issued: March 2023",
    points: ["React (Web Framework), Front-end Development, Web Development, CI/CD, JavaScript, User Interface"],
    credential: "https://www.coursera.org/account/accomplishments/verify/NM863X79STJM",
  },
  {
    title: "Cisco Full Stack Developer(MERN)",
    type: "Nasscom Foundation",
    icon: connectwise,
    iconBg: "#748C7B",
    date: "Nov 2022",
    points: ["MongoDB,Express.js,React.js,Node.js,NoSQL Databases"],
    credential: "https://drive.google.com/file/d/1blxikZNte7RySpXJSx6forWHbqrTJZjW/view",
  },
  {
    title: "DGCA Certified Category 1 RotorcraftPilot Licence",
    type: "Directorate General  of Civil Aviation (DGCA)",
    icon: google,
    iconBg: "#050C18",
    date: "Nov 2022",
    points: [
      "DGCA Certification, Remote Pilot Certificate (RPC), Drone Pilot Training, Medium Category Drones, Aerodynamics, Radio Telephony.",
    ],
    credential: "https://drive.google.com/file/d/1jrA3keJnUJNl4YvSKVK5158j6dgSJxwM/view",
  },
  {
    title: "Microsoft Certified: Security, Compliance, and Identity Fundamentals",
    type: "Professional Certificate",
    icon: whmis,
    iconBg: "#CCCFD8",
    date: "Nov 2022",
    points: ["Azure,Azure Active Directory,Cloud Security,Compliance,Information Protection And Governance,Microsoft 365"],
    credential: "https://www.credly.com/badges/8763a6bb-2d08-433d-ac45-ef11aaac34df/public_url"
  },
  {
    title: "Algorithmic Toolbox-University of California San Diego",
    type: "Professional Certificate",
    icon: github,
    iconBg: "#000000",
    date: "Issued: Dec 2021",
    points: ["Algorithmic Techniques,Data Structures,Sorting Algorithms,Searching Algorithms,Computational Problems,Algorithm Design"],
    credential: "https://www.coursera.org/account/accomplishments/certificate/2YGASKXXC75P",
  },
  {
    title: "Python Essentials 1",
    type: "Cisco Professional Certificate",
    icon: cisco,
    iconBg: "#000000",
    date: "Issued: July 2022",
    points: ["Algorithmic Techniques,Data Structures,Basic Python Programming,Searching Algorithms,Computational Problems,Algorithm Design"],
    credential: "https://www.credly.com/badges/262d71e7-c019-417f-aaba-e47e649bce31/public_url",
  },
];

const projects = [
  {
    name: "Tasty-Torando 🍔",
    description:
      "Tasty-Tornado is a web application that allows users to search for restaurants and browse through real-time restaurant information. With FoodSale, users can easily find and order food from a variety of restaurants with using Swiggy Live Api.",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "javascript",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind CSS",
        color: "pink-text-gradient",
      },
      {
        name: "swiggy-api",
        color: "blue-text-gradient",
      },
    ],
    image: financialflowimage,
    source_code_link: "https://github.com/ankit1324/Tasty-Torando",
    live_project_link: "https://tasty-torando-ten.vercel.app/",
  },
  {
    name: "YOUTUBE-RETOUCH 📺",
    description:
      "This project is a YouTube clone built using React, Redux, and the YouTube API. It aims to replicate some of the core functionalities of YouTube, including video playback, live chat through API polling, nested comments, search functionality, and an active button feature.",
    tags: [
      {
        name: "Reactjs",
        color: "blue-text-gradient",
      },
      {
        name: "redux-toolkit",
        color: "green-text-gradient",
      },
      {
        name: "vercel",
        color: "pink-text-gradient",
      },
      {
        name: "Proxy/API",
        color: "blue-text-gradient",
      },
    ],
    image: sunnifyimage,
    source_code_link: "https://github.com/ankit1324/YOUTUBE-RETOUCH",
    live_project_link: "https://youtube-retouch.vercel.app/",
  },
  {
    name: "Flixbus-Monthly-Price-Finder 🌐",
    description:
      "Welcome to the FlixBus Price Scraper! This Node.js script allows you to scrape bus prices from FlixBus and export them to an Excel file. 📈\n" +
      "\n" +
      "🌟 Features\n" +
      "Export data to an Excel file for easy analysis.\n" +
      "Customize search parameters like dates, number of days",
    tags: [
      {
        name: "Node.js",
        color: "blue-text-gradient",
      },
      {
        name: "Api",
        color: "green-text-gradient",
      },
      {
        name: "Typescript",
        color: "pink-text-gradient",
      },
      {
        name: "Authentication-Body",
        color: "blue-text-gradient",
      },
    ],
    image: enterpriseapitester,
    source_code_link: "https://github.com/ankit1324/Flixbus-Monthly-Price-Finder",
    live_project_link: "https://github.com/ankit1324/Flixbus-Monthly-Price-Finder",
  },
  {
    name: "PureDeals 🎯",
    description:
      "PureDeals is an e-commerce website project showcasing features like product Browse, cart management, and user accounts. (16 words) - Good fit, covers key aspects.",
    tags: [
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "store Api",
        color: "green-text-gradient",
      },
      {
        name: "Redux-toolkit",
        color: "pink-text-gradient",
      },
      {
        name: "tailwind",
        color: "green-text-gradient",
      },
    ],
    image: knifethrowimage,
    source_code_link: "https://github.com/ankit1324/PureDeals",
    live_project_link: "https://pure-deals-41ua.vercel.app/",
  },
  {
    name: "Secure Password Generator 🔐",
    description:
      "Secure Password Generator is a Java-based tool designed to generate and manage secure passwords, prioritizing simplicity, security, and user-friendliness. It employs industry-standard encryption algorithms to create strong, unique passwords resistant to common hacking attempts.",
    tags: [
      {
        name: "java",
        color: "blue-text-gradient",
      },
      {
        name: "sha-256",
        color: "green-text-gradient",
      },
      {
        name: "encryption/decryption",
        color: "pink-text-gradient",
      },
      {
        name: "data-algorithms",
        color: "blue-text-gradient",
      },
    ],
    image: password_generator,
    source_code_link: "https://github.com",
    live_project_link: "https://github.com",
  },
  {
    name: "Vibe - Social Media App 📱",
    description:
      "A full-stack cross-platform social media app built with Expo (React Native) and NestJS. Features include JWT authentication, real-time messaging via Socket.io, threads & posts, user profiles, media uploads with AWS S3, push notifications, and a modern UI with NativeWind.",
    tags: [
      {
        name: "React Native",
        color: "blue-text-gradient",
      },
      {
        name: "NestJS",
        color: "green-text-gradient",
      },
      {
        name: "PostgreSQL",
        color: "pink-text-gradient",
      },
      {
        name: "Socket.io",
        color: "blue-text-gradient",
      },
    ],
    image: vibesocialmedia,
    source_code_link: "https://github.com/ankit1324/React-nativ-socail-media-NustJs",
    live_project_link: "",
  },
];

export {
  services,
  technologies,
  itTools,
  cybersecurityTools,
  designTools,
  experiences,
  extracurricular,
  projects,
  education,
};
