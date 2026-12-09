# Portfólio de Vitória Souza

Portfólio em Next.js com versões em português brasileiro e inglês americano.

## Desenvolvimento

```sh
npm ci
npm run dev
```

Acesse `http://localhost:3000`. A raiz usa a preferência escolhida no cabeçalho ou os idiomas do navegador. As rotas `/pt-BR` e `/en-US` podem ser compartilhadas diretamente. Os estudos de caso usam `/{idioma}/projetos/{id}`.

Os dados em português ficam em `src/data/portfolio.js` e `src/data/services.js`. As traduções estão em `src/data/content.js` e `src/data/interface.js`. As duas versões de cada estudo ficam em `src/data/studies.js`. Os currículos em PDF ficam em `public/curriculo.pdf` e `public/resume-en.pdf`.

## Verificação

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Defina `PORTFOLIO_SITE_URL` durante o build com a origem pública do site para gerar URLs canônicas, alternates e imagens Open Graph absolutas. Na Vercel, o projeto também aceita `VERCEL_PROJECT_PRODUCTION_URL`.
