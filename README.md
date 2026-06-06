# authTodo

Projeto de estudo para entender, na pratica, como Next.js, React e tRPC se conectam em uma aplicacao full-stack tipada.

A aplicacao atual implementa um fluxo simples de usuarios: listar usuarios e criar novos usuarios por meio de procedures do tRPC consumidas pela interface em React.

## Objetivo

Este repositorio nao foi pensado como produto final. Ele serve como laboratorio para aprender os conceitos centrais de:

- App Router do Next.js
- Client Components e fluxo de estado no React
- Routers e procedures do tRPC
- Validacao de entrada com Zod
- Comunicacao tipada entre cliente e servidor
- Organizacao por dominio no backend

## O que a aplicacao faz hoje

- Lista usuarios na tela inicial
- Cria novos usuarios por um formulario
- Atualiza a lista apos criar um usuario
- Expoe a API pelo endpoint `/api/trpc`
- Usa tipagem compartilhada entre backend e frontend via `AppRouter`

## Observacoes importantes

No estado atual, este projeto ainda e propositalmente simples:

- os usuarios ficam em memoria
- nao existe banco de dados
- nao existe autenticacao real
- o `context` do tRPC ainda esta vazio

Isso e intencional para manter o foco no aprendizado da estrutura.

## Stack

- Next.js 16
- React 19
- TypeScript
- tRPC v11
- Zod

## Estrutura atual

```text
src/
  app/
    api/trpc/[trpc]/route.ts
    components/
      CreateUserForm.tsx
      UserList.tsx
    page.tsx
  client/
    trpc.ts
  server/
    appRouter.ts
    trpc.ts
    routers/
      user.ts
```

## Fluxo da aplicacao

1. A interface React dispara uma chamada pelo `trpcClient`.
2. A request vai para `/api/trpc`.
3. O Next.js recebe essa request no route handler.
4. O `appRouter` encaminha a chamada para o router de dominio.
5. A procedure executa a regra no servidor.
6. O resultado volta para o React e atualiza a UI.

## Principais arquivos

- `src/server/trpc.ts`: inicializacao do tRPC e helpers base
- `src/server/routers/user.ts`: procedures do dominio de usuarios
- `src/server/appRouter.ts`: router raiz da aplicacao
- `src/app/api/trpc/[trpc]/route.ts`: ponte HTTP entre Next.js e tRPC
- `src/client/trpc.ts`: cliente tRPC tipado
- `src/app/components/UserList.tsx`: leitura de usuarios na interface
- `src/app/components/CreateUserForm.tsx`: criacao de usuarios pela interface

## Como rodar localmente

### Com pnpm

```bash
pnpm install
pnpm dev
```

### Com npm

```bash
npm install
npm run dev
```

Depois, abra:

```text
http://localhost:3000
```

## Aprendizados cobertos ate agora

- montagem de um router tRPC
- composicao de subrouters no `appRouter`
- uso de `query` e `mutation`
- validacao de input com Zod
- integracao do tRPC com App Router do Next.js
- atualizacao da interface apos escrita no servidor

## Proximos passos planejados

- introduzir `context` no tRPC
- entender `protectedProcedure`
- adicionar autenticacao
- conectar banco de dados
- expandir a aplicacao para outros dominios alem de usuarios

## Licenca

Sem licenca definida no momento.
