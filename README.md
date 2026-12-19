# OTT Challenge

Projeto de uma plataforma de streaming baseado no [desafio técnico](PT_CHALLENGE.md). O backend usa Express, TypeScript, Prisma e SQLite. O primeiro caso de uso é o cadastro de usuários; login, perfis e frontend vêm nas próximas etapas.

## Rodar o backend

Esta etapa foi verificada com Node.js 24.12.0 e npm 11.6.2.

```bash
cd backend
npm ci
```

Copie `.env.example` para `.env` dentro de `backend` (no PowerShell: `Copy-Item .env.example .env`). O `.env` aponta para o banco SQLite local e não entra no Git. Depois execute:

```bash
npm run db:migrate
npm run db:generate
npm run dev
```

No PowerShell, se `npm run db:migrate` terminar com `Schema engine error` sem detalhes, rode `$env:RUST_LOG = 'info'` e repita o comando. Isso contorna um [problema relatado no Prisma 7 com SQLite](https://github.com/prisma/orm/issues/29355).

Com o servidor iniciado, abra `http://localhost:3000/health`. A resposta esperada é:

```json
{"status":"ok"}
```

Para cadastrar um usuário, envie `POST http://localhost:3000/users` com JSON:

```json
{"email":"novo@exemplo.com","password":"uma-senha-bem-longa"}
```

O sucesso responde HTTP 201 com `id` e `email`. Dados inválidos respondem 400; email já cadastrado responde 409. A senha é salva como hash Argon2id e nunca aparece na resposta.

Para conferir tipos e testes, em outro terminal dentro de `backend`, execute:

```bash
npm run typecheck
npm test
```

`npm ci` instala as versões registradas em `package-lock.json`. `db:migrate` aplica as migrations do Prisma ao SQLite. `db:generate` gera o cliente Prisma tipado. `npm run dev` executa `src/server.ts` com `tsx` e reinicia o processo quando o código muda. `typecheck` verifica TypeScript sem gerar JavaScript. `npm test` executa os testes com Vitest.

## Arquivos principais

- `backend/prisma/schema.prisma` define o modelo `User`; `backend/prisma/migrations/` guarda o SQL de criação da tabela.
- `backend/src/app.ts` cria o Express e registra as rotas.
- `backend/src/server.ts` inicia o app na porta 3000.
- `backend/src/modules/user/` separa validação, controller HTTP, service e repository de usuários.
