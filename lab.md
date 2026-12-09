# Engineering Lab — Fase 01: Interface e prototipação

## Contexto

Quero adicionar ao meu portfólio profissional uma plataforma chamada Engineering Lab, dedicada à demonstração prática de conhecimentos em Engenharia de Software, Arquitetura de Software e System Design.

O projeto será desenvolvido progressivamente como um laboratório de estudos e experimentação técnica.

## Objetivo desta fase

Construir exclusivamente a experiência visual e a estrutura de navegação da plataforma, permitindo visualizar o produto antes de implementar suas regras de negócio.

## Análise inicial

Antes de implementar:

- Analise a estrutura atual do repositório.
- Identifique o design system existente.
- Identifique os componentes reutilizáveis.
- Verifique as dependências instaladas.
- Preserve as funcionalidades atuais do portfólio.
- Apresente um plano de implementação antes de modificar arquivos.

## Identidade visual

Preserve a identidade Modern Brutalism do portfólio existente.

Utilize:

- Tipografia expressiva.
- Layout predominantemente monocromático.
- Bordas finas e elementos geométricos.
- Estética de documentação técnica.
- Diagramas arquiteturais.
- Numeração de experimentos.
- Hierarquia visual clara.
- Animações discretas.
- Responsividade.
- Suporte aos idiomas já existentes no portfólio.

Evite a aparência genérica de dashboards administrativos e templates de SaaS.

## Navegação

Adicionar uma entrada chamada Engineering Lab à navegação principal.

Criar as rotas:

- `/engineering-lab`
- `/engineering-lab/architecture`
- `/engineering-lab/architecture/playground`

Adapte as rotas à estrutura de internacionalização existente, se necessário.

## Página principal

A página Engineering Lab deverá apresentar:

- Título e descrição da plataforma.
- Apresentação do propósito educacional e experimental.
- Catálogo de áreas de conhecimento.
- Experimentos disponíveis.
- Experimentos em desenvolvimento.
- Links para documentação e código-fonte, quando disponíveis.

### Áreas de conhecimento

1. Software Architecture
2. Design Patterns & Principles
3. System Design
4. Database Engineering
5. Reliability & Quality
6. DevOps & Infrastructure

Apenas Software Architecture estará disponível inicialmente. As demais deverão apresentar o estado Coming Soon.

## Primeiro laboratório: Architecture Playground

Construir uma interface de experimentação contendo:

- Seletor de arquitetura.
- Área central de visualização de diagramas.
- Painel lateral de configurações.
- Controles de simulação de falhas.
- Área de métricas.
- Área de logs de eventos.
- Comparação de características arquiteturais.
- Seção de documentação.
- Seção de trade-offs.
- Seção de decisões arquiteturais.

### Arquiteturas inicialmente representadas

- Monolith
- Modular Monolith
- Microservices

### Modos de navegação

- Learn: fundamentos e documentação.
- Simulate: interface de experimentação.
- Experiment: implementação real e resultados futuros.

## Restrições obrigatórias

Esta etapa é exclusivamente visual.

- Não implementar o motor de simulação.
- Não implementar regras de domínio.
- Não implementar algoritmos de propagação de falhas.
- Não implementar padrões de projeto apenas para demonstrar conhecimento.
- Não criar APIs ou bancos de dados.
- Não adicionar autenticação.
- Não criar métricas fictícias apresentadas como resultados reais.
- Identificar claramente dados demonstrativos como mock ou preview.
- Não criar abstrações desnecessárias.
- Não realizar refatorações fora do escopo.

A lógica de engenharia será implementada manualmente pela desenvolvedora em etapas posteriores.

## Organização do código

Mantenha os componentes de apresentação separados dos dados demonstrativos.

Prepare pontos de integração para um futuro motor de simulação, sem definir antecipadamente sua arquitetura interna.

Não escolha padrões arquiteturais complexos sem necessidade.

## Critérios de aceite

- O portfólio existente continua funcionando.
- A navegação permite acessar o Engineering Lab.
- O catálogo de áreas está disponível.
- O Architecture Playground possui uma interface navegável.
- A experiência é responsiva.
- Os dados demonstrativos estão identificados.
- O código está organizado e legível.
- Lint, TypeScript e testes existentes continuam passando.

## Entrega

Ao finalizar, apresente:

1. Arquivos criados e modificados.
2. Componentes reutilizados.
3. Dependências adicionadas e justificativas.
4. Decisões técnicas tomadas.
5. Pontos de integração para implementação futura.
6. Instruções para executar localmente.
7. Limitações da implementação atual.