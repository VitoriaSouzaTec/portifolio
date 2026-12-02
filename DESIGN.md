# DESIGN.md — Full Stack Developer Portfolio

## 1. Missão do agente

Atue como Senior Front-end Engineer e UI Designer especializado em interfaces retro-futuristas. Redesenhe meu portfólio existente com máxima fidelidade à imagem de referência SYSTEM.REF fornecida junto deste documento. A imagem é a fonte de verdade visual; este documento especifica como adaptar seu conteúdo e implementar estados não visíveis nela.

Antes de alterar código, inspecione o repositório, stack, rotas, componentes, conteúdo, assets e dependências. Preserve funcionalidades, links reais, SEO e informações profissionais verificadas. Reutilize a stack existente; não migre frameworks sem autorização. Implemente de fato, não entregue apenas um plano.

## 2. Direção visual obrigatória

Retro-Futuristic Brutalism + CRT Terminal UI + Industrial Typography. A interface deve parecer um terminal de engenharia de software com acabamento editorial, não um dashboard SaaS nem um jogo. Reproduza a composição, escala, contraste e textura da referência. Não substitua a identidade por um tema cyberpunk neon.

- Fundo quase preto, grid pontilhado muito discreto e scanlines horizontais.
- Tipografia de display extremamente larga, pesada, geométrica, em caixa alta.
- Branco levemente acinzentado e laranja avermelhado industrial.
- Bordas retas de 1–2px; sombras deslocadas rígidas, sem blur.
- Tipografia monoespaçada para navegação, descrição, metadados e botões.
- Fotografia real da proprietária em preto e branco, em janela retrô vertical.
- Nada de gradientes decorativos, glassmorphism, cards arredondados, blobs, emojis, glow neon ou ícones gigantes.

## 3. Design tokens

Valores aproximados a partir da imagem, não extraídos do CSS original:

```css
:root {
  --bg: #0b0b0b;
  --surface: #141414;
  --text: #e8e8e8;
  --muted: #a0a0a0;
  --accent: #f04408;
  --border: #353535;
  --grid: rgba(255,255,255,.07);
  --radius: 0px;
  --content-width: 1280px;
  --font-display: 'Unbounded', sans-serif;
  --font-mono: 'IBM Plex Mono', monospace;
}
```

Use Unbounded 800/900 ou outra fonte expandida legalmente disponível que se aproxime da referência. Avalie Druk Wide ou Monument Extended apenas se já houver licença. Ajuste largura visual, tracking e peso; não aceite uma sans-serif convencional como equivalente. IBM Plex Mono ou Space Mono para textos técnicos. Carregue apenas pesos necessários e use font-display: swap. Não dependa de fontes sem licença.

## 4. Geometria da referência

A captura tem aproximadamente 1293 × 801 px. A barra superior de navegador/preview não pertence ao site: não a reproduza. O header real começa aproximadamente em y=44 na captura. As medidas abaixo são alvos visuais aproximados, não dimensões fixas para todas as telas.

| Elemento | Alvo na captura |
|---|---|
| Margens laterais do conteúdo | 10–11% da largura |
| Header | 60px de altura |
| Hero | duas colunas, cerca de 73% / 23%, com gap |
| Título | x=137, y=270, largura ~745px |
| Janela da foto | x=938, y=194, largura ~230px, altura ~485px |
| Descrição | x=137, y=485, largura ~430px |
| CTA | x=137, y=592, ~172 × 54px |
| Próxima seção | início próximo de y=766 |

Em desktop, centralize o conteúdo com width: 80%; max-width: var(--content-width). Use grid com minmax(0, 1fr) e coluna da foto de aproximadamente 22–23%. Hero com padding vertical generoso (~88px) e alinhamento central. Não transforme a foto em um círculo nem coloque o título centralizado. A primeira dobra deve mostrar a composição completa e sugerir a seção seguinte.

## 5. Header

Barra horizontal escura, ligeiramente mais clara que o fundo, com borda inferior discreta e scanlines sutis. Três regiões: wordmark à esquerda, navegação central, status à direita.

