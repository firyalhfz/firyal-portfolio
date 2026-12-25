export const gridItems = [
  {
    id: 1,
    title: "I prioritize client collaboration, fostering open communication ",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-start",
    img: "/lap.png",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },

  {
    id: 5,
    title: "With 4+ years of experience",
    description: "Building web apps, dashboards & internal tools",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

type Project = {
  id: number;
  title: string;
  des: string;
  img: string;
  iconLists: string[];
  place: string;
  link?: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Absensi",
    des: "Smart employee attendance & HR management workspace for RFID-based check-in. Features role-based admin and employee dashboards, leave management, attendance history with CSV export, employee & RFID card management, and an ESP32 IoT endpoint with device heartbeat and in-app card scanner simulator.",
    img: "/absensi.png",
    iconLists: [
      "/next.svg",
      "/ts.svg",
      "/tail.svg",
      "/postgres.svg",
      "/prisma.svg",
    ],
    link: "https://absensi-website-eight.vercel.app/",
    place: "Personal Project",
  },
  {
    id: 2,
    title: "LifeOS",
    des: "A cozy life-simulation PWA that turns real life into a game: quest board with subtasks and carry-over, calendar, habits with streaks, wallet with budgets & savings goals, journal, inventory, and statistics — with a pixel village dashboard and an installable offline-ready app.",
    img: "/lifeos.png",
    iconLists: [
      "/next.svg",
      "/ts.svg",
      "/tail.svg",
      "/node.svg",
      "/postgres.svg",
      "/prisma.svg",
    ],
    link: "https://lifeos-web-murex.vercel.app/",
    place: "Personal Project",
  },
  {
    id: 3,
    title: "Umrohin.id",
    des: "A user-friendly platform showcasing Umrah packages, guiding Ustadz profiles, promotions, and an easy-to-use Umrah booking system. Designed to provide comprehensive information and simplify the booking process for a seamless Umrah experience",
    img: "/umrohin.svg",
    iconLists: [
      "/next.svg",
      "/tail.svg",
      "/ts.svg",
      "/antdesign.svg",
      "/git.svg",
    ],
    link: "https://umrohin.co.id/",
    place: "Umrohin.id",
  },
  {
    id: 4,
    title: "Laundry Ciloa",
    des: "Landing page that provides comprehensive information about laundry services, step-by-step guide on how to place an order. Designed for convenience, it allows customers to effortlessly access service details, pricing, and order their laundry services online with ease",
    img: "/laundryciloa.png",
    iconLists: ["/next.svg", "/tail.svg", "/js.png", "/git.svg", "/c.svg"],
    link: "https://laundry-web-five.vercel.app/",
    place: "Freelance",
  },
  {
    id: 5,
    title: "Teman Cuan",
    des: "Teman Cuan Admin Dashboard: A specialized tool for managing a social network website, designed to foster genuine interactions and relationships among users. It enables administrators to efficiently oversee user activities, content, and engagement to ensure a thriving online community",
    img: "/temancuanreal.jpg",
    iconLists: [
      "/next.svg",
      "/tail.svg",
      "/ts.svg",
      "/antdesign.svg",
      "/gitlab.png",
    ],
    place: "TemanCuan",
  },
  {
    id: 6,
    title: "EventBro APMF 2022",
    des: "Admin Dashboard for managing the APMF 2022 event: scheduling, sponsors, banners, speakers, exhibitors, attendee registration, and more. It streamlines event logistics, ensuring efficient coordination and a successful, smooth event experience",
    img: "/eventbroreal.png",
    iconLists: [
      "/re.svg",
      "/tail.svg",
      "/js.png",
      "/antdesign.svg",
      "/gitlab.png",
    ],
    place: "Kodingworks",
  },
  {
    id: 7,
    title: "Dashboard Admin HaiDafam",
    des: "A comprehensive tool for managing hotel operations, withdrawal transactions, top-up activities, hotels, membership, reservations, and services. It enables administrators to efficiently monitor and optimize all hotel processes effectively.",
    img: "/haidafamreal.png",
    iconLists: [
      "/next.svg",
      "/tail.svg",
      "/ts.svg",
      "/antdesign.svg",
      "/gitlab.png",
    ],
    place: "Pesan.io",
  },
  {
    id: 8,
    title: "Dashboard Admin Haifood",
    des: "A platform for managing food delivery operations, including promotions, food categories, food products, restaurants, and more. Designed to enhance efficiency, it allows administrators to oversee and optimize the entire food delivery process seamlessly",
    img: "/haifoodreal.jpg",
    iconLists: [
      "/next.svg",
      "/tail.svg",
      "/ts.svg",
      "/antdesign.svg",
      "/gitlab.png",
    ],
    place: "Haitoko",
  },
];

export const experiences = [
  {
    id: 1,
    title: "Software Development Quality Assurance",
    company: "LG Electronics Indonesia",
    duration: "Oct 2024 - Present",
    responsibilities: [
      "Perform software quality assurance and functional testing for LG Smart TV products before mass production across global markets (Brazil, Korea, UK, Asia, China), validating software features, system behavior, and UI functionality with 100+ test cases per day.",
      "Identify, reproduce, document, and track software and UI defects in collaboration with development and engineering teams.",
      "Build and maintain internal full-stack web apps using Next.js, TypeScript, Tailwind CSS, Node.js, PostgreSQL, and Prisma: a Software Team Management dashboard for tracking team tasks, a Life Aging system for long-running/high-cycle TV life testing, and a TV Set Management tool for tracking TV unit locations across test environments.",
      "Integrate REST APIs to retrieve and manage testing data, improving information accessibility and reducing manual tracking processes.",
    ],
    skills: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "QA Testing",
    ],
  },
  {
    id: 2,
    title: "Freelance Software Engineer",
    company: "Self-employed · Remote",
    duration: "Jun 2023 - Feb 2025",
    responsibilities: [
      "Developed and maintained responsive web applications and landing pages for multiple clients using Next.js, React.js, SvelteKit, TypeScript, Tailwind CSS, and REST APIs.",
      "Built Andieni (SvelteKit, Tailwind CSS), an administrative dashboard for document management workflows including disposition signatures, manuscript management, and approver settings.",
      "Built Umrohin.id (Next.js, Tailwind CSS), a responsive Umrah booking platform, integrating REST APIs to display Umrah packages, Ustadz profiles, agencies, facilities, and categories.",
      "Integrated frontend applications with backend APIs and collaborated with backend developers to deliver end-to-end features, while improving UI/UX, responsiveness, and performance across devices.",
    ],
    skills: [
      "Next.js",
      "SvelteKit",
      "TypeScript",
      "Tailwind CSS",
      "REST API",
    ],
  },
  {
    id: 3,
    title: "Part Time Software Engineer",
    company: "Umrohin.Id · Bandung",
    duration: "Nov 2023 - Dec 2023",
    responsibilities: [
      "As a Front End Developer, I developed a responsive web landing page for Umroh service bookings based on Figma designs and integrated it with APIs. I collaborated with Back-end Developers, QA Engineers, and Project Managers. Additionally, I contributed to fixing bugs and improving application performance",
    ],
    skills: ["Front-end Development", "Tailwind CSS", "TypeScript", "Next.js"],
  },
  {
    id: 4,
    title: "Freelance Software Engineer",
    company: "Teman Cuan · Remote",
    duration: "Apr 2023 - Aug 2023",
    responsibilities: [
      "Developed Admin Teman CUan a tool for managing a social network website with features like user login, signup, and CRUD functionalities for admin, talent, and content management. I created an intuitive UI, integrated external APIs, and implemented secure authentication with Axios. I collaborated with team and contributing to bug fixes.",
    ],
    skills: [
      "Next.js",
      "Front-end Development",
      "TypeScript",
      "Ant Design",
      "Tailwind CSS",
      "WebSocket",
    ],
  },
  {
    id: 5,
    title: "Full Time Software Engineer",
    company: "Haitoko · Semarang",
    duration: "Oct 2022 - Mar 2023",
    responsibilities: [
      "I designed and implemented scalable e-commerce dashboards (Haifood, Haipaket, Haimart) using React.js, Next.js, TypeScript, and AntDesign. I integrated RESTful APIs, real-time notifications, and live driver locations using MQTT and WebSocket.",
    ],
    skills: [
      "Front-end Development",
      "TypeScript",
      "React.js",
      "Ant Design",
      "Next.js",
      "WebSocket",
    ],
  },
  {
    id: 6,
    title: "Full Time Software Engineer",
    company: "KodingWorks · Semarang",
    duration: "May 2022 - Mar 2023",
    responsibilities: [
      "Developed scalable dashboards for hotel management and the APMF 2022 Event using React.js, TypeScript, and AntDesign, integrating RESTful APIs for data consumption. and as an intern leader, I mentored and supported interns, enhancing their technical and soft skills.",
    ],
    skills: [
      "TypeScript",
      "React.js",
      "Ant Design",
      "JavaScript",
      "Next.js",
      "Scrum Master",
    ],
  },
  {
    id: 7,
    title: "Internship Software Engineer",
    company: "Kodingworks · Semarang",
    duration: "Feb 2022 - Apr 2022",
    responsibilities: [
      "Learned and applied skills in Javascript and React during the internship. Learn project with clone haripanen, make cart logic",
    ],
    skills: ["Material-UI", "React.js", "JavaScript"],
  },
  {
    id: 8,
    title: "Full Time IT Mentor",
    company: "IDN Boarding School · Bogor",
    duration: "Jun 2020 - Dec 2021",
    responsibilities: [
      "Developed some projects including Ojek Online, News, Absensi Apps, and a Food Website, integrating APIs like CRUD and Google Maps, employing MVVM design patterns. Additionally, I instructed vocational high school and college students in Android and Website development, covering Kotlin, Laravel, JavaScript, MySQL, PHP, Firebase, and API implementation.",
    ],
    skills: [
      "Kotlin",
      "Android",
      "JavaScript",
      "Laravel",
      "Tailwind CSS",
      "Firebase",
      "MySQL",
    ],
  },
  {
    id: 9,
    title: "Internship Android Developer",
    company: "Kazee · Bandung",
    duration: "Oct 2019 - Dec 2019",
    responsibilities: [
      "Work collaborate with team as intern, Create project Waktoo App, Attendance management apps.",
    ],
    skills: ["Kotlin", "Android", "Model-view-viewmodel (MVVM)"],
  },
];

