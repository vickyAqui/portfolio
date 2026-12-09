# 💼 Portfolio - Victoria Peixoto

<div align="center">
  
  ![Portfolio Banner](https://img.shields.io/badge/Portfolio-Live-purple?style=for-the-badge)
  ![React](https://img.shields.io/badge/React-19.1.1-61DAFB?style=for-the-badge&logo=react)
  ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css)
  ![Vite](https://img.shields.io/badge/Vite-7.2.0-646CFF?style=for-the-badge&logo=vite)
  
  **Um portfólio editorial em papel lilás, construído com React, Tailwind CSS e Vite**
  
  [🌐 Ver Demo](https://vickyAqui.github.io/portfolio-vicky/) • [📧 Contato](mailto:galaxy.o.peixoto@gmail.com) • [💼 LinkedIn](https://www.linkedin.com/in/victoria-peixoto-de-oliveira-154970356/)

</div>

---

## ✨ Sobre o Projeto

Portfólio pessoal desenvolvido para apresentar minhas habilidades como desenvolvedora Full Stack. A direção visual é de **caderno editorial**: papel lilás, tinta quase preta, linhas finas, fichas, carimbos e tipografia com personalidade — sem gradientes, vidro ou brilhos. Disponível em **Português e Inglês**.

### 🎯 Principais Características

- 🌍 **Bilíngue** - Suporte completo para Português e Inglês, incluindo título da aba e `lang`
- 📐 **Estética editorial** - Grade visível, sombras sólidas, réguas e numeração de seção
- 🔤 **Tipografia autoral** - Bricolage Grotesque, Instrument Sans, Newsreader e IBM Plex Mono
- 📱 **Responsivo** - Layout testado de 390px a 1440px, sem overflow horizontal
- 🧭 **Navegação com scroll-spy** - A seção atual fica destacada no menu
- ♿ **Acessibilidade** - Foco visível, rótulos ARIA, menu com Esc e respeito a `prefers-reduced-motion`
- ⚡ **Performance** - Build otimizado com Vite

---

## 🚀 Tecnologias Utilizadas

<div align="center">

| Frontend | Estilização | Ferramentas |
|----------|-------------|-------------|
| ![React](https://img.shields.io/badge/-React-61DAFB?style=flat-square&logo=react&logoColor=black) | ![Tailwind CSS](https://img.shields.io/badge/-Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white) | ![Vite](https://img.shields.io/badge/-Vite-646CFF?style=flat-square&logo=vite&logoColor=white) |
| ![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) | ![CSS3](https://img.shields.io/badge/-CSS3-1572B6?style=flat-square&logo=css3) | ![Git](https://img.shields.io/badge/-Git-F05032?style=flat-square&logo=git&logoColor=white) |
| ![React Icons](https://img.shields.io/badge/-React_Icons-61DAFB?style=flat-square&logo=react&logoColor=black) | ![PostCSS](https://img.shields.io/badge/-PostCSS-DD3A0A?style=flat-square&logo=postcss&logoColor=white) | ![ESLint](https://img.shields.io/badge/-ESLint-4B32C3?style=flat-square&logo=eslint) |

</div>

---

## 📂 Estrutura do Projeto

```
portfolio-vicky/
├── src/
│   ├── components/       # Componentes React
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── SectionHeading.jsx
│   │   └── Skills.jsx
│   ├── contexts/         # Context API
│   │   └── LanguageContext.jsx
│   ├── hooks/            # Hooks customizados
│   │   └── useActiveSection.js
│   ├── translations/     # Arquivos de tradução
│   │   └── translations.js
│   ├── App.jsx           # Componente principal
│   ├── main.jsx          # Entry point
│   └── index.css         # Estilos globais e componentes
├── public/               # Arquivos públicos (favicon)
├── .github/workflows/    # Deploy automático no GitHub Pages
├── tailwind.config.js    # Cores, fontes e sombras
├── vite.config.js        # Configuração Vite
└── package.json          # Dependências
```

---

## 🛠️ Instalação e Uso

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn

### Passos para Instalação

1. **Clone o repositório**
   ```bash
   git clone https://github.com/vickyAqui/portfolio-vicky.git
   cd portfolio-vicky
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Execute o projeto em modo de desenvolvimento**
   ```bash
   npm run dev
   ```

4. **Acesse no navegador**
   ```bash
   http://localhost:5173
   ```

### Build para Produção

```bash
npm run build        # gera dist/ para pré-visualização local
npm run build:docs   # gera docs/, pasta publicada pelo GitHub Pages
```

Para publicar uma atualização, gere a pasta `docs/` e envie o commit:

```bash
npm run build:docs
git add docs
git commit -m "build: publica o site"
git push
```

---

## 🎨 Seções do Portfolio

### 🏠 Hero
Abertura em formato de capa: nome em display, apresentação, foto em moldura de papel e um pequeno quadro de números.

### 👤 Sobre Mim
Citação em serifa, texto de apresentação e uma “ficha rápida” com localização, status, educação e momento atual.

### 💻 Habilidades
Inventário em três colunas (Frontend, Backend, Ferramentas) com medidor de conforto por tecnologia, legenda e lista de ferramentas do dia a dia.

### 📁 Projetos
Projeto em destaque e um arquivo de projetos em lista, com tecnologias, links para código e um convite final para o GitHub.

### 📧 Contato
Ficha de contato com disponibilidade, e-mail, localização e redes, além de um formulário que abre o app de e-mail com a mensagem pronta.

---

## 🌍 Sistema de Tradução

O portfólio possui suporte completo para **Português** e **Inglês**, com alternância instantânea pelo seletor `PT / EN` no menu.

**Implementação:**
- Context API para gerenciamento de estado
- Arquivo centralizado de traduções
- Tradução de todos os componentes, textos, título da aba e atributo `lang`

---

## 📱 Responsividade

O design é totalmente responsivo e otimizado para:
- 📱 Smartphones (390px+)
- 📱 Tablets (768px+)
- 💻 Laptops (1024px+)
- 🖥️ Desktops (1440px+)

---

## ✅ Qualidade

```bash
npm run lint    # ESLint
npm run build   # Build de produção
```

O layout foi verificado em 390px, 768px e 1440px: sem overflow horizontal, menu mobile funcional, troca de idioma e scroll-spy ativos, console sem erros.

---

## 🎯 Próximas Melhorias

- [ ] Integração com EmailJS para envio direto do formulário
- [ ] Modo escuro (Dark Mode)
- [ ] Filtros por tecnologia no arquivo de projetos
- [ ] Sistema de CMS para projetos
- [ ] Testes automatizados de acessibilidade

---

## 👩‍💻 Sobre Mim

**Victoria Peixoto** - Desenvolvedora Full Stack

Estudante de Desenvolvimento de Sistemas na ETEC Cidade Tiradentes, apaixonada por criar soluções digitais inovadoras com Python, Java, Django, Flask e Spring Boot.

---

## 📞 Contato

<div align="center">

[![GitHub](https://img.shields.io/badge/-GitHub-181717?style=for-the-badge&logo=github)](https://github.com/vickyAqui)
[![LinkedIn](https://img.shields.io/badge/-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/victoria-peixoto-de-oliveira-154970356/)
[![Email](https://img.shields.io/badge/-Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:galaxy.o.peixoto@gmail.com)

</div>

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

<div align="center">
  
  **Feito com 💜 por Victoria Peixoto**
  
  ⭐ Se você gostou deste projeto, considere dar uma estrela!

</div>
