# Meu Portfólio

Este é meu primeiro projeto de portfólio. Sou desenvolvedor Front-End em início de carreira. A aplicação apresenta um pouco sobre mim, projetos que desenvolvi durante meus estudos, as tecnologias que utilizo e um formulário de contato.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?logo=javascript&logoColor=black)

**Acesse o portfólio:** [Deploy na Vercel](https://portfolio-victorqueiroz.vercel.app/)

![Captura de tela do portfólio](meu-portfolio/src/assets/imagens/screenshot.webp)

## Sumário

- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Projetos](#projetos)
- [Como executar localmente](#como-executar-localmente)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Banco de dados](#banco-de-dados)
- [Scripts disponíveis](#scripts-disponíveis)
- [Deploy](#deploy)
- [Autor](#autor)

## Funcionalidades

- **Seções navegáveis:** Sobre Mim, Projetos, Habilidades e Contato, com navegação por âncoras.
- **Menu responsivo:** adapta a navegação a telas menores e maiores.
- **Projetos dinâmicos:** a lista de projetos é carregada de uma tabela do Supabase.
- **Formulário de contato:** envia mensagens pelo Formspree, valida os campos, limita a mensagem a 500 caracteres e informa os estados de envio, sucesso ou erro.
- **Estilos modulares:** utiliza CSS Modules nos componentes e variáveis CSS globais.

## Tecnologias

| Categoria | Ferramentas |
| --- | --- |
| Interface | React 19, JSX |
| Build e servidor de desenvolvimento | Vite 8, `@vitejs/plugin-react` |
| Banco de dados | Supabase (`@supabase/supabase-js`) |
| Formulário de contato | Formspree |
| Estilização | CSS Modules e variáveis CSS |
| Qualidade de código | ESLint, `react-hooks` e `react-refresh` |

## Estrutura do projeto

O código da aplicação está na pasta `meu-portfolio/`.

```text
meu-portfolio/
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
└── src/
    ├── assets/                 # Ícones e imagens
    ├── components/
    │   ├── Header/
    │   ├── SobreMim/
    │   ├── Projetos/
    │   ├── CardProjeto/
    │   ├── Habilidades/
    │   ├── Contato/
    │   └── Footer/
    ├── hooks/
    │   └── useInput.jsx        # Estado e funções do formulário
    ├── service/
    │   └── supabase.js         # Cliente do Supabase
    ├── styles/                 # Estilos globais e variáveis
    ├── App.jsx
    └── main.jsx
```

## Projetos

- **Controle Mensal:** protótipo de controle financeiro desenvolvido com Next.js. O projeto explora persistência de dados no LocalStorage, operações CRUD, usabilidade e boas práticas.
- **Micro Front-End:** projeto desenvolvido durante os estudos de Front-End na EBAC para demonstrar a comunicação entre micro front-ends com Module Federation. O Cardápio dispara, pelo `window`, um evento global com o item escolhido. O componente de Pedido escuta esse evento e atualiza o carrinho. O micro container integra e renderiza as aplicações do Cardápio e do Pedido.
- **Loja Virtual:** catálogo demonstrativo de produtos de tecnologia, com busca por nome e seleção de produtos de informática e acessórios. A interface permite visualizar produtos e adicionar itens temporariamente para experimentar o catálogo.

## Como executar localmente

**Pré-requisitos:** Node.js em uma versão LTS recente e npm.

Clone o repositório e acesse a pasta da aplicação:

```bash
git clone https://github.com/QueirozVictor/Meu-Portfolio.git
cd Meu-Portfolio/meu-portfolio
npm install
```

Crie o arquivo `.env` com as variáveis descritas na seção [Variáveis de ambiente](#variáveis-de-ambiente).

No Windows PowerShell, você pode copiar o arquivo de exemplo com:

```powershell
Copy-Item .env.example .env
```

No macOS ou Linux, use:

```bash
cp .env.example .env
```

Depois de preencher as variáveis no `.env`, inicie o servidor:

```bash
npm run dev
```

A aplicação ficará disponível no endereço informado no terminal — normalmente, `http://localhost:5173`.

## Variáveis de ambiente

O arquivo `.env` não deve ser enviado ao repositório. A pasta `meu-portfolio/` contém um `.env.example` com os nomes das variáveis. Copie esse arquivo para `.env` e preencha os valores com as informações do seu projeto no [Supabase](https://supabase.com/) e do seu formulário no [Formspree](https://formspree.io/):

```env
VITE_SUPABASE_URL=url-do-seu-projeto-supabase
VITE_SUPABASE_PUBLISHABLE_KEY=sua-chave-publica-do-supabase
VITE_FORMSPREE_URL=https://formspree.io/f/seu-id-de-formulario
```

| Variável | Descrição |
| --- | --- |
| `VITE_SUPABASE_URL` | URL do projeto no Supabase |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Chave pública do Supabase |
| `VITE_FORMSPREE_URL` | Endpoint do formulário criado no Formspree |

> Nunca envie ao repositório um arquivo `.env` com valores reais. No deploy, configure as variáveis de ambiente no painel da plataforma de hospedagem.

## Banco de dados

A seção de projetos lê os dados da tabela `Projetos` no Supabase e os ordena pelo campo `id`. A aplicação utiliza estas colunas:

| Coluna | Uso |
| --- | --- |
| `id` | Identificador e ordem de exibição |
| `nome` | Título do projeto |
| `imagem` | URL da imagem do projeto |
| `tecnologias` | Tecnologias utilizadas no projeto |
| `descricao` | Descrição do projeto |
| `link` | URL da demonstração |
| `github` | URL do repositório |

Para usar seu próprio projeto Supabase, crie a tabela pelo **SQL Editor**:

```sql
create table public."Projetos" (
  id bigint generated always as identity primary key,
  nome text not null,
  imagem text,
  tecnologias text[],
  descricao text,
  link text,
  github text
);

alter table public."Projetos" enable row level security;

create policy "Leitura publica dos projetos"
  on public."Projetos"
  for select
  to anon
  using (true);
```

A política acima permite leitura pública dos projetos. Mantenha o Row Level Security (RLS) ativo e não habilite permissões de escrita pública. Depois, adicione os projetos pelo **Table Editor** do Supabase.

## Scripts disponíveis

Execute estes comandos dentro da pasta `meu-portfolio/`:

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento com atualização automática |
| `npm run build` | Gera a versão de produção na pasta `dist` |
| `npm run preview` | Executa uma prévia local da versão de produção |
| `npm run lint` | Analisa o código com o ESLint |

## Deploy

O projeto pode ser publicado na Vercel ou em outra plataforma compatível com Vite. Configure:

- **Diretório raiz:** `meu-portfolio`
- **Comando de build:** `npm run build`
- **Diretório de saída:** `dist`
- **Variáveis de ambiente:** configure as três variáveis listadas acima

O portfólio publicado está disponível em [portfolio-victorqueiroz.vercel.app](https://portfolio-victorqueiroz.vercel.app/).

## Autor

**Victor Queiroz**  
Desenvolvedor Front-End

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/victor-queiroz-a80abb1b5/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/QueirozVictor)