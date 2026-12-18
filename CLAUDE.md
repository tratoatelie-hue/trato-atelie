# Instruções para o Claude neste repositório

- A dona do projeto é designer e está aprendendo desenvolvimento: explique decisões em português simples e sem jargão desnecessário.
- Textos do app, comentários e commits em português do Brasil.
- Fonte da verdade do visual: Figma "Trato Ateliê — App (wireframes)", página "UI · Trato Ateliê". Siga as cores que estão lá; não invente paleta.
- Cores e medidas só via tokens em `src/styles/tokens.css` (nunca hex solto nos componentes).
- Toda ação de botão precisa dos estados: normal, pressionado, desativado e carregando (componente `Botao`).
- Respeite `prefers-reduced-motion`.
- Antes de publicar: `npm run build` precisa passar sem erros.
