# Site da Chopp Moc

Página única, feita com Vite.

## Rodar no computador

```bash
npm install
npm run dev
```

Abra http://localhost:5174.

## Publicar

```bash
npm run deploy
```

O comando gera a pasta `dist`, envia para o S3 e limpa o cache do CloudFront.

## Onde fica cada coisa

- `index.html`: textos, seções, SEO.
- `src/pagina.css`: visual.
- `src/pagina.js`: abertura do barril, menu, sabores do Ice Jazz e calculadora.
- `public/img`: imagens dos produtos, logos e fotos da fábrica.
- `public/quadros`: quadros da animação do barril (`m` celular, `g` computador, `x` alta definição).
- `public/fontes`: Big Shoulders Display e Instrument Sans.

## O que se muda com mais frequência

- **Preços do Ecobier, do vinho Haller e do Ice Jazz:** em `index.html` (`class="precos"`, no texto e em `data-zap` ou `data-v`) e em `src/pagina.js` (`PR`, na ordem barril de 50 L, barril de 30 L).
- **Litros por pessoa:** em `src/pagina.js`, `TX` (por duração da festa) e `FT` (percentual por bebida).

A versão anterior, em React, continua em `src/App.jsx` e `src/components`, mas não é mais usada pela página.
