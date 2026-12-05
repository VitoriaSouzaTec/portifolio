// Conteúdo do portfólio — edite aqui para atualizar o site.

export const profile = {
  name: "Vitória Souza",
  role: "Desenvolvedora Full Stack",
  roleFull: "Desenvolvedora de Software Júnior — Full Stack",
  city: "Fortaleza, Brasil",
  availability: "Disponível para novas oportunidades",
  email: "vitoriasouzatec@gmail.com",
  resumeUrl: "/curriculo.pdf",
  photo: "/perfil.jpeg",
  bio: [
    "Olá! Sou a Vitória, desenvolvedora front-end apaixonada por transformar interfaces em experiências rápidas e bem construídas.",
    "Comecei estudando para montar minha própria loja online e hoje curso Análise e Desenvolvimento de Sistemas para aprofundar minhas competências full stack.",
    "Atuo como desenvolvedora front-end na Avanti, onde trabalho com VTEX IO, React, TypeScript e outras tecnologias. Entre as lojas em que atuei estão Vivara, Marisa, Santuário Nacional, Marin e Sigma Tools.",
  ],
};

export const socials = [
  {
    label: "GitHub",
    username: "@VitoriaSouzaTec",
    url: "https://github.com/VitoriaSouzaTec",
    icon: "github",
  },
  {
    label: "LinkedIn",
    username: "vitoria-souza",
    url: "https://www.linkedin.com/in/vitoria-souza-3a50521b7/",
    icon: "linkedin",
  },
  {
    label: "Instagram",
    username: "@vitoriasouza.dev",
    url: "#",
    icon: "instagram",
  },
  {
    label: "E-mail",
    username: "vitoriasouzatec@gmail.com",
    url: "mailto:vitoriasouzatec@gmail.com",
    icon: "mail",
  },
];

export const stack = [
  { icon: "/stack/logos-react.svg", label: "React" },
  { icon: "/stack/simple-icons-nextdotjs.svg", label: "Next.js" },
  { icon: "/stack/logos-typescript-icon.svg", label: "TypeScript" },
  { icon: "/stack/logos-javascript.svg", label: "JavaScript" },
  { icon: "/stack/logos-nodejs-icon.svg", label: "Node.js" },
  { icon: "/stack/logos-java.svg", label: "Java" },
  { icon: "/stack/simple-icons-springboot.svg", label: "Spring Boot" },
  { icon: "/stack/logos-tailwindcss-icon.svg", label: "Tailwind CSS" },
  { icon: "/stack/logos-git-icon.svg", label: "Git" },
  { icon: "/stack/simple-icons-vtex.svg", label: "VTEX IO" },
  { icon: "/stack/logos-figma.svg", label: "Figma" },
  { icon: "/stack/logos-postgresql.svg", label: "PostgreSQL" },
  { icon: "/stack/logos-prisma.svg", label: "Prisma" },
  { icon: "/stack/logos-github-icon.svg", label: "GitHub" },
  { icon: "/stack/simple-icons-drizzle.svg", label: "Drizzle ORM" },
  { icon: "/stack/logos-sequelize.svg", label: "Sequelize" },
  { icon: "/stack/logos-express.svg", label: "Express" },
  { icon: "/stack/logos-jwt-icon.svg", label: "JWT" },
  { icon: "/stack/simple-icons-betterauth.svg", label: "Better Auth" },
  { icon: "/stack/logos-docker-icon.svg", label: "Docker" },
  { icon: "/stack/logos-microsoft-azure.svg", label: "Azure" },
  { icon: "/stack/logos-swagger.svg", label: "Swagger" },
  { icon: "/stack/logos-sass.svg", label: "Sass" },
  { icon: "/stack/logos-graphql.svg", label: "GraphQL" },
];

export const education = [
  {
    course: "Engenharia de Software",
    institution: "Geração Tech",
    period: "Dezembro de 2026",
    status: "concluído",
    topics: [
      "Docker, Git, colaboração, orientação a objetos, SOLID e arquitetura limpa.",
      "Estratégia de testes, automação de testes e integração contínua com CI/CD.",
      "Integração de APIs de IA e LLMs, assistentes e automação de fluxos com n8n.",
      "Fundamentos de system design e uso de IA para refatorar, revisar e documentar código.",
    ],
  },
  {
    course: "Análise e Desenvolvimento de Sistemas (ADS)",
    institution: "Universidade Maurício de Nassau",
    period: "2024 — atual",
    status: "cursando",
  },
  {
    course: "Desenvolvimento Full-Stack",
    institution: "Digital College",
    period: "2023",
    status: "concluído",
  },
];

export const experience = [
  {
    role: "Desenvolvedora Front-end",
    company: "Avanti Desenvolvimento de Sistemas LTDA",
    period: "Agosto 2026 — atual",
    bullets: [],
  },
  {
    role: "Estágio em Front-end",
    company: "Avanti Desenvolvimento de Sistemas LTDA",
    period: "2025 — 2026",
    bullets: [
      "Integração das configurações iniciais de projetos VTEX IO, aplicando mixins e variáveis Sass conforme a arquitetura padrão da Avanti.",
      "Documentação técnica de lojas, incluindo como extrair dados diretamente pelo admin da VTEX.",
      "Consumo e integração de APIs GraphQL em aplicações front-end modernas.",
      "Criação de um app customizado na VTEX conectando VTEX IO e FastStore para sincronizar a barra de frete grátis entre as duas arquiteturas — solução inédita na Avanti, dando ao cliente configuração centralizada em um único lugar.",
      "Desenvolvimento de telas institucionais, home, footer, menu, minicart e páginas customizadas de loja.",
    ],
    stores: ["Santuário Nacional", "Marin", "Sigma Tools", "Marisa"],
  },
];

