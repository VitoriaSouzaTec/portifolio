import { education, experience, languages, profile, projects } from "./portfolio.js";
import { services } from "./services.js";

const englishProjects = {
  marisa: ["Marisa — E-commerce Engineering", "Worked on the e-commerce platform from its early stages, contributing to checkout, promotions, and integrations between VTEX IO and FastStore."],
  "santuario-nacional": ["Santuário Nacional — Headless Commerce", "Worked on the headless storefront from its early stages, contributing to commerce features, authentication, and navigation between VTEX IO and FastStore."],
  "sigma-tools": ["Sigma Tools — E-commerce Development", "Improved the Quick Order flow, storefront navigation, and usability while maintaining existing components."],
  marim: ["Marim — Software Quality & Validation", "Performed acceptance testing for commerce features, investigated inconsistencies, and verified requirements across the shopping journey."],
  chronos: ["Chronos Pomodoro", "A study app that uses the Pomodoro technique to organize focus sessions and breaks."],
  chamavet: ["ChamaVet · In development", "A platform that helps veterinary clinics find professionals for shifts and on-demand care. It combines a mobile app with a web administration dashboard."],
  pedidos: ["Orders API", "A REST API for creating, retrieving, paying for, and canceling orders. Domain rules control state transitions and monetary values are stored as integer cents. The project includes unit and HTTP integration tests, CI, Docker Compose, OpenAPI, and Prometheus metrics."],
  treinos: ["Workout Tracker", "An app for planning workouts, logging sessions, and tracking progress. The Fastify API uses Prisma and PostgreSQL, documents its endpoints with OpenAPI, and integrates an assistant for creating personalized workout plans."],
  beware: ["Bewear E-commerce", "A full stack clothing store built with Next.js. It connects product browsing and Stripe checkout, with Google sign-in and data persistence through Neon and Drizzle ORM."],
  carros: ["Car Dealership Catalog", "A vehicle catalog that takes buyers from browsing to contacting the dealership through WhatsApp. An administration panel supports catalog maintenance."],
  filmes: ["Film Rating App", "A platform for managing and rating films, with JWT authentication, an administration panel to add or edit entries, and real-time updates through Socket.IO."],
  cursos: ["Course Platform", "An API for a course platform built with Node.js, Express, and Prisma. Authentication uses JWT and bcrypt for password hashing."],
  psicologa: ["Psychology Practice Landing Page", "A responsive page that introduces the practice and directs visitors to book an appointment through WhatsApp."],
  giullia: ["Giullia’s Creator Portfolio", "A gaming-themed personal site that presents Giullia’s work, displays TikTok and Instagram metrics via API integration, and provides a contact form."],
  barbearia: ["Mobile Barbershop Booking", "A mobile-focused booking app for barbershops, built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui."],
};

const englishEducation = [
  {
    course: "Software Engineering",
    period: "December 2026",
    status: "completed",
    topics: [
      "Docker, Git, collaboration, object-oriented programming, SOLID, and Clean Architecture.",
      "Test strategy, automated testing, and CI/CD.",
      "Integrating AI APIs and large language models, building assistants, and automating workflows with n8n.",
      "System design fundamentals and using AI to refactor, review, and document code.",
    ],
  },
  { course: "Systems Analysis and Development", period: "2024 — present", status: "in progress" },
  { course: "Full Stack Development", status: "completed" },
];

const englishExperience = [
  {
    role: "Front-End Developer",
    period: "August 2026 — present",
    bullets: [
      "Develop and maintain online stores using VTEX IO, React, and TypeScript.",
    ],
  },
  {
    role: "Front-End Developer Intern",
    bullets: [
      "Set up VTEX IO projects using Sass mixins and variables aligned with Avanti’s architecture standards.",
      "Wrote technical documentation for stores, including how to extract data from the VTEX Admin.",
      "Integrated GraphQL APIs into front-end applications.",
      "Built a custom VTEX app that synchronized the free-shipping bar across VTEX IO and FastStore so the client could manage its configuration in one place.",
      "Built institutional pages, homepages, footers, menus, minicarts, and custom storefront pages.",
    ],
  },
];

const englishServices = [
  {
    title: "Landing pages and business websites",
    description: "Responsive pages that showcase services and make it easier for customers to get in touch.",
    deliverables: ["Design aligned with your brand", "Page copy", "Technical SEO", "WhatsApp and analytics integration"],
    price: "From R$ 500",
    time: "7–14 days",
  },
  {
    title: "E-commerce",
    description: "Online stores with payment integration, inventory management, and an administration panel.",
    deliverables: ["Catalog with filters and search", "Checkout", "Stripe / Pix / Boleto integration", "Administration panel", "Cart recovery"],
    price: "From R$ 800",
    time: "15–25 days",
  },
];

export function getPortfolio(locale) {
  if (locale === "pt-BR") return { profile, education, experience, languages, projects, services };

  return {
    profile: {
      ...profile,
      role: "Full Stack Developer",
      roleFull: "Junior Full Stack Software Developer",
      city: "Fortaleza, Brazil",
      resumeUrl: "/resume-en.pdf",
      availability: "Available for work",
      bio: [
        "I’m Vitória, a full stack developer with professional experience in e-commerce front-end development. At Avanti, I build and maintain storefronts using VTEX IO, React, and TypeScript.",
        "I started learning web development to build my own online store. I’m now studying Systems Analysis and Development and applying what I learn to web interfaces, REST APIs, and relational databases.",
        "My projects explore authentication, API design, and automated tests. At Avanti, I’ve worked on stores including Vivara, Marisa, Santuário Nacional, Marim, and Sigma Tools.",
      ],
    },
    education: education.map((item, index) => ({ ...item, ...englishEducation[index] })),
    experience: experience.map((item, index) => ({ ...item, ...englishExperience[index] })),
    languages: [{ name: "Portuguese", level: 100 }, { name: "English", level: 60 }],
    projects: projects.map((project) => {
      const [title, description] = englishProjects[project.id];
      return { ...project, title, description, tags: project.tags.map((tag) => tag === "APIs REST" ? "REST APIs" : tag) };
    }),
    services: englishServices,
  };
}