export const education = [
  {
    id: 1,
    school: "President University",
    degree: "Bachelor's Degree in Informatics Engineering",
    period: "Sep 2026 - Present",
    note: "Evening Program",
  },
  {
    id: 2,
    school: "GitsAcademy × Gits ID × SMKDEV",
    degree: "Full-Stack Development Bootcamp",
    period: "2024",
    note: "Frontend, Backend & FlutterFlow — Most Valued Participant (MVP)",
  },
  {
    id: 3,
    school: "IDN Boarding School Bogor",
    degree: "Software Engineering",
    period: "2017 - 2020",
    note: "",
  },
];

export const achievements = [
  "First Winner — Setsail Business Model Competition, 2026",
  "Most Valued Participant — GitsAcademy Bootcamp, 2024",
  "Runner-up — Techcomfest National Competition, Polines, 2020",
  "Runner-up — Techcomfest National Competition, Polines, 2019",
  "Top 5 — Hackartini DSC Jakarta, 2018",
];

export const services = [
  {
    id: 1,
    title: "Frontend Engineer",
    desc: "I build responsive, high-performance web interfaces with React.js, Next.js, SvelteKit, TypeScript, and Tailwind CSS — focused on smooth user experience across all devices",
  },
  {
    id: 2,
    title: "Full-Stack Engineer",
    desc: "I ship end-to-end features with Next.js, Node.js, PostgreSQL, and Prisma — from REST API integration and data modeling to dashboards and internal tools",
  },
  {
    id: 3,
    title: "IT Mentor",
    desc: "With a passion for sharing knowledge, I offer comprehensive training services in web development. I'm here to support your learning journey!",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    link: "https://github.com/firyalhfz",
  },
  {
    id: 2,
    img: "/medium.png",
    link: "https://medium.com/@firyalhfz",
  },
  {
    id: 3,
    img: "/link.svg",
    link: "https://www.linkedin.com/in/firyal-huwaida-fauzi/",
  },
];
