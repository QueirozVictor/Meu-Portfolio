// Trilha de evolução exibida na seção Habilidades.
// `atual: true` destaca a etapa que está sendo estudada agora.
export const etapas = [
  {
    id: 1,
    fase: "Base",
    itens: [
      { nome: "HTML", desc: "Semântica e estrutura" },
      { nome: "CSS", desc: "Layouts responsivos, CSS Modules" },
    ],
  },
  {
    id: 2,
    fase: "Lógica",
    itens: [
      { nome: "JavaScript", desc: "Arrays, eventos, validação" },
      { nome: "TypeScript", desc: "Tipagem de dados" },
    ],
  },
  {
    id: 3,
    fase: "Interfaces",
    itens: [
      { nome: "React", desc: "Componentes, props, hooks" },
      { nome: "Next.js", desc: "Aplicações web completas" },
    ],
  },
  {
    id: 4,
    fase: "Dados & deploy",
    itens: [
      { nome: "SQL + Supabase", desc: "Tabelas, consultas, integração" },
      { nome: "Git · Vite · Vercel", desc: "Versionamento, build, publicação" },
    ],
  },
  {
    id: 5,
    fase: "Agora · Back-end",
    atual: true,
    itens: [
      { nome: "Python", desc: "Estudando agora, para o back-end" },
      { nome: "Rumo ao Fullstack", desc: "Meu objetivo: front + back" },
    ],
  },
];

// Tecnologias da faixa animada abaixo do hero (`destaque` fica mais claro).
export const faixa = [
  { nome: "HTML" },
  { nome: "CSS" },
  { nome: "JavaScript" },
  { nome: "TypeScript", destaque: true },
  { nome: "React", destaque: true },
  { nome: "Next.js", destaque: true },
  { nome: "Python", destaque: true },
  { nome: "Git" },
  { nome: "Vercel" },
  { nome: "Supabase" },
  { nome: "SQL" },
  { nome: "Vite" },
];
