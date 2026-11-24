# Meu Portfólio

Portfólio pessoal de **Victor Queiroz**, desenvolvedor Front-End em início de carreira. A aplicação apresenta quem eu sou, os projetos que desenvolvi durante meus estudos, as tecnologias que utilizo e um formulário para contato direto.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?logo=javascript&logoColor=black)

**Demo ao vivo:** [portfolio-victor-queiroz.vercel.app](https://portfolio-victor-queiroz.vercel.app/)

![Captura de tela do portfólio](meu-portfolio/src/assets/imagens/screenshot.webp)

## Sumário

- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como executar localmente](#como-executar-localmente)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Banco de dados](#banco-de-dados)
- [Scripts disponíveis](#scripts-disponíveis)
- [Deploy](#deploy)
- [Autor](#autor)

## Funcionalidades

- **Página única com seções:** Sobre mim, Projetos, Habilidades, Contato e rodapé, com navegação por âncoras.
- **Projetos dinâmicos:** a lista é carregada de uma tabela no Supabase, então novos projetos aparecem sem alterar o código.
- **Formulário de contato:** envio via Formspree, com validação dos campos, limite de 500 caracteres na mensagem com contador, estado de carregamento no botão e mensagens de sucesso ou erro.
- **Menu responsivo:** navegação com botão de alternância para telas pequenas e atributos de acessibilidade (`aria-label`, `aria-expanded`, `aria-controls`).
- **Estilos modulares:** CSS Modules por componente, mais variáveis globais de tema.

## Tecnologias

| Categoria | Ferramentas |
| --- | --- |
| Interface | React 19, JSX |
| Build e dev server | Vite 8, `@vitejs/plugin-react` |
| Backend como serviço | Supabase (`@supabase/supabase-js`) |
| Formulário de contato | Formspree |
| Estilização | CSS Modules e variáveis CSS |
| Qualidade de código | ESLint (com `react-hooks` e `react-refresh`) |

## Estrutura do projeto

O código da aplicação está na subpasta `meu-portfolio/`.

```text
meu-portfolio/
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── components/
    │   ├── Header/
    │   ├── SobreMim/
    │   ├── Projetos/
    │   ├── CardProjeto/
    │   ├── Habilidades/
    │   ├── Contato/        # Contato e Formulario
    │   └── Footer/
    ├── hooks/
    │   └── useInput.jsx    # estado e handlers do formulário
    ├── service/
    │   └── supabase.js     # cliente do Supabase
    ├── styles/             # global.css e variaveis.css
    └── assets/             # ícones e imagens
```

## Como executar localmente

**Pré-requisitos:** Node.js (versão LTS recente) e npm.

```bash
# 1. Clone o repositório
git clone https://github.com/QueirozVictor/Meu-Portfolio.git

# 2. Entre na pasta da aplicação
cd Meu-Portfolio/meu-portfolio

# 3. Instale as dependências
npm install

# 4. Crie o seu .env a partir do modelo e preencha os valores
cp .env.example .env

# 5. Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação ficará disponível no endereço exibido no terminal (por padrão, `http://localhost:5173`).

## Variáveis de ambiente

O projeto precisa de credenciais próprias, então o `.env` não faz parte do repositório. Em `meu-portfolio/` existe o arquivo `.env.example`, com os nomes das variáveis. Copie-o para `.env` e preencha com os dados da sua conta no [Supabase](https://supabase.com/) e no [Formspree](https://formspree.io/):

```env
VITE_SUPABASE_URL=url-do-seu-projeto-supabase
VITE_SUPABASE_PUBLISHABLE_KEY=sua-chave-publica-do-supabase
VITE_FORMSPREE_URL=https://formspree.io/f/seu-id-de-formulario
```

| Variável | Descrição |
| --- | --- |
| `VITE_SUPABASE_URL` | URL do projeto no Supabase |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Chave pública (publishable) do Supabase |
| `VITE_FORMSPREE_URL` | Endpoint do formulário criado no Formspree |

> Nunca versione o `.env` com seus valores reais. Em produção, configure essas variáveis no painel da plataforma de deploy.

## Banco de dados

A seção de projetos lê a tabela `Projetos` do Supabase, ordenada por `id`. Colunas utilizadas pela aplicação:

| Coluna | Uso |
| --- | --- |
| `id` | Identificador e ordem de exibição |
| `nome` | Título do card |
| `imagem` | URL da imagem do projeto |
| `descricao` | Texto de apresentação do projeto |
| `link` | URL do botão "Demo" |

Como a chave pública fica exposta no navegador, mantenha o Row Level Security ativo e permita apenas leitura (`SELECT`) nessa tabela.

Para rodar o projeto com a sua própria conta, crie a tabela no **SQL Editor** do Supabase:

```sql
create table public."Projetos" (
  id bigint generated always as identity primary key,
  nome text not null,
  imagem text,
  descricao text,
  link text
);

alter table public."Projetos" enable row level security;

create policy "Leitura publica dos projetos"
  on public."Projetos"
  for select
  to anon
  using (true);
```

Depois, cadastre os seus projetos na tabela (pelo **Table Editor** do Supabase) para que apareçam na página.

## Scripts disponíveis

Execute dentro de `meu-portfolio/`:

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento com HMR |
| `npm run build` | Gera a build de produção na pasta `dist` |
| `npm run preview` | Serve localmente a build de produção |
| `npm run lint` | Executa o ESLint no projeto |

## Deploy

Por ser um projeto Vite, pode ser publicado em plataformas como Vercel ou Netlify. Configure:

- **Diretório raiz:** `meu-portfolio`
- **Comando de build:** `npm run build`
- **Diretório de saída:** `dist`
- **Variáveis de ambiente:** as três listadas acima

## Autor

**Victor Queiroz**
Desenvolvedor Front-End

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/victor-queiroz-a80abb1b5/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/QueirozVictor)