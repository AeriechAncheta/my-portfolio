import { IconDashboard, IconListDetails, IconFolder, IconTool, IconPhone } from "@tabler/icons-react";

export const navMain = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: IconDashboard,
  },
  {
    title: "About",
    url: "/about",
    icon: IconListDetails,
  },
  {
    title: "Work Experience",
    url: "/work-experience",
    icon: IconListDetails,
  },
  {
    title: "Projects",
    url: "/projects",
    icon: IconFolder,
  },
  {
    title: "Technical Toolkit",
    url: "/technical-toolkit",
    icon: IconTool,
  },
  {
    title: "Contact",
    url: "/contact",
    icon: IconPhone,
  },
];

export const user = {
  firstName: "Aeriech",
  lastName: "Ancheta",
  role: "Software Engineer",
  phone: "+639196802078",
  email: "aeriechancheta143@gmail.com",
  experience: [
    {
      company: "Yondu Inc.",
      role: "Software Engineer",
      duration: "May 2025 - Present",
      achievements: [
        "Developed and maintained web applications using React, Next.js, and Node.js, resulting in a 20% increase in user engagement.",
        "Collaborated with cross-functional teams to design and implement new features, improving overall application performance by 15%.",
        "Implemented responsive design principles to ensure optimal user experience across various devices.",
      ],
    },
  ],
  education: [
    {
      institution: "STI College Baguio",
      degree: "Bachelor of Science in Information Technology",
      duration: "September 2019 - July 2023",
      achievements: [
        "Developed and maintained web applications using React, Next.js, and Node.js, resulting in a 20% increase in user engagement.",
        "Collaborated with cross-functional teams to design and implement new features, improving overall application performance by 15%.",
        "Implemented responsive design principles to ensure optimal user experience across various devices.",
      ],
    }
  ]
}