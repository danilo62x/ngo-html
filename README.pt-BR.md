# ONG / HTML

[Read in English](./README.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) ![Free](https://img.shields.io/badge/price-free-brightgreen)

Plataforma de ONG/captação em HTML + Tailwind: campanhas com meta de arrecadação, doação única/recorrente, transparência, e gestão (campanhas, doações, doadores, projetos) com dashboard de arrecadação. i18n pt-BR/en/es, PWA, dark mode.

## Destaques

- Campanhas com barra de meta de arrecadação
- Doação única e recorrente
- Doadores, projetos e voluntários
- Dashboard: arrecadação, recorrentes, meta%
- i18n pt-BR/en/es, PWA, dark mode

## Telas em destaque

- Campanhas: Meta e progresso
- Doar: Única ou recorrente
- Doadores: Histórico e recorrência
- Dashboard: Arrecadação por causa

## Stack

- HTML5
- JavaScript
- Tailwind CSS v4
- ApexCharts

## Requisitos

- Node.js 20 ou mais novo, com npm

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento mostra a URL local para abrir.

Conta de demonstração:

- `gestor@ong.org` / `demo123`

## Build de produção

```bash
npm run build
```

Gera o pacote de produção em `dist/`; para conferir localmente, `npm run preview`. Qualquer hospedagem estática serve; para as rotas no cliente, redirecione caminhos desconhecidos para `index.html`.
Gera as páginas e assets otimizados em `dist/`. Os arquivos HTML também funcionam servidos direto por qualquer servidor estático.

## Estrutura do projeto

```
16 HTML pages at the root
assets/
```

## Outras tecnologias

Este template também existe em outras 4 tecnologias, com as mesmas telas e a mesma identidade visual. Todas são gratuitas:

- React 19: https://github.com/danilo62x/ngo-react
- Vue 3: https://github.com/danilo62x/ngo-vue3
- Angular 19: https://github.com/danilo62x/ngo-angular
- Laravel 11: https://github.com/danilo62x/ngo-laravel

Mais templates gratuitos (painéis admin, sistemas por segmento e apps Flutter): https://github.com/danilo62x?tab=repositories

## Licença

[MIT](./LICENSE), copyright 2026 Danilo Quinelato.