export const languages = [
  { name: "Português", level: 100 },
  { name: "Inglês", level: 60 },
];

const GITHUB_PROFILE = "https://github.com/VitoriaSouzaTec";

export const projects = [
  {
    id: "chamavet",
    title: "ChamaVet · Em desenvolvimento",
    featured: true,
    description:
      "Plataforma que conecta clínicas veterinárias a profissionais para plantões e atendimentos sob demanda. O produto reúne um app mobile e um painel administrativo web.",
    tags: ["Expo", "React Native", "TypeScript", "Supabase", "Next.js"],
  },
  {
    id: "pedidos",
    title: "API de Pedidos",
    featured: true,
    description:
      "API REST para criar, consultar, pagar e cancelar pedidos. O domínio controla as transições de estado e armazena valores em centavos. O projeto inclui testes unitários e de integração HTTP, CI, Docker Compose, OpenAPI e métricas Prometheus.",
    tags: ["TypeScript", "Express", "PostgreSQL", "Docker", "Vitest"],
  },
  {
    id: "treinos",
    title: "Sistema de Treinos",
    featured: true,
    description:
      "Aplicação para planejar treinos, registrar sessões e acompanhar o progresso. A API em Fastify usa Prisma e PostgreSQL, oferece documentação OpenAPI e integra um assistente para criar planos personalizados.",
    image: "/treinos-api.png",
    tags: ["Next.js", "shadcn/ui", "Fastify", "Prisma"],
    deployUrl: "https://front-treinos.vercel.app/",
    githubUrl: "https://github.com/VitoriaSouzaTec/treinos-api",
    size: "normal",
  },
  {
    id: "beware",
    title: "E-commerce Bewear",
    featured: true,
    description:
      "Aplicação full stack de e-commerce de roupas com Next.js, Stripe, Google Auth, Neon e Drizzle ORM.",
    image: "/tela-beware.png",
    tags: ["Next.js", "TypeScript", "Stripe", "Drizzle"],
    deployUrl: "https://bewearshop.vercel.app/",
    githubUrl: "https://github.com/VitoriaSouzaTec/E-Commerce-Bewear",
    size: "tall",
  },
  {
    id: "carros",
    title: "Catálogo Digital de Concessionária",
    description:
      "Catálogo de veículos com jornada de compra completa, integração com WhatsApp e painel administrativo.",
    image: "/carros.png",
    tags: ["React", "TypeScript", "WhatsApp"],
    deployUrl: "https://loja-de-carros-one.vercel.app/",
    githubUrl: GITHUB_PROFILE,
    size: "normal",
  },
  {
    id: "filmes",
    title: "Classificador de Filmes",
    description:
      "Plataforma com autenticação JWT, painel admin com CRUD completo e tempo real via Socket.IO.",
    image: "/projeto-classificador-filmes.png",
    tags: ["Next.js", "Express", "Socket.IO", "PostgreSQL"],
    deployUrl: "https://projeto-anime-rust.vercel.app/",
    githubUrl: GITHUB_PROFILE,
    size: "wide",
  },
  {
    id: "cursos",
    title: "Plataforma de Cursos",
    description:
      "API full stack com Node.js/Express e Prisma, autenticação segura por JWT e Bcrypt.",
    image: "/digital-cursos.png",
    tags: ["Node.js", "Prisma", "JWT"],
    githubUrl: "https://github.com/VitoriaSouzaTec/Digital-Cursos-API",
    size: "normal",
  },
  {
    id: "psicologa",
    title: "Landing Page Psicóloga",
    description:
      "Landing page responsiva com agendamento de consultas e integração com WhatsApp.",
    image: "/landig-psicologa.png",
    tags: ["HTML", "CSS", "JavaScript"],
    deployUrl: "https://lp-psicologa-cyan.vercel.app/",
    githubUrl: GITHUB_PROFILE,
    size: "normal",
  },
  {
    id: "giullia",
    title: "Portfólio Giullia Influencer",
    description:
      "Site pessoal com estética gamer, métricas de TikTok e Instagram via API e formulário de contato.",
    image: "/portifolio-giullia.png",
    tags: ["React", "API", "TypeScript"],
    deployUrl: "https://giullia-portifolio.vercel.app/",
    githubUrl: GITHUB_PROFILE,
    size: "tall",
  },
  {
    id: "barbearia",
    title: "Sistema de Barbearia Mobile",
    description:
      "SaaS de agendamento com Next.js, TypeScript, Tailwind CSS e shadcn/ui, focado em performance.",
    image: "/old-court.png",
    tags: ["Next.js", "shadcn/ui", "TypeScript", "Prisma"],
    deployUrl: "https://barbearia-neww.vercel.app/",
    githubUrl: GITHUB_PROFILE,
    size: "wide",
  },
];
