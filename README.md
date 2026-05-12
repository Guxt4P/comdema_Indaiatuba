# 🌿 COMDEMA Indaiatuba - Portal Ambiental SPA

Bem-vindo ao repositório do **Portal COMDEMA Indaiatuba**, uma Single Page Application (SPA) moderna, rápida e intuitiva desenvolvida para conectar os cidadãos de Indaiatuba às pautas ambientais da cidade.

![Preview do Projeto](imgcomdema.png)

---

## 🚀 Sobre o Projeto

O portal foi concebido com a estética e usabilidade baseada no sistema "Minha Indaiatuba", proporcionando uma experiência familiar e premium aos usuários. O objetivo principal é facilitar o acesso a informações ambientais, eventos ecológicos e, principalmente, oferecer um canal direto de denúncias e alertas para a preservação da cidade.

## 🛠️ Tecnologias Utilizadas

Para garantir performance e fidelidade visual, o projeto utiliza:
- **HTML5 & CSS3** (Estrutura e Estilização Base)
- **Tailwind CSS** (Design System e Responsividade)
- **Vanilla JavaScript** (Lógica de Roteamento, Estado e Renderização)
- **Lucide Icons** (Iconografia Moderna)
- **Glassmorphism Design** (Efeitos de transparência e profundidade)

---

## 📱 Mecânicas e Funcionalidades

### 1. Navegação SPA (Single Page Application)
O portal funciona sem recarregar a página. O `comdemaRouter` gerencia a troca de "views" dinamicamente, garantindo uma navegação fluida entre:
- **Home:** Visão geral com cards de todas as categorias.
- **Comunicação:** Postagens oficiais e notícias do conselho.
- **Educação:** Tutoriais e guias de sustentabilidade.
- **Árvores e Pragas:** Informações técnicas sobre flora local e manejo de pragas.
- **Eventos:** Agenda de mutirões e trilhas.

### 2. Sistema de Alerta (Denúncias) 🚨
A mecânica central do app é o botão vermelho de destaque na barra inferior.
- **Formulário Inteligente:** Permite relatar local, categoria e descrição do problema.
- **Privacidade:** Opção de se identificar ou realizar o alerta de forma anônima.
- **Gamificação de Prioridade:** Ao enviar, o usuário passa por um "Guia de Prioridade" que explica que a **Relevância Social** (likes/apoios de outros vizinhos) faz com que a denúncia suba na fila de fiscalização.

### 3. Engajamento Comunitário
As denúncias aparecem em um feed onde a comunidade pode:
- **Apoiar (Like):** Quanto mais apoios, maior a visibilidade para os órgãos competentes.
- **Compartilhar:** Gerar links para mobilizar vizinhos no WhatsApp.
- **Acompanhar Status:** Cada alerta possui um status (ex: "Recebido", "Em Fiscalização").

### 4. Voluntariado
Uma seção dedicada para quem deseja atuar ativamente no conselho, com um formulário simples de interesse em áreas como Educação Ambiental, Fiscalização ou Apoio Técnico.

---

## 📂 Estrutura do Código

O projeto segue uma arquitetura modular para facilitar a manutenção:

- `index.html`: Ponto de entrada único.
- `js/state.js`: Gerenciamento central de dados e estados da aplicação.
- `js/renderers.js`: Contém todos os "templates" HTML injetados dinamicamente.
- `js/main.js`: Coração da aplicação (Router, UI Handlers e Lógica de Negócio).
- `js/data.js`: Base de dados estática para artigos e conteúdos.
- `style.css`: Estilos customizados e utilitários.

---

## 🏃 Como Rodar

1. Clone o repositório.
2. Abra o arquivo `index.html` diretamente em qualquer navegador moderno.
3. Não é necessário servidor de build ou instalação de dependências pesadas.

---

Desenvolvido com foco na **Sustentabilidade** e **Transparência**. 🌍
✨ *COMDEMA Indaiatuba - Unidos por uma cidade mais verde!*
