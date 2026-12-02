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
    "Atuo como desenvolvedora front-end na Avanti, trabalhando com VTEX IO, React e TypeScript no dia a dia, sempre aberta a novos aprendizados e desafios.",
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
  { icon: "logos:react", label: "React" },
  { icon: "simple-icons:nextdotjs", label: "Next.js", color: "#ffffff" },
  { icon: "logos:typescript-icon", label: "TypeScript" },
  { icon: "logos:javascript", label: "JavaScript" },
  { icon: "logos:nodejs-icon", label: "Node.js" },
  { icon: "logos:tailwindcss-icon", label: "Tailwind CSS" },
  { icon: "logos:git-icon", label: "Git" },
  { icon: "simple-icons:vtex", label: "VTEX IO", color: "#ED1450" },
  { icon: "logos:figma", label: "Figma" },
  { icon: "logos:postgresql", label: "PostgreSQL" },
  { icon: "logos:prisma", label: "Prisma", invert: true },
  { icon: "logos:github-icon", label: "GitHub", invert: true },
  { icon: "simple-icons:drizzle", label: "Drizzle ORM", color: "#C5F74F" },
  { icon: "logos:sequelize", label: "Sequelize" },
  { icon: "logos:express", label: "Express", invert: true },
  { icon: "logos:jwt-icon", label: "JWT" },
  { icon: "simple-icons:betterauth", label: "Better Auth", color: "#ffffff" },
  { icon: "logos:docker-icon", label: "Docker" },
  { icon: "logos:swagger", label: "Swagger" },
  { icon: "logos:sass", label: "Sass" },
  { icon: "logos:graphql", label: "GraphQL" },
];

export const education = [
  {
    course: "Engenharia de Software",
    institution: "Geração Tech",
    period: "2026 — atual",
    status: "cursando",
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
    id: "beware",
    title: "E-Commerce Beware",
    description:
      "Aplicação full stack de e-commerce de roupas com Next.js, Stripe, Google Auth, Neon e Drizzle ORM.",
    image: "/tela-beware.png",
    tags: ["Next.js", "TypeScript", "Stripe", "Drizzle"],
    deployUrl: "https://bewearshop.vercel.app/",
    githubUrl: GITHUB_PROFILE,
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
  {
    id: "treinos",
    title: "Sistema de Treinos",
    description:
      "SaaS de treinos com Next.js e Tailwind no front-end, backend em Fastify e Prisma.",
    image: "/treinos-api.png",
    tags: ["Next.js", "shadcn/ui", "Fastify", "Prisma"],
    deployUrl: "https://front-treinos.vercel.app/",
    githubUrl: GITHUB_PROFILE,
    size: "normal",
  },
];
