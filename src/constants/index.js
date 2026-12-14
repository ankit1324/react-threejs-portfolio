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
  aws,
  python,
  cplusplus,
  typescript,
  sunnifyimage,
  knifethrowimage,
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
import { education, experiences, extracurricular } from "./record.js";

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
