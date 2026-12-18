# Trato Ateliê — app

App (PWA) do Trato Ateliê: alunos registram o barro que usam, veem o extrato do mês e, nas próximas versões, gerenciam aulas e reposições.

Design: Figma "Trato Ateliê — App (wireframes)", página **UI · Trato Ateliê**.

## Como funciona

- **React + Vite**: as telas são componentes React; o Vite monta o app.
- **PWA**: o plugin `vite-plugin-pwa` gera o manifesto (nome, ícone, cores) e o service worker. No celular, "Adicionar à tela de início" instala o app.
- **Dados**: nesta versão ficam no próprio aparelho (exemplo). A próxima etapa liga o **Supabase** (banco e login).
- **Publicação**: o Cloudflare Pages lê este repositório e publica sozinho a cada mudança.

## Rodar no computador

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a versão final em dist/
```

## Onde mexer

| O quê | Arquivo |
|---|---|
| Cores, fontes, cantos, velocidade das animações | `src/styles/tokens.css` (espelha as variáveis "Trato · Cores" do Figma) |
| Visual das telas | `src/styles/app.css` |
| Telas | `src/screens/` (veja a seção Telas) |
| Tipos e preços de barro | `src/data/barros.ts` |
| Ícone do app | `public/icone.svg` → depois rode `npm run icons` |

## Interações

- **Botões**: encolhem 3% e escurecem ao toque; ficam apagados quando falta informação; mostram um círculo girando enquanto salvam.
- **Lista de barros**: abre e fecha deslizando.
- **Confirmação**: título e textos entram com um pequeno salto.
- Quem ativa "Reduzir movimento" no celular vê tudo sem animação.

## Telas

Todas as telas do Figma estão no protótipo, com dados de exemplo.
Abra **/telas** no app para ver a lista e abrir qualquer uma direto.

- Aluno: `src/screens/` e `src/screens/aluno/`
- Equipe: `src/screens/equipe/`
- Tablet da sala: `src/screens/sala/`
- Peças comuns (painel de baixo, campos, interruptor, etiquetas…): `src/components/ui.tsx`

## Próximos passos

1. Ligar o Supabase (alunos, tipos de barro, registros, login por convite).
2. Telas de convite, criação de acesso e aceite das regras.
3. Tablet da sala (modo sala) e telas da equipe.
4. Trocar as fotos provisórias dos barros (catálogo Terra Nova) pelas fotos do ateliê.
