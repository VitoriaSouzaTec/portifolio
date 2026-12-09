export const caseStudies = {
  chamavet: {
    "pt-BR": [
      ["Contexto", "Clínicas veterinárias precisam encontrar profissionais para cobrir plantões e atendimentos sob demanda. O ChamaVet está em desenvolvimento para aproximar essas clínicas dos profissionais disponíveis."],
      ["Arquitetura do produto", "O projeto combina um aplicativo mobile em Expo e React Native com um painel administrativo web em Next.js. TypeScript e Supabase fazem parte da stack."],
    ],
    "en-US": [
      ["Context", "Veterinary clinics need to find professionals to cover shifts and provide on-demand care. ChamaVet is in development to connect clinics with available professionals."],
      ["Product architecture", "The project combines a mobile app built with Expo and React Native with a Next.js web administration dashboard. The stack also includes TypeScript and Supabase."],
    ],
  },
  pedidos: {
    "pt-BR": [
      ["Modelagem do domínio", "A API concentra a criação, a consulta, o pagamento e o cancelamento de pedidos. O domínio controla as transições de estado para evitar operações incompatíveis com a etapa atual. Valores monetários são armazenados em centavos inteiros para evitar erros de ponto flutuante."],
      ["Testes e operação", "Testes unitários verificam as regras do domínio, e testes de integração exercitam as rotas HTTP. O projeto usa integração contínua, Docker Compose para executar os serviços, OpenAPI para documentar o contrato e Prometheus para expor métricas."],
    ],
    "en-US": [
      ["Domain modeling", "The API handles order creation, retrieval, payment, and cancellation. Domain rules enforce valid state transitions. Monetary values are stored as integer cents to avoid floating-point rounding errors."],
      ["Testing and operations", "Unit tests cover domain rules, and integration tests exercise the HTTP routes. The project uses CI, Docker Compose to run services, OpenAPI to document the contract, and Prometheus for metrics."],
    ],
  },
  treinos: {
    "pt-BR": [
      ["Contexto", "O sistema reúne planejamento de treinos, registro de sessões e acompanhamento do progresso em uma aplicação web."],
      ["Arquitetura e integração", "A interface em Next.js e a API em Fastify são aplicações separadas. A API usa Prisma com PostgreSQL, documenta seus endpoints com OpenAPI e integra um assistente para gerar planos de treino personalizados."],
    ],
    "en-US": [
      ["Context", "The system brings workout planning, session logging, and progress tracking together in a web application."],
      ["Architecture and integration", "The Next.js interface and Fastify API are separate applications. The API uses Prisma with PostgreSQL, documents its endpoints with OpenAPI, and integrates an assistant to generate personalized workout plans."],
    ],
  },
  marisa: {
    "pt-BR": [
      ["Projeto comercial · Desenvolvimento e integrações", "Participei do desenvolvimento da plataforma da Marisa desde as etapas iniciais, implementando funcionalidades comerciais, integrando plataformas e customizando a jornada de compra."],
      ["Minhas contribuições", [
        "Customizei o checkout e os fluxos de entrega e retirada.",
        "Desenvolvi indicadores dinâmicos de frete grátis e brindes integrados às promoções.",
        "Implementei funcionalidades nas páginas de produto e nas variações de SKU.",
        "Investiguei e corrigi inconsistências no minicarrinho.",
        "Integrei funcionalidades entre VTEX IO e FastStore.",
        "Validei comportamentos em diferentes dispositivos e navegadores.",
        "Desenvolvi páginas institucionais e componentes configuráveis pelo CMS.",
      ]],
      ["Desafios técnicos", "Sincronizar o estado entre plataformas, aplicar regras comerciais dinâmicas e manter as informações consistentes ao longo da jornada de compra."],
    ],
    "en-US": [
      ["Commercial project · Development and integrations", "I worked on Marisa’s platform from its early stages, implementing commerce features, integrating platforms, and customizing the shopping journey."],
      ["My contributions", [
        "Customized checkout, delivery, and pickup flows.",
        "Built dynamic free-shipping and gift indicators tied to promotions.",
        "Implemented product page and SKU variant features.",
        "Investigated and fixed minicart inconsistencies.",
        "Integrated features across VTEX IO and FastStore.",
        "Validated behavior across devices and browsers.",
        "Built institutional pages and CMS-configurable components.",
      ]],
      ["Technical challenges", "Synchronizing state across platforms, applying dynamic business rules, and keeping information consistent throughout the shopping journey."],
    ],
  },
  "santuario-nacional": {
    "pt-BR": [
      ["Projeto comercial · Desenvolvimento e integrações", "Participei do desenvolvimento da plataforma do Santuário Nacional desde as etapas iniciais, com arquitetura headless e integrações entre VTEX IO e FastStore."],
      ["Minhas contribuições", [
        "Desenvolvi funcionalidades de wishlist.",
        "Implementei filtros e funcionalidades nas páginas de listagem de produtos.",
        "Desenvolvi funcionalidades nas páginas de detalhes de produtos.",
        "Integrei avaliações de produtos com a Trustvox.",
        "Customizei fluxos de autenticação.",
        "Desenvolvi um Pixel App para redirecionamento entre plataformas.",
        "Investiguei problemas de navegação relacionados a Service Workers.",
        "Corrigi inconsistências no gerenciamento de estado e no minicarrinho.",
        "Desenvolvi componentes de newsletter e páginas institucionais.",
      ]],
      ["Desafios técnicos", "Integrar serviços externos e manter a autenticação, o estado e a navegação consistentes entre aplicações distintas."],
    ],
    "en-US": [
      ["Commercial project · Development and integrations", "I worked on Santuário Nacional’s headless storefront from its early stages, integrating VTEX IO and FastStore."],
      ["My contributions", [
        "Built wishlist features.",
        "Implemented filters and features on product listing pages.",
        "Built features for product detail pages.",
        "Integrated product reviews through Trustvox.",
        "Customized authentication flows.",
        "Built a Pixel App to redirect users between platforms.",
        "Investigated service worker and navigation issues.",
        "Fixed inconsistencies in state management and the minicart.",
        "Built newsletter components and institutional pages.",
      ]],
      ["Technical challenges", "Integrating external services and maintaining consistent authentication, state, and navigation across separate applications."],
    ],
  },
  "sigma-tools": {
    "pt-BR": [
      ["Projeto comercial · Evolução de funcionalidades", "Atuei na evolução da loja da Sigma Tools, desenvolvendo funcionalidades comerciais, melhorando a usabilidade e mantendo componentes existentes."],
      ["Minhas contribuições", [
        "Desenvolvi e melhorei o fluxo de Quick Order.",
        "Implementei páginas institucionais.",
        "Melhorei a navegação e a organização dos menus.",
        "Refatorei e mantive os estilos da loja.",
        "Implementei melhorias de usabilidade e corrigi inconsistências visuais e funcionais.",
      ]],
      ["Desafios técnicos", "Manter o código existente, reutilizar componentes e evoluir a loja preservando o funcionamento dos fluxos já estabelecidos."],
    ],
    "en-US": [
      ["Commercial project · Feature development", "I helped evolve the Sigma Tools storefront by building commerce features, improving usability, and maintaining existing components."],
      ["My contributions", [
        "Built and improved the Quick Order flow.",
        "Implemented institutional pages.",
        "Improved navigation and menu organization.",
        "Refactored and maintained storefront styles.",
        "Improved usability and fixed visual and functional inconsistencies.",
      ]],
      ["Technical challenges", "Maintaining existing code, reusing components, and improving the storefront while preserving established workflows."],
    ],
  },
  marim: {
    "pt-BR": [
      ["Projeto comercial · Homologação e qualidade de software", "Participei da homologação da loja da Marim, com foco na validação de funcionalidades e na qualidade da jornada de compra."],
      ["Minhas contribuições", [
        "Homologuei funcionalidades comerciais e validei o comportamento da aplicação.",
        "Identifiquei e investiguei inconsistências.",
        "Verifiquei requisitos funcionais.",
        "Colaborei com a equipe de desenvolvimento na resolução de problemas.",
      ]],
      ["Desafios técnicos", "Identificar regressões, validar regras de negócio e verificar a qualidade das funcionalidades avaliadas."],
    ],
    "en-US": [
      ["Commercial project · Acceptance testing and software quality", "I took part in acceptance testing for Marim’s storefront, focusing on feature validation and the quality of the shopping journey."],
      ["My contributions", [
        "Performed acceptance testing for commerce features and validated application behavior.",
        "Identified and investigated inconsistencies.",
        "Verified functional requirements.",
        "Worked with the development team to resolve issues.",
      ]],
      ["Technical challenges", "Identifying regressions, validating business rules, and assessing the quality of the features under review."],
    ],
  },
};
