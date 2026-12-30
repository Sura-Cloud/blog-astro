# Blog

Um blog feito com [Astro](https://astro.build). Você escreve em Markdown, cada texto tem a sua cor, e há um feed RSS. Cabe no plano Free da Sura.

## Colocar no ar

1. Publique esta pasta na [Sura](https://suracloud.dev). Não há nada para configurar.
2. Ponha o endereço que a Sura deu em `astro.config.mjs` e publique de novo. O feed RSS usa esse endereço.

## Deixar do seu jeito

- Textos: cada arquivo `.md` em `src/content/posts` é um. Copie um, mude as linhas do começo e escreva. `draft: true` esconde o texto.
- Nome e frases do blog: `src/site.js`. Se escrever em português, troque também `lang="en"` em `src/layouts/Page.astro` e `'en'` em `src/posts.js` por `pt-BR`.

## Rodar no seu computador

```sh
npm install
npm run dev
```
