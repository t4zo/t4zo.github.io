# t4zo.github.io

Portfólio pessoal e profissional de **Tácio de Souza Campos** (`@t4zo`), construído do zero com **TanStack Start**, **React 19**, **TypeScript** e **Tailwind CSS v4**.

## Scripts

```bash
npm run dev        # Servidor de desenvolvimento na porta 3000
npm run build      # Build de produção + pré-renderização estática em dist/client
npm run typecheck  # Verificação de tipos TypeScript
npm run preview    # Pré-visualização local do build
```

Usa a versão do Node indicada em `.nvmrc`.

## Idiomas

Português em `/` e inglês em `/en/`. Quem chega com o navegador em inglês vai direto para `/en/`, e a escolha feita no seletor do topo prevalece nas próximas visitas. Os textos ficam em `src/i18n/messages.ts`.

## Projetos

Os projetos ficam em `src/data/projects.ts`, nos dois idiomas. Os que já estão prontos, mas ainda fora do site, ficam em `src/data/upcoming-projects.ts`; para publicar um, importe-o em `projects.ts` e inclua-o em `PUBLISHED`.

## Publicação

Toda PR passa por verificação de tipos e build. Ao entrar na `main`, só o conteúdo de `dist/client` vai para a branch `gh-pages`.
