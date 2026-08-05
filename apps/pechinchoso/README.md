# 🛍️ Pechinchoso - Ecossistema de Promoções em Portugal

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![Expo](https://img.shields.io/badge/Expo-SDK%2052-000020?style=flat-square&logo=expo&logoColor=white)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.76-61DAFB?style=flat-square&logo=react&logoColor=white)](https://reactnative.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js)](https://nodejs.org/)
[![Version](https://img.shields.io/github/v/release/mannowell/pechinchoso?style=flat-square)](https://github.com/mannowell/pechinchoso/releases)
[![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20iOS%20%7C%20Web-4FC08D?style=flat-square)](https://pechinchoso.pt)

> O **Pechinchoso** é um ecossistema completo focado em compartilhar as melhores promoções, ofertas e descontos disponíveis em Portugal, com foco especial em famílias, imigrantes, estudantes e todos que buscam economizar.

---

## 🎯 Público-Alvo

- **Famílias portuguesas** em busca de economia
- **Imigrantes** (brasileiros, africanos, indianos, ucranianos, etc.)
- **Estudantes** com orçamento limitado
- **Nômades digitais** em Portugal
- **Idosos** que buscam descontos
- **Recém-chegados** ao país

## ✨ Funcionalidades Principais

### 📱 Aplicativo Mobile (React Native + Expo SDK 52)
- **Expo Router**: Sistema de navegação moderno e eficiente
- **Conteúdo Diário**: Temas específicos para cada dia da semana
- **Menu Principal**: Acesso rápido a todas as funcionalidades
- **Grid de Promoções**: Visualização das melhores ofertas
- **Sistema de Posts**: Criação e gerenciamento de promoções
- **Voucher Scanner**: Escanear cupons de desconto
- **Supermarket Comparison**: Comparação de preços entre supermercados

### 🌐 Integrações e Links de Afiliados
- **E-commerce**: Amazon, Temu, TheFork
- **Serviços Bancários**: Revolut, Wise
- **Outros**: HomeExchange e apps úteis
- **Site Oficial**: Curadoria de ofertas e landing pages

### 👑 Clube de Vantagens
- **Planos de Assinatura**: Mensal e Anual
- **Parcerias Reais**: Lojas, clubes, restaurantes
- **Benefícios Exclusivos**: Descontos premium e cashback

### 💬 Comunidade
- **Telegram**: Grupos de discussão e alertas
- **WhatsApp**: Comunicação direta e ofertas exclusivas

---

## 🛠️ Tecnologias

### Aplicação Mobile
- **[[Expo](https://expo.dev/)]** 52 — Plataforma de desenvolvimento
- **[[React Native](https://reactnative.dev/)]** 0.76 — Framework mobile
- **[[React](https://react.dev/)]** 18.3 — Biblioteca para UI
- **[[Expo Router](https://docs.expo.dev/router/)]** 4.0 — Navegação baseada em arquivos
- **[[TypeScript](https://www.typescriptlang.org/)]** — Tipagem estática
- **[[AsyncStorage](https://docs.dev.fkit.dev/react-native/async-storage/)]** — Armazenamento local
- **[[Reanimated](https://docs.swmansion.com/react-native-reanimated/)]** 3.16 — Animações performáticas

---

## 🎨 Identidade Visual

### Paleta de Cores
- **Primária**: #FF6B35 (Laranja vibrante)
- **Secundária**: #2EC4B6 (Verde-azulado)
- **Acento**: #FF9F1C (Amarelo dourado)
- **Neutro**: #F7F7F7 (Cinza claro)
- **Escuro**: #2C2C2C (Preto suave)

### Logo
O logo combina uma sacola de compras estilizada com o símbolo de desconto (%), representando economia e oportunidades.

---

## 📋 Pré-requisitos

- **Node.js** versão 18 ou superior
- **npm** ou **yarn**
- **Expo CLI** versão 7.0 ou superior
- **Android Studio** (para desenvolvimento Android)
- **Xcode** (para desenvolvimento iOS - apenas macOS)
- **JDK 17+** (para desenvolvimento Android)

---

## 🚀 Instalação e Configuração

### 1. Clone o repositório
```bash
git clone https://github.com/mannowell/pechinchoso.git
cd pechinchoso
```

### 2. Instale as dependências
```bash
npm install
# ou
yarn install
```

### 3. Configure as variáveis de ambiente
```bash
cp config/environment.example.js config/environment.js
# Edite o arquivo .env com suas configurações
```

### 4. Inicie o projeto
```bash
npm start
# ou
yarn start
```

### 5. Execute no dispositivo/emulador
- Pressione `a` para Android
- Pressione `i` para iOS
- Pressione `w` para web

---

## 📱 Estrutura do Projeto

```
pechinchoso/
├── app/                       # Expo Router (SDK 52)
│   ├── _layout.js           # Layout principal
│   ├── index.js             # Tela inicial
│   ├── favorites.js         # Tela de favoritos
│   ├── search.js            # Tela de busca
│   ├── store/
│   │   └── [id].js          # Detalhes de uma loja
│   ├── category/
│   │   └── [id].js          # Detalhes de uma categoria
│   └── official/
│       └── index.js         # Conteúdo oficial/verificado
├── assets/                    # Recursos visuais e configurações
│   ├── brand-guidelines.md  # Diretrizes de identidade visual
│   └── logo.svg             # Logo vetorial da marca
├── components/              # Componentes React Native
│   ├── VoucherScanner.js    # Scanner de cupons
│   ├── Header.js            # Cabeçalho com logo e título
│   ├── DailyContent.js      # Conteúdo diário com temas
│   ├── MainMenu.js          # Menu principal de funcionalidades
│   ├── PromotionsGrid.js    # Grid de promoções
│   ├── PostCreator.js       # Criador de novos posts
│   ├── ClubBenefits.js      # Sistema do clube de vantagens
│   └── CategoryMenu.js      # Menu de categorias
├── config/                   # Configurações
│   ├── environment.js       # Configuração ativa
│   ├── environment.example.js # Exemplo de configuração
│   └── affiliateLinks.js    # Links de afiliados e configurações
├── services/                 # Serviços (lógica de negócio)
│   ├── apiService.js        # Comunicação com API
│   ├── scraperService.js    # Web scraping de ofertas
│   ├── favoritesService.js  # Gerenciamento de favoritos
│   └── supermarketService.js # Dados de supermercados
├── scripts/                  # Scripts utilitários
├── app.json                  # Configuração do Expo
├── app.config.js             # Configuração dinâmica do app
├── babel.config.js           # Configuração Babel
├── metro.config.js           # Configuração do Metro
└── package.json              # Dependências do projeto
```

---

## 🔧 Configuração dos Links de Afiliados

Edite o arquivo `config/affiliateLinks.js` para configurar:

- Links do Instagram e site oficial
- URLs de afiliados (Amazon, Temu, TheFork)
- Links de referência bancária (Revolut, Wise)
- Outros serviços e parceiros

## 📊 Sistema de Posts

### Estrutura de um Post
```javascript
{
  id: 1,
  title: 'Título da Promoção',
  description: 'Descrição detalhada',
  category: 'Farmácia',
  discount: '20%',
  image: '💊',
  color: '#E74C3C',
  link: 'https://link-da-oferta.com'
}
```

### Categorias Disponíveis
- Farmácia
- Supermercado
- Moda
- Shopping
- E-commerce
- Amostras
- Restaurantes
- Serviços
- Outros

## 🎭 Temas Diários

- **Segunda**: Segunda das Ofertas
- **Terça**: Terça das Promoções
- **Quarta**: Quarta do Cupom
- **Quinta**: Quinta das Lojas
- **Sexta**: Sexta do Bazar
- **Sábado**: Sábado das Compras
- **Domingo**: Domingo do Descanso

---

## 💰 Modelo de Negócio

### Monetização por Afiliados
- **Amazon**: Comissão por vendas realizadas
- **Temu**: Programa de afiliados
- **TheFork**: Comissão por reservas
- **Revolut**: Bônus por novos usuários
- **Wise**: Programa de referência
- **HomeExchange**: Comissão por assinaturas

### Clube de Vantagens
- **Plano Mensal**: 9.99€/mês
- **Plano Anual**: 99.99€/ano (2 meses grátis)

## 🌍 Localização e Idioma

O app está configurado para o mercado português, mas pode ser facilmente adaptado para outros países através de:

- Configuração de idiomas
- Adaptação de moedas
- Parceiros locais
- Conteúdo regionalizado

## 🔒 Segurança e Privacidade

- Dados dos usuários protegidos
- Links de afiliados seguros
- Conformidade com GDPR
- Política de privacidade transparente

---

## 📈 Roadmap

### Fase 1 (Atual - Expo SDK 52)
- ✅ App básico com funcionalidades principais
- ✅ Sistema de posts e promoções
- ✅ Clube de vantagens
- ✅ Links de afiliados
- ✅ Expo Router implementado
- ✅ React Native 0.76
- ✅ Sistema de favoritos
- ✅ Supermarket Comparison
- ✅ Voucher Scanner

### Fase 2 (Próxima)
- 🔄 Sistema de notificações push
- 🔄 Geolocalização para ofertas próximas
- 🔄 Integração com APIs de parceiros
- 🔄 Sistema de cashback

### Fase 3 (Futuro)
- 📋 Inteligência artificial para recomendações
- 📋 Marketplace interno
- 📋 Sistema de gamificação
- 📋 Expansão para outros países

---

## 🚀 Deploy

```bash
# Export para web
npx expo export --platform web

# Deploy para GitHub Pages
npm run deploy

# Build para Android
npx expo run:android --variant release

# Build para iOS
npx expo run:ios --configuration Release
```

---

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 👤 Autor

**Wellison Oliveira (mannowell)**

[![GitHub](https://img.shields.io/badge/GitHub-mannowell-181717?style=flat-square&logo=github)](https://github.com/mannowell)
[![Upwork](https://img.shields.io/badge/Upwork-Wellison%20Oliveira-6FDA44?style=flat-square&logo=upwork)](https://www.upwork.com/freelancers/mannowell)
[![Portfolio](https://img.shields.io/badge/Portfolio-mannowell.github.io-FF6B35?style=flat-square)](https://mannowell.github.io)

Desenvolvedor Full Stack com experiência em aplicações mobile, web e APIs. Apaixonado por criar soluções que facilitam a vida das pessoas.

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Contato

- **Website**: [pechinchoso.pt](https://pechinchoso.pt)
- **Instagram**: [@pechinchoso.pt](https://instagram.com/pechinchoso.pt)
- **Email**: contato@pechinchoso.pt

## 🙏 Agradecimentos

- Comunidade React Native
- Expo Team
- Todos os parceiros e afiliados
- Usuários que fazem o Pechinchoso crescer

---

**Pechinchoso** - Economizando juntos em Portugal! 🇵🇹💰

*Atualizado para Expo SDK 52 com React Native 0.76*
