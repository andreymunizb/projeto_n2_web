# Agenda de Eventos IFMS - Projeto N2

## Identificação

**Nome do Projeto:** Agenda de Eventos IFMS
**Autor:** Andrey Muniz Benites

### Descrição

Aplicação do tipo **Progressive Web App (PWA)** desenvolvida como avaliação da N2 para a disciplina de Construção de Páginas Web IV.

O sistema funciona como um portal para que os alunos possam consultar e se inscrever em eventos do campus. O principal foco técnico da aplicação é a arquitetura **Offline First**, permitindo acesso à agenda, visualização de detalhes e gerenciamento de inscrições mesmo sem conexão com a internet, utilizando **LocalStorage** e **Service Workers**.

---

## Funcionalidades

### Listagem de Eventos e Modal de Detalhes

* Exibição dinâmica dos eventos em formato de grid.
* Dados consumidos através de um arquivo `db.json`.
* Imagens renderizadas localmente.
* Modal responsivo com informações completas do evento.

### Busca em Tempo Real

* Campo de pesquisa na tela inicial.
* Filtragem instantânea dos eventos pelo título.

### Gestão de Inscrições

* Permite garantir ou cancelar vagas.
* Feedback visual através de alertas e notificações.

### Armazenamento Offline

* Inscrições armazenadas diretamente no dispositivo do usuário.
* Persistência implementada com Hook customizado.

### PWA Completo

* Manifest configurado.
* Modo standalone.
* Cache automático utilizando Service Worker.

### Monitoramento de Conexão

* Indicador visual de status Online/Offline.
* Avisos em caso de perda de conexão.

### Interface Responsiva

* Desenvolvida com SCSS puro.
* Adaptada para dispositivos móveis e desktops.

---

## Instalação e Execução

Clone o repositório:

```bash
git clone [https://github.com/andreymunizb/projeto_n2_web]
```

Acesse a pasta do projeto:

```bash
cd agenda-ifms
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
```

Para testar o PWA:

```bash
npm run preview
```

---

## Estrutura do Projeto

```text
agenda-ifms/
├── public/
│   ├── db.json
│   ├── favicon.svg
│   ├── foto-figma.png
│   ├── foto-js.jpg
│   ├── foto-react.jpg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── App.jsx
│   ├── main.jsx
│   └── style.scss
│
├── vite.config.js
└── package.json
```

---

## Fluxo da Aplicação

1. O usuário acessa a página inicial.
2. A aplicação realiza a leitura dos eventos em `db.json`.
3. Os eventos são exibidos em cards.
4. O usuário pode pesquisar eventos em tempo real.
5. Ao realizar uma inscrição, os dados são armazenados no LocalStorage.
6. As inscrições ficam disponíveis mesmo sem conexão com a internet.
7. O Service Worker mantém os recursos essenciais armazenados em cache.

---

## Dificuldades Encontradas

* Configuração do `vite-plugin-pwa`.
* Organização da responsividade utilizando apenas SCSS.
* Estruturação dos componentes e gerenciamento de estado com Context API.

---

## Melhorias Futuras

* Sincronização com backend real.
* Utilização da Background Sync API.
* Sistema de notificações Push.
* Integração com autenticação de usuários.

---

## Links

**Figma:**
[https://www.figma.com/design/QMIJRHxmXAxSftWDVY8NXX/Projeto_n2web_base?node-id=3-31&t=xYZNPT9Eo57XAaxE-1]

**GitHub:**
[https://github.com/andreymunizb/projeto_n2_web]