- Wordmark: `VITORIA.DEV` em display expandida, branca, peso alto. Pode usar o nome/branding existente se houver.
- Links: `PROJECTS`, `EXPERIENCE`, `LAB`, `CONTACT`.
- Status: `SYSTEM ONLINE` ou `AVAILABLE FOR WORK` somente se essa disponibilidade for verdadeira. Não invente métricas de CPU ou uptime; se usar relógio, deve ser real e identificado.
- Links devem funcionar e ter foco visível. Menu mobile acessível, com o mesmo estilo.

## 6. Hero — prioridade máxima

Estrutura visual:

```text
[ INITIALIZING PROTOCOL... ]

FULL STACK                 ┌─ PORTRAIT_01.JPG ─ □ × ┐
DEVELOPER                  │                       │
& ENGINEER                 │   FOTO REAL P&B       │
                           │                       │
Building reliable software │                       │
from interface to backend. └───────────────────────┘

[ EXPLORE PROJECTS ]
```

O texto `& ENGINEER` é uma opção visual; prefira `FULL STACK / DEVELOPER` e uma terceira linha `& BUILDER` se for necessário evitar sugerir cargo ou formação não comprovados. Não invente senioridade. Preserve três linhas de impacto semelhantes à referência.

- Primeira linha branca; segunda linha laranja; terceira linha branca.
- Título display com font-size fluido, aproximadamente 60–68px em viewport de 1293px; line-height ~0.95–1.02; peso 800–900; tracking ajustado à fonte. As linhas devem ocupar visualmente a maior parte da coluna, sem overflow. Não aplique scaleX que invada a fotografia.
- Eyebrow monoespaçada de 14–16px com colchetes e espaçamento inferior de 18–24px.
- Descrição monoespaçada de 15–16px, line-height 1.6, largura máxima ~430px, contraste legível.
- Texto sugerido: `Building reliable digital products across frontend, backend and software architecture. Focused on maintainability, performance and real-world solutions.`
- CTA laranja sólido, texto preto em caixa alta, borda clara e sombra rígida deslocada de 3–4px. Hover pode deslocar o botão 2px; sem animações elásticas.
- CTA leva à seção de projetos.

### Janela da fotografia

Use o arquivo de retrato real já existente ou fornecido pela proprietária. Não gere nem substitua seu rosto. Foto vertical, grayscale, object-fit: cover, enquadramento natural, fundo escuro. Janela com borda clara dupla ou interna, barra de título cinza clara de ~28px, texto preto monoespaçado `PORTRAIT_01.JPG` e três pequenos símbolos de janela à direita. Sombra rígida laranja de 3px no lado direito e inferior. Proporção geral aproximada 0.48 (largura/altura). Símbolos puramente decorativos devem ter aria-hidden e não fingir serem botões. Se não houver foto disponível, preserve o espaço e informe o asset faltante.

## 7. Texturas CRT

Use CSS, não imagens pesadas. Grid de pontos no fundo e scanlines muito sutis em camada sem interação:

```css
body {
  background-color: var(--bg);
  background-image: radial-gradient(var(--grid) .7px, transparent .7px);
  background-size: 26px 26px;
}
.crt-layer::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(to bottom,
    transparent 0px, transparent 2px,
    rgba(0,0,0,.13) 2px, rgba(0,0,0,.13) 3px);
  opacity: .5;
}
```

Ajuste o efeito para lembrar a imagem, especialmente sobre título, foto e header. Não prejudique contraste nem leitura. Não use flicker, glitch contínuo, distorção forte, cursor customizado obrigatório ou animações que atrapalhem a navegação. Respeite prefers-reduced-motion.

## 8. Seções abaixo da dobra

A imagem não mostra essas seções completas. Estenda a mesma linguagem visual, sem alegar que são cópias do original. Use contêineres retangulares, divisórias, índices, rótulos monoespaçados e títulos grandes.

### 01 / SELECTED PROJECTS

