# 🛒 Compras — Monorepo

> Ecossistema de aplicações de **compras, listas de mercado e promoções**. Um único repositório, quatro aplicações.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![Node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)

## 🎯 App-carro-chefe

**[lista-compras-pro](apps/lista-compras-pro)** é a aplicação principal e a única em desenvolvimento ativo: listas de compras com histórico de preços, comparação entre mercados e offline-first (Ionic + Vue + Capacitor).

As restantes apps estão **congeladas** (mantidas como registo/portfólio, sem desenvolvimento nem correções planeadas). Não foram apagadas; podem ser retomadas se houver decisão de produto.

## 📱 Aplicações

| App | Stack | Descrição | Estado |
|---|---|---|---|
| [**lista-compras-pro**](apps/lista-compras-pro) | Ionic + Vue + Capacitor | Listas de compras com histórico de preços, comparação entre mercados e offline-first | 🟢 Carro-chefe · 1.0.0 |
| [**mercado**](apps/mercado) | Ionic + Vue + Capacitor | App de mercado (lista e gestão de compras) | 🧊 Congelada · 0.0.1 |
| [**pechinchoso**](apps/pechinchoso) | React Native + Expo | Ecossistema de promoções em Portugal | 🧊 Congelada · 1.0.0 |
| [**shopping-manager**](apps/shopping-manager) | React + TypeScript | Gestor de compras web | 🧊 Congelada · 0.1.0 |

## ⚠️ Dados de exemplo

As apps semeiam **dados de exemplo** na primeira utilização (produtos, preços, promoções e stock ilustrativos, assinalados como exemplo na interface/código). Não são preços nem ofertas reais de mercado — nenhuma fonte real de promoções está ligada.

## 🏗️ Estrutura

```
compras/
├── apps/                 # Aplicações (cada uma independente)
│   ├── lista-compras-pro/   # App principal — listas de compras
│   ├── mercado/             # Congelada
│   ├── pechinchoso/         # Congelada (Expo)
│   └── shopping-manager/    # Congelada (web)
├── packages/             # Bibliotecas partilhadas (em construção)
│   └── shared/
└── README.md
```

## 🚀 Como correr

Cada aplicação é **independente** — tem o seu próprio `package.json` e lockfile.

```bash
# Lista Compras Pro (Ionic) — carro-chefe
cd apps/lista-compras-pro
npm install
npm run dev          # ou: npm run build && npx cap sync
npm run test:unit -- --run
```

## 🔐 Segurança

- `.gitignore` cobre keystores (`*.keystore`, `*.jks`, `*.p12`) e `.env*`.
- Um `release.keystore` esteve no histórico e foi removido. **Remover não é rodar**: a chave deve ser considerada comprometida e substituída por uma nova antes de qualquer release assinada (ação do dono).
- Nunca commitar segredos; usar variáveis de ambiente.

## 🧭 Roadmap

- [x] Consolidar as aplicações de compras num monorepo
- [x] Remover segredos (`release.keystore`) e artefactos de build do histórico
- [x] Escolher app-carro-chefe (lista-compras-pro) e congelar as restantes
- [x] Assinalar dados seed/promoções como exemplo
- [ ] Rodar a chave de assinatura Android (dono)
- [ ] CI na raiz do monorepo para a lista-compras-pro (o workflow atual vive dentro da app e o GitHub só corre workflows da raiz)
- [ ] Biblioteca partilhada em `packages/shared` (tipos, utils de preços/mercados)
- [ ] Testes e2e da app-carro-chefe

## 📄 Licença

MIT © [Wellison Oliveira](https://github.com/mannowell)
