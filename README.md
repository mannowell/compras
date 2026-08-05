# 🛒 Compras — Monorepo

> Ecossistema de aplicações de **compras, listas de mercado e promoções**. Um único repositório, quatro aplicações.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![Node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)

## 📱 Aplicações

| App | Stack | Descrição | Estado |
|---|---|---|---|
| [**lista-compras-pro**](apps/lista-compras-pro) | Ionic + Vue + Capacitor | Listas de compras com histórico de preços, comparação entre mercados e sincronização offline-first | 🟢 1.0.0 |
| [**mercado**](apps/mercado) | Ionic + Vue + Capacitor | App de mercado (lista e gestão de compras) | 🟡 0.0.1 |
| [**pechinchoso**](apps/pechinchoso) | React Native + Expo | Ecossistema de promoções em Portugal | 🟢 1.0.0 |
| [**shopping-manager**](apps/shopping-manager) | React + TypeScript | Gestor de compras web | 🟡 0.1.0 |

## 🏗️ Estrutura

```
compras/
├── apps/                 # Aplicações (cada uma independente)
│   ├── lista-compras-pro/   # App principal — listas de compras
│   ├── mercado/             # App de mercado
│   ├── pechinchoso/         # Promoções (Expo)
│   └── shopping-manager/    # Gestor web
├── packages/             # Bibliotecas partilhadas (em construção)
│   └── shared/
└── README.md
```

## 🚀 Como correr

Cada aplicação é **independente** — tem o seu próprio `package.json` e lockfile. Nada de raízes partilhadas por enquanto (monorepo progressivo: primeiro unificar o código, depois partilhar bibliotecas).

```bash
# Lista Compras Pro (Ionic)
cd apps/lista-compras-pro
npm install
npm run dev          # ou: npm run build && npx cap sync

# Pechinchoso (Expo)
cd apps/pechinchoso
npm install
npx expo start

# Shopping Manager (React web)
cd apps/shopping-manager
npm install
npm run dev
```

## 🧭 Roadmap

- [x] Consolidar as 5 aplicações de compras num monorepo
- [x] Remover segredos (`release.keystore`) e artefactos de build do histórico
- [ ] CI unificado (lint + build por app)
- [ ] Biblioteca partilhada em `packages/shared` (tipos, utils de preços/mercados)
- [ ] READMEs padronizados por app
- [ ] Testes e2e por aplicação

## 📄 Licença

MIT © [Wellison Oliveira](https://github.com/mannowell)
