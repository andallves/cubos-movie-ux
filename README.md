# Cubos Movies

Bem-vindo ao **Cubos Movies**, um projeto de desafio front-end onde o objetivo é construir uma página de filmes interativa e responsiva. Este projeto foi desenvolvido para praticar e demonstrar habilidades em HTML, CSS, JavaScript e integração com APIs.

## Visão Geral

O **Cubos Movies** é uma aplicação web que permite aos usuários explorar informações sobre filmes populares, buscar filmes específicos e visualizar detalhes como sinopse, elenco, avaliações e muito mais. A interface é projetada para ser intuitiva e fácil de usar, proporcionando uma experiência agradável ao usuário.

## Funcionalidades

- **Listagem de Filmes Populares**: Exibe uma lista de filmes populares obtidos de uma API.
- **Busca de Filmes**: Busca por título enquanto você digita (com espera de 400 ms para não sobrecarregar a API), com paginação dos resultados.
- **Filtros**: Gênero, classificação etária, ano, nota, duração, idioma, popularidade, diretor, elenco, plataforma de streaming e país de origem.
- **Detalhes do Filme**: Ao clicar em um filme, o usuário é direcionado para uma página com detalhes completos sobre o filme.
- **Design Responsivo**: A página é totalmente responsiva, garantindo uma boa experiência em dispositivos móveis, tablets e desktops.

## Tecnologias Utilizadas

- **HTML5**: Estruturação da página.
- **CSS3**: Estilização e design responsivo.
- **JavaScript**: Interatividade e manipulação do DOM.
- **React com Typescript**: Criação dos componentes.
- **ESLint**: Para padronização de código
- **Styled Components**: Para estilização.
- **Axios**: Para consumo de APIs
- **API de Filmes**: Integração com uma API de filmes (TMDB) para obter dados em tempo real.
- **Git**: Controle de versão do projeto.

## Como Executar o Projeto

1. **Clone o repositório e instale as dependências**:
   ```bash
   git clone https://github.com/andallves/cubos-movie-ux.git
   cd cubos-movie-ux
   npm install
   ```

2. **Configure a chave da API do TMDB**: copie o `.env.example` para `.env` e preencha a chave
   (gerada em https://www.themoviedb.org/settings/api). O `.env` não vai para o repositório.
   ```bash
   cp .env.example .env
   ```

3. **Execute o projeto**:
   ```bash
   npm run dev
   ```

4. **Rode os testes unitários** (Vitest + Testing Library):
   ```bash
   npm test
   ```

## Estrutura do projeto
```
cubos-movies/
│── src/                 # Código-fonte principal
│   ├── assets/          # Imagens, fontes e outros arquivos estáticos
│   ├── components/      # Componentes reutilizáveis da aplicação
│   ├── enums/           # Definições de enums TypeScript
│   ├── hooks/           # Hooks reutilizáveis (ex.: debounce da busca)
│   ├── routes/          # Configuração das rotas da aplicação
│   │   ├── index.tsx    # Definição principal das rotas
│   ├── services/        # Serviços para chamadas de API e lógica de negócio
│   ├── styles/          # Arquivos de estilização global (CSS, SCSS, etc.)
│   ├── test/            # Configuração e utilitários dos testes
│   ├── templates/       # Layouts e templates reutilizáveis
│   ├── types/           # Definições de tipos TypeScript
│   ├── utils/           # Funções utilitárias e helpers
│   ├── App.styles.ts    # Estilos do layout principal
│   ├── App.tsx          # Componente raiz da aplicação
│   ├── main.tsx         # Ponto de entrada do React
│   ├── vite-env.d.ts    # Definições de ambiente do Vite
```

##  Licença
Este projeto está licenciado sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## Contato
Se você tiver alguma dúvida ou sugestão, sinta-se à vontade para entrar em contato:

**Nome**: Andre Alves

**Email**: andrealves10a@gmail.com

**GitHub**: andallves


