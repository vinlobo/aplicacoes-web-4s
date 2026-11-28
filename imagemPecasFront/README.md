# Imagem Peças - Front-end

Front-end em Next.js (App Router, TypeScript e Tailwind) do projeto Imagem Peças.

## Como executar

1. Suba o back-end (`imagemPecasBack`) na porta 8080 e o banco PostgreSQL (`docker compose up -d`).
2. Neste diretório, rode:

```bash
npm install
npm run dev
```

3. Acesse http://localhost:3000

## Telas

- `/login` e `/cadastro`: telas visuais, com validação no navegador (ainda sem autenticação no back-end).
- `/galeria`: busca por nome/tag e formato, com cards das imagens.
- `/formulario`: envio de nova imagem (nome, tags e arquivo PNG, JPEG ou GIF de até 30 MB).