Apresente projetos como arquivos de engenharia: `PROJECT_01`, título, problema, solução, stack, decisões técnicas e links reais. Cards retangulares com borda fina e imagens de projetos existentes. Hover com borda laranja. Priorize ChamaVet como produto próprio, quando houver conteúdo e assets confirmados. Descreva arquitetura, autenticação, banco, testes e decisões somente quando efetivamente implementados. Não exponha segredos, dados de clientes ou código proprietário.

### 02 / EXPERIENCE

Linha do tempo técnica, com empresa, cargo real, período e contribuições. Destaque experiência em e-commerce, VTEX IO/FastStore, React e TypeScript, incluindo Marisa e Santuário Nacional se já constarem no conteúdo autorizado. Não invente métricas, cargos ou resultados. Diferencie experiência profissional de projetos pessoais.

### 03 / TECH STACK

Matriz técnica em grid, com categorias FRONTEND, BACKEND, DATABASE, TESTING e DEVOPS. Use competências verificadas no portfólio e repositório. Evite barras de porcentagem arbitrárias. Não apresente Java/Spring como experiência profissional se forem estudos.

### 04 / LAB & ARCHITECTURE

Projetos experimentais, estudos de arquitetura, CI/CD, testes e documentação. Links para GitHub quando públicos e reais. Não simule terminal interativo se não houver funcionalidade útil.

### 05 / CONTACT

Título forte, e-mail, GitHub, LinkedIn e currículo se já disponíveis. CTA funcional. Rodapé com identidade visual do header, sem links falsos.

## 9. Responsividade e acessibilidade

- Desktop: preservar a composição de duas colunas e margens da referência.
- Tablet: reduzir gaps e tamanho do título; empilhar quando não houver espaço suficiente.
- Mobile: header compacto, hero em coluna, título fluido sem corte, descrição, CTA e foto abaixo. Manter bordas e textura. Não comprimir a foto nem causar scroll horizontal.
- Testar em 360, 390, 768, 1024, 1280, 1440 e 1920px.
- HTML semântico, um h1, hierarquia de headings, navegação por teclado, alt da fotografia e foco visível. Contraste WCAG AA para textos e controles. Ajustar cores aproximadas quando necessário.
- Manter idioma consistente. A proposta visual usa inglês, mas preserve o idioma existente ou traduções existentes; não introduza um sistema de i18n sem necessidade.

## 10. Engenharia e entrega

Reutilize componentes e tokens, evite duplicação e dependências desnecessárias. Separe Header, Hero, PortraitWindow, SectionHeading, ProjectCard, Experience, TechStack e Footer conforme convenções do projeto. Se Next.js, use otimização de imagens e fontes compatível com a configuração atual; evite client components desnecessários. Preserve SEO, metadados, links sociais e performance.

Execute os scripts existentes de lint, typecheck, testes e build. Não alegue sucesso em comandos que não executou. Se houver ferramenta de navegador, capture a primeira dobra em 1293 × 801 e compare lado a lado com a imagem de referência, desconsiderando a barra de preview. Faça ajustes de tipografia, alinhamento, proporção, cor e textura antes de concluir. Capture também mobile. Se não houver navegador, informe a limitação e faça validação estática.

## 11. Critérios de aceite

- [ ] A primeira dobra é imediatamente reconhecível como a referência SYSTEM.REF.
- [ ] Título largo em três linhas, branco/laranja/branco, alinhado à esquerda.
- [ ] Fotografia real em janela retrô vertical, à direita no desktop.
- [ ] Fundo preto pontilhado e scanlines discretas.
- [ ] Header, CTA e espaçamento próximos à referência.
- [ ] Nenhum visual genérico de SaaS, cards arredondados ou neon excessivo.
- [ ] Conteúdo profissional verdadeiro, sem dados inventados.
- [ ] Links funcionais, layout responsivo, acessibilidade e build validados.

Ao finalizar, informe arquivos alterados, decisões tomadas, validações realizadas, pendências e diferenças visuais ainda existentes. A prioridade é fidelidade visual à imagem, sem sacrificar usabilidade ou integridade do projeto.
