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
    "Sou a Vitória, desenvolvedora full stack com experiência profissional em front-end para e-commerce. Na Avanti, desenvolvo e mantenho lojas virtuais com VTEX IO, React e TypeScript.",
    "Comecei a estudar desenvolvimento web para montar minha própria loja. Hoje curso Análise e Desenvolvimento de Sistemas e aplico esses conhecimentos em interfaces, APIs REST e bancos de dados relacionais.",
    "Em meus projetos, trabalho com autenticação, desenho de APIs e testes automatizados. Na Avanti, já atuei em lojas como Vivara, Marisa, Santuário Nacional, Marim e Sigma Tools.",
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
    bullets: ["Desenvolvimento e manutenção de lojas virtuais com VTEX IO, React e TypeScript."],
  },
  {
    role: "Estágio em Front-end",
    company: "Avanti Desenvolvimento de Sistemas LTDA",
    period: "2025 — 2026",
    bullets: [
      "Integração das configurações iniciais de projetos VTEX IO, aplicando mixins e variáveis Sass conforme a arquitetura padrão da Avanti.",
      "Documentação técnica de lojas, incluindo como extrair dados diretamente pelo admin da VTEX.",
      "Consumo e integração de APIs GraphQL em aplicações front-end modernas.",
      "Desenvolvimento de um app VTEX para sincronizar a barra de frete grátis entre VTEX IO e FastStore, permitindo que o cliente gerencie a configuração em um só lugar.",
      "Desenvolvimento de telas institucionais, home, footer, menu, minicart e páginas customizadas de loja.",
    ],
    stores: ["Santuário Nacional", "Marim", "Sigma Tools", "Marisa"],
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
    githubUrl: `${GITHUB_PROFILE}/ChamaVetADM`,
  },
  {
    id: "pedidos",
    title: "API de Pedidos",
    featured: true,
    description:
      "API REST para criar, consultar, pagar e cancelar pedidos. O domínio controla as transições de estado e armazena valores em centavos. O projeto inclui testes unitários e de integração HTTP, CI, Docker Compose, OpenAPI e métricas Prometheus.",
    tags: ["TypeScript", "Express", "PostgreSQL", "Docker", "Vitest"],
    githubUrl: `${GITHUB_PROFILE}/pedidos-api`,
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
      "Loja de roupas full stack em Next.js que integra catálogo, checkout com Stripe e login com Google. Os dados são persistidos com Neon e Drizzle ORM.",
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
      "Catálogo de veículos que leva o comprador da pesquisa ao contato com a concessionária pelo WhatsApp. Inclui painel administrativo para manter o catálogo atualizado.",
    image: "/carros.png",
    tags: ["React", "TypeScript", "WhatsApp"],
    deployUrl: "https://loja-de-carros-one.vercel.app/",
    githubUrl: `${GITHUB_PROFILE}/Loja-de-Automoveis`,
    size: "normal",
  },
  {
    id: "filmes",
    title: "Classificador de Filmes",
    description:
      "Plataforma para classificar e gerenciar filmes, com autenticação JWT, painel administrativo para manter o acervo e atualizações em tempo real via Socket.IO.",
    image: "/projeto-classificador-filmes.png",
    tags: ["Next.js", "Express", "Socket.IO", "PostgreSQL"],
    deployUrl: "https://projeto-anime-rust.vercel.app/",
    githubUrl: `${GITHUB_PROFILE}/Anime-Front`,
    size: "wide",
  },
  {
    id: "cursos",
    title: "Plataforma de Cursos",
    description:
      "API para uma plataforma de cursos desenvolvida com Node.js, Express e Prisma. A autenticação usa JWT e as senhas são protegidas com hash bcrypt.",
    image: "/digital-cursos.png",
    tags: ["Node.js", "Prisma", "JWT"],
    githubUrl: "https://github.com/VitoriaSouzaTec/Digital-Cursos-API",
    size: "normal",
  },
  {
    id: "psicologa",
    title: "Landing Page Psicóloga",
    description:
      "Página responsiva que apresenta o atendimento da psicóloga e encaminha visitantes ao agendamento pelo WhatsApp.",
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
      "Site pessoal com estética gamer que apresenta o trabalho de Giullia, exibe métricas de TikTok e Instagram via API e oferece um formulário de contato.",
    image: "/portifolio-giullia.png",
    tags: ["React", "API", "TypeScript"],
    deployUrl: "https://giullia-portifolio.vercel.app/",
    githubUrl: `${GITHUB_PROFILE}/Giullia-Portifolio`,
    size: "tall",
  },
  {
    id: "barbearia",
    title: "Sistema de Barbearia Mobile",
    description:
      "Aplicação de agendamentos para barbearias com foco na experiência mobile, construída com Next.js, TypeScript, Tailwind CSS e shadcn/ui.",
    image: "/old-court.png",
    tags: ["Next.js", "shadcn/ui", "TypeScript", "Prisma"],
    deployUrl: "https://barbearia-neww.vercel.app/",
    githubUrl: `${GITHUB_PROFILE}/Barbearia`,
    size: "wide",
  },
  {
    id: "chronos",
    title: "Chronos Pomodoro",
    description: "Aplicação de estudo que usa a técnica Pomodoro para organizar sessões de foco e intervalos.",
    image: "/chronos-pomodoro.png",
    tags: ["React", "JavaScript", "Vite"],
    githubUrl: `${GITHUB_PROFILE}/Chronos-Pomodoro`,
    size: "normal",
  },
  {
    id: "marisa",
    title: "Marisa — Engenharia de e-commerce",
    description: "Desenvolvimento da plataforma de e-commerce desde as etapas iniciais, com atuação em checkout, promoções e integrações entre VTEX IO e FastStore.",
    tags: ["React", "TypeScript", "VTEX IO", "FastStore", "APIs REST"],
  },
  {
    id: "santuario-nacional",
    title: "Santuário Nacional — Comércio headless",
    description: "Desenvolvimento da loja headless desde as etapas iniciais, com atuação em funcionalidades comerciais, autenticação e navegação entre VTEX IO e FastStore.",
    tags: ["React", "TypeScript", "FastStore", "VTEX IO", "GraphQL"],
  },
  {
    id: "sigma-tools",
    title: "Sigma Tools — Desenvolvimento de e-commerce",
    description: "Evolução da loja virtual com melhorias no fluxo de Quick Order, na navegação e na usabilidade, além da manutenção de componentes existentes.",
    tags: ["React", "TypeScript", "VTEX IO", "CSS"],
  },
  {
    id: "marim",
    title: "Marim — Qualidade e validação de software",
    description: "Homologação de funcionalidades comerciais, investigação de inconsistências e validação de requisitos da jornada de compra.",
    tags: [],
  },
];
