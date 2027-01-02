# Meu Portfólio

Este é meu primeiro projeto de portfólio. Sou desenvolvedor Front-End em início de carreira. A aplicação apresenta um pouco sobre mim, projetos que desenvolvi durante meus estudos, as tecnologias que utilizo e um formulário de contato.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?logo=javascript&logoColor=black)

**Acesse o portfólio:** [Deploy na Vercel](https://portfolio-victorqueiroz.vercel.app/)

> **Versão 2.0** — novo layout escuro e minimalista, com animações, parallax e rolagem fluida pensada para o mobile. Veja o [histórico de versões](#histórico-de-versões).

![Captura de tela do portfólio — versão 2.0](meu-portfolio/src/assets/imagens/screenshot-v2.jpg)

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
- [Histórico de versões](#histórico-de-versões)
- [Autor](#autor)

## Funcionalidades

- **Seções navegáveis:** Início, Habilidades, Projetos e Contato, com navegação por âncoras e rolagem suave.
- **Header com efeito de vidro:** fica fixo no topo e mostra uma barra de progresso de leitura conforme a página é rolada. No mobile, exibe apenas o logo e o botão Contato.
- **Animações e parallax:** entrada animada no topo, brilhos de fundo com efeito parallax e elementos que surgem ao rolar (com `IntersectionObserver` e `requestAnimationFrame`, compatíveis também com Safari/iOS). Tudo é desativado para quem usa "reduzir movimento" no sistema.
- **Faixa de tecnologias:** lista de tecnologias rolando em loop infinito abaixo do topo.
- **Trilha de habilidades:** as habilidades aparecem como uma trilha de evolução em etapas (Base → Lógica → Interfaces → Dados & deploy → Back-end), com destaque para o estudo atual de Python rumo ao fullstack.
- **Projetos dinâmicos:** a lista de projetos é carregada de uma tabela do Supabase e exibida em cards que se empilham ao rolar.
- **Contato com transição:** a seção mostra um botão Contato que, ao ser clicado, troca suavemente para o formulário com assunto (criar minha própria página, contratar serviço ou tirar dúvidas), e-mail e mensagem. O envio é feito pelo Formspree, com limite de 500 caracteres e mensagens de envio, sucesso ou erro.
- **Estilos modulares:** utiliza CSS Modules nos componentes e variáveis CSS globais.

## Tecnologias

| Categoria | Ferramentas |
| --- | --- |
| Interface | React 19, JSX |
| Build e servidor de desenvolvimento | Vite 8, `@vitejs/plugin-react` |
| Banco de dados | Supabase (`@supabase/supabase-js`) |
| Formulário de contato | Formspree |
| Estilização | CSS Modules, variáveis CSS e fontes Geist / Geist Mono |
| Animações | CSS (keyframes e transições), `IntersectionObserver` e `requestAnimationFrame` |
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
    │   ├── Header/             # Header fixo com barra de progresso
    │   ├── Background/         # Fundo decorativo com parallax
    │   ├── SobreMim/           # Seção inicial (hero)
    │   ├── Faixa/              # Faixa de tecnologias em loop
    │   ├── Habilidades/        # Trilha de evolução
    │   ├── Projetos/
    │   ├── CardProjeto/
    │   ├── Contato/            # Botão Contato + formulário com transição
    │   ├── Reveal/             # Anima elementos ao entrarem na tela
    │   └── Footer/
    ├── hooks/
    │   ├── useInput.jsx        # Estado e funções do formulário
    │   └── useScrollProgress.jsx # Acompanha a rolagem para as animações
    ├── lib/
    │   └── data.js             # Etapas da trilha e lista da faixa de tecnologias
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

### Currículo para download

O botão **Currículo ↓** busca na tabela `Curriculo` a versão marcada como ativa e baixa o PDF guardado no **Supabase Storage**. Enquanto não houver versão ativa, o botão aparece desabilitado com o texto "Currículo em breve".

| Coluna | Uso |
| --- | --- |
| `id` | Identificador |
| `versao` | Nome da versão (ex.: `2027-01`) |
| `arquivo_url` | URL pública do PDF no Storage |
| `ativo` | Marca a versão que o botão baixa |
| `criado_em` | Data de criação (desempata se houver mais de uma ativa) |

```sql
create table public."Curriculo" (
  id bigint generated always as identity primary key,
  versao text not null,
  arquivo_url text not null,
  ativo boolean not null default false,
  criado_em timestamptz not null default now()
);

alter table public."Curriculo" enable row level security;

create policy "Leitura publica do curriculo ativo"
  on public."Curriculo"
  for select
  to anon
  using (ativo = true);
```

Para publicar ou atualizar o currículo:

1. No Supabase, abra **Storage**, crie um bucket **público** chamado `curriculo` e envie o PDF.
2. Copie a URL pública do arquivo (botão **Get URL**).
3. No **Table Editor**, adicione uma linha em `Curriculo` com a `versao`, a `arquivo_url` copiada e `ativo = true`. Ao publicar uma versão nova, marque a anterior como `ativo = false`.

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

## Histórico de versões

### 2.0 — redesign

- Novo layout escuro e minimalista, mantendo a identidade azul-escuro e ciano da versão anterior.
- Animações de entrada, parallax no fundo, barra de progresso de rolagem e elementos que surgem ao rolar.
- Habilidades reorganizadas como trilha de evolução, incluindo o estudo atual de Python para back-end.
- Projetos em cards empilhados e contato com transição do botão para o formulário.
- Fontes Geist e Geist Mono no lugar de Rubik.

### 1.0 — versão inicial

Projeto final do curso de Front-End: seções Sobre Mim, Projetos, Habilidades com ícones e formulário de contato. [Ver captura da versão 1.0](meu-portfolio/src/assets/imagens/screenshot.webp).

## Autor

**Victor Queiroz**  
Desenvolvedor Front-End, estudando Python rumo ao fullstack

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/victor-queiroz-a80abb1b5/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/QueirozVictor)