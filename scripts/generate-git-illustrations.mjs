import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

// Original SVG teaching assets. The GitHub screens are illustrations, not screenshots.
const output = resolve('public/images/git-github');
await mkdir(output, { recursive: true });
const c = {
  ink: '#1f2937',
  muted: '#59636e',
  border: '#d1d9e0',
  paper: '#ffffff',
  bg: '#f6f8fa',
  blue: '#0969da',
  green: '#1a7f37',
  purple: '#8250df',
  amber: '#9a6700',
};
const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const text = (x, y, s, size = 22, fill = c.ink, weight = 400) =>
  `<text x="${x}" y="${y}" font-size="${Number((size * 0.78).toFixed(2))}" xml:space="preserve" fill="${fill}" font-weight="${weight}">${esc(s)}</text>`;
const rect = (x, y, w, h, fill = c.paper, stroke = c.border, r = 12) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const line = (x1, y1, x2, y2, color = c.border, width = 2) =>
  `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
const arrow = (x1, y1, x2, y2, color = c.blue) =>
  `${line(x1, y1, x2, y2, color, 3)}<path d="M${x2 - 10} ${y2 - 6} L${x2} ${y2} L${x2 - 10} ${y2 + 6}" fill="none" stroke="${color}" stroke-width="3"/>`;
const dot = (x, y, label, color = c.blue) =>
  `<circle cx="${x}" cy="${y}" r="16" fill="white" stroke="${color}" stroke-width="4"/>${text(x - 7, y + 6, label, 18, color, 700)}`;
const pill = (x, y, w, label, color = c.blue, bg = '#ddf4ff') =>
  rect(x, y, w, 38, bg, 'none', 19) + text(x + 16, y + 26, label, 19, color, 600);
const lines = (x, y, values, size = 22, fill = c.muted, gap = 32) =>
  values.map((v, i) => text(x, y + i * gap, v, size, fill)).join('');
async function save(name, title, description, height, body) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="${height}" viewBox="0 0 960 ${height}" role="img" aria-labelledby="title desc"><title id="title">${esc(title)}</title><desc id="desc">${esc(description)}</desc><g font-family="Arial, Helvetica, sans-serif">${rect(0, 0, 960, height, c.bg, 'none', 18)}${body}</g></svg>\n`;
  await writeFile(resolve(output, name + '.svg'), svg, 'utf8');
}
const heading = (title, subtitle) =>
  text(36, 50, title, 30, c.ink, 700) + text(36, 86, subtitle, 20, c.muted);

await save(
  'local-remoto',
  'Git e GitHub: local e remoto',
  'Git mantém arquivos e histórico no computador. GitHub hospeda o remoto. Push envia commits; pull busca e integra mudanças.',
  520,
  heading(
    'Duas cópias, um projeto compartilhado',
    'Git é a ferramenta de versionamento. GitHub é uma plataforma de colaboração.',
  ) +
    rect(36, 125, 350, 260) +
    pill(60, 148, 135, 'SEU PC', c.blue) +
    text(60, 226, 'Git · cópia local', 28, c.ink, 700) +
    lines(
      60,
      272,
      ['Arquivos do trabalho', 'Histórico de commits', 'Commits mesmo sem internet'],
      21,
    ) +
    rect(574, 125, 350, 260) +
    pill(598, 148, 165, 'NA INTERNET', c.purple, '#fbefff') +
    text(598, 226, 'GitHub · remoto', 28, c.ink, 700) +
    lines(
      598,
      272,
      ['Repositório compartilhado', 'Revisões e pull requests', 'Acesso da equipe'],
      21,
    ) +
    arrow(403, 224, 556, 224) +
    text(440, 207, 'push', 21, c.blue, 600) +
    line(403, 298, 556, 298, c.purple, 3) +
    `<path d="M413 292 L403 298 L413 304" fill="none" stroke="${c.purple}" stroke-width="3"/>` +
    text(446, 333, 'pull', 21, c.purple, 600) +
    rect(36, 414, 888, 72, '#ddf4ff', 'none') +
    lines(
      60,
      443,
      [
        'Clone: cria a primeira cópia local.',
        'Depois: envie commits e atualize a cópia que já existe.',
      ],
      20,
      c.ink,
      27,
    ),
);

await save(
  'branches-historico',
  'Branches: trabalho paralelo e integração',
  'Commits A e B são compartilhados. Main recebe E, uma correção aprovada. Feature recebe C e D. F integra a tarefa revisada na main.',
  570,
  heading(
    'Uma origem comum. Duas linhas de trabalho.',
    'Cada círculo é um commit. A integração acontece depois da revisão.',
  ) +
    pill(36, 140, 125, 'main', c.green, '#dafbe1') +
    pill(36, 315, 230, 'feature/relatorio', c.purple, '#fbefff') +
    line(110, 230, 840, 230, c.green, 5) +
    `<path d="M300 230 C335 230 340 390 400 390 L610 390 C700 390 725 230 790 230" fill="none" stroke="${c.purple}" stroke-width="5"/>` +
    dot(110, 230, 'A', c.green) +
    dot(300, 230, 'B', c.green) +
    dot(550, 230, 'E', c.green) +
    dot(790, 230, 'F', c.green) +
    dot(425, 390, 'C', c.purple) +
    dot(610, 390, 'D', c.purple) +
    text(240, 195, 'Base comum', 20, c.muted) +
    text(480, 195, 'Correção aprovada', 20, c.muted) +
    text(744, 195, 'Merge', 22, c.green, 600) +
    text(383, 433, 'Alterações da tarefa', 22, c.purple, 600) +
    line(300, 254, 300, 278, c.border) +
    text(36, 501, '1  Criar branch', 22, c.ink, 600) +
    text(345, 501, '2  Desenvolver', 22, c.ink, 600) +
    text(660, 501, '3  Revisar e integrar', 22, c.ink, 600) +
    text(36, 540, 'Enviar a feature ao GitHub não altera a main automaticamente.', 21, c.muted),
);

let roles = heading(
  'Por que separar main, develop e homolog?',
  'Convenção de equipe: estabilidade, integração e validação têm ritmos diferentes.',
);
for (const [i, label, q, why, example, color, bg] of [
  [
    0,
    'main',
    'O que está aprovado?',
    'Referência estável para entregas.',
    'Exemplo: versão 1.0 aprovada.',
    c.green,
    '#dafbe1',
  ],
  [
    1,
    'develop',
    'O que está sendo preparado?',
    'Integra funcionalidades em desenvolvimento.',
    'Exemplo: cupom + busca trabalhando juntos.',
    c.blue,
    '#ddf4ff',
  ],
  [
    2,
    'homolog',
    'O que será validado agora?',
    'Separa uma candidata para testes de aceitação.',
    'Exemplo: conferir se o desconto está correto.',
    c.purple,
    '#fbefff',
  ],
]) {
  const y = 123 + i * 132;
  roles +=
    rect(36, y, 888, 112) +
    pill(56, y + 20, 155, label, color, bg) +
    text(235, y + 31, q, 24, c.ink, 700) +
    text(235, y + 65, why, 21, c.muted) +
    text(235, y + 94, example, 20, color);
}
roles +=
  text(
    36,
    563,
    'Os nomes não são obrigatórios nem criados automaticamente pelo Git.',
    21,
    c.muted,
  ) +
  text(
    36,
    596,
    'Uma branch não cria, por si só, um ambiente de produção ou de testes.',
    21,
    c.muted,
  );
await save(
  'papeis-branches',
  'Papéis convencionados para branches',
  'Main: referência aprovada. Develop: integração. Homolog: candidata em validação. A convenção varia entre equipes.',
  630,
  roles,
);

let flow = heading(
  'Uma funcionalidade até a versão aprovada',
  'Exemplo: um cupom de desconto em uma loja virtual.',
);
const steps = [
  ['feature/cupom', 'Implementar', 'A tarefa fica isolada.', c.amber, '#fff8c5'],
  ['develop', 'Integrar', 'Testar com o restante.', c.blue, '#ddf4ff'],
  ['homolog', 'Validar', 'Negócio confere regras.', c.purple, '#fbefff'],
  ['main', 'Aprovar', 'Referência de entrega.', c.green, '#dafbe1'],
];
steps.forEach(([label, verb, detail, color, bg], i) => {
  const x = 36 + i * 228;
  flow +=
    rect(x, 145, 204, 190) +
    rect(x, 145, 204, 42, bg, 'none') +
    text(x + 15, 173, label, 21, color, 700) +
    text(x + 15, 225, verb, 25, c.ink, 700) +
    text(x + 15, 268, detail, 17, c.muted);
  if (i < 3) flow += arrow(x + 207, 232, x + 224, 232, c.muted);
});
flow +=
  rect(36, 374, 888, 142) +
  text(60, 410, 'Enquanto homolog valida a candidata…', 25, c.ink, 700) +
  lines(
    60,
    448,
    [
      'develop pode receber a próxima tarefa.',
      'Ela só entra na candidata quando a equipe decidir integrá-la.',
    ],
    22,
  ) +
  text(
    36,
    562,
    'Encontrou um erro? Corrigir, testar novamente e sincronizar as branches envolvidas.',
    20,
    c.muted,
  ) +
  text(
    36,
    601,
    'As setas representam integrações revisadas; não há promoção automática.',
    21,
    c.muted,
  );
await save(
  'fluxo-entrega',
  'Fluxo de uma entrega',
  'Feature é integrada a develop, uma candidata é validada em homolog e depois aprovada em main. Outras tarefas podem continuar separadas.',
  635,
  flow,
);

// Smaller UI typography, shared navigation, file rows and realistic controls.
const icon = (x, y, kind, color = c.muted) => {
  const paths = {
    menu: 'M2 4h14M2 9h14M2 14h14',
    repo: 'M3 2h11v14H3zM6 2v14M9 5h2',
    code: 'M6 4L1 9l5 5M12 4l5 5-5 5',
    file: 'M4 1h7l4 4v12H4zM11 1v5h4',
    branch:
      'M5 5v10M5 8c8 0 8-1 8-4M3 3a2 2 0 1 0 4 0a2 2 0 1 0-4 0M3 15a2 2 0 1 0 4 0a2 2 0 1 0-4 0M11 3a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
    copy: 'M6 5h10v12H6zM3 13H1V1h10v2',
    search: 'M12 12l5 5M7 1a6 6 0 1 0 0 12a6 6 0 1 0 0-12',
  };
  return `<g transform="translate(${x},${y})" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[kind]}"/></g>`;
};
const avatar = (x, y, r = 12) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#ddf4ff"/><circle cx="${x}" cy="${y - 3}" r="${r / 3}" fill="#54aeff"/><path d="M${x - r * 0.65} ${y + r * 0.6} Q${x} ${y - r * 0.6} ${x + r * 0.65} ${y + r * 0.6}" fill="#54aeff"/>`;
const chrome = (title, height = 680) =>
  rect(20, 20, 920, height, c.paper, c.border, 10) +
  rect(20, 20, 920, 62, c.bg, c.border, 10) +
  rect(36, 35, 30, 30, c.bg, c.border, 6) +
  icon(43, 41, 'menu') +
  `<circle cx="94" cy="50" r="16" fill="#24292f"/>` +
  text(84, 56, 'GH', 17, 'white', 700) +
  text(126, 56, title, 19, c.ink, 600) +
  rect(598, 35, 236, 30, c.bg, c.border, 6) +
  icon(610, 41, 'search') +
  text(636, 55, 'Type / to search', 16, c.muted) +
  text(854, 56, '+  ▾', 20, c.ink) +
  avatar(910, 50, 14);
const button = (x, y, w, label, green = false) =>
  rect(x, y, w, 34, green ? '#1f883d' : c.bg, green ? '#1a7f37' : c.border, 6) +
  text(x + 12, y + 23, label, 19, green ? 'white' : c.ink, 600);
const field = (x, y, w, value) =>
  rect(x, y, w, 36, c.paper, c.border, 6) + text(x + 12, y + 24, value, 19, c.ink);
const smallLabel = (x, y, w, label) =>
  rect(x, y, w, 22, 'none', c.border, 11) + text(x + 8, y + 15, label, 15, c.muted);
const tabs = (active = 'Code') => {
  let result = '';
  for (const [label, x] of [
    ['Code', 44],
    ['Issues', 136],
    ['Pull requests', 228],
    ['Actions', 370],
    ['Projects', 480],
    ['Settings', 592],
  ]) {
    result += text(x, 116, label, 19, c.ink, label === active ? 600 : 400);
    if (label === active) result += line(x - 8, 136, x + label.length * 8 + 8, 136, '#fd8c73', 3);
  }
  return result + line(20, 138, 940, 138);
};
const repoHeader = () =>
  tabs() +
  icon(46, 169, 'repo') +
  text(75, 184, 'aluno-exemplo / trabalho-arquitetura', 24, c.blue, 600) +
  smallLabel(475, 167, 55, 'Public') +
  button(679, 162, 102, '☆ Star  0') +
  button(795, 162, 105, '      Fork  0') +
  icon(805, 170, 'branch') +
  line(44, 207, 916, 207);
const row = (y, name, message, age) =>
  rect(44, y, 630, 44, c.paper, c.border, 0) +
  icon(58, y + 14, 'file') +
  text(84, y + 28, name, 18, c.ink) +
  text(232, y + 28, message, 16, c.muted) +
  text(601, y + 28, age, 15, c.muted);
const about = () =>
  text(704, 241, 'About', 22, c.ink, 600) +
  lines(704, 272, ['Trabalho prático de', 'Arquitetura de Software'], 17, c.muted, 24) +
  icon(704, 327, 'repo') +
  text(730, 341, 'Readme', 18, c.muted) +
  line(704, 361, 906, 361) +
  text(704, 394, 'Releases', 21, c.ink, 600) +
  text(704, 424, 'No releases published', 16, c.muted) +
  line(704, 445, 906, 445) +
  text(704, 478, 'Packages', 21, c.ink, 600) +
  text(704, 508, 'No packages published', 16, c.muted);
const miniBadge = (x, y, n) =>
  `<circle cx="${x}" cy="${y}" r="12" fill="${c.blue}"/>${text(x - 4, y + 5, n, 16, 'white', 700)}`;
const frameNote = (message) => text(36, 741, message, 19, c.muted);

await save(
  'github-criar',
  'Criar repositório no GitHub — exemplo',
  'Formulário ilustrativo para criar o repositório, escolher visibilidade e incluir um README.',
  765,
  chrome('New repository') +
    text(165, 124, 'Create a new repository', 29, c.ink, 600) +
    text(165, 154, 'A repository contains your project files and revision history.', 18, c.muted) +
    text(165, 184, 'Required fields are marked with an asterisk (*).', 16, c.muted) +
    line(165, 202, 795, 202) +
    text(165, 236, 'Owner *', 18, c.ink, 600) +
    text(430, 236, 'Repository name *', 18, c.ink, 600) +
    field(165, 249, 235, 'aluno-exemplo       ▾') +
    field(430, 249, 365, 'trabalho-arquitetura') +
    miniBadge(820, 267, '1') +
    text(165, 314, 'Description (optional)', 18, c.ink, 600) +
    field(165, 327, 630, 'Trabalho prático de Arquitetura de Software') +
    line(165, 383, 795, 383) +
    `<circle cx="176" cy="410" r="7" fill="white" stroke="${c.blue}" stroke-width="2"/><circle cx="176" cy="410" r="3" fill="${c.blue}"/>` +
    text(197, 415, 'Public', 19, c.ink, 600) +
    text(197, 441, 'Anyone on the internet can see this repository.', 16, c.muted) +
    `<circle cx="176" cy="469" r="7" fill="white" stroke="${c.border}" stroke-width="2"/>` +
    text(197, 474, 'Private', 19, c.ink, 600) +
    text(197, 499, 'You choose who can see and commit to this repository.', 16, c.muted) +
    miniBadge(820, 444, '2') +
    line(165, 519, 795, 519) +
    rect(168, 541, 15, 15, c.blue, 'none', 3) +
    text(170, 552, '✓', 16, 'white', 700) +
    text(197, 554, 'Add a README file', 19, c.ink, 600) +
    text(
      197,
      580,
      'This is where you can write a long description for your project.',
      16,
      c.muted,
    ) +
    miniBadge(820, 552, '3') +
    button(165, 609, 280, 'Add .gitignore: None  ▾') +
    button(465, 609, 330, 'Choose a license: None  ▾') +
    button(618, 655, 177, 'Create repository', true) +
    frameNote('1  Nome do projeto     2  Visibilidade combinada     3  README inicial'),
);

await save(
  'github-clonar',
  'Copiar a URL HTTPS — exemplo',
  'Menu Code aberto com HTTPS selecionado e campo de clonagem com botão de copiar.',
  765,
  chrome('aluno-exemplo / trabalho-arquitetura') +
    repoHeader() +
    button(44, 226, 112, 'main  ▾') +
    text(174, 249, '1 branch     0 tags', 17, c.muted) +
    button(410, 226, 102, 'Go to file') +
    button(551, 226, 123, 'Code  ▾', true) +
    about() +
    rect(44, 278, 630, 48, c.bg) +
    avatar(67, 303, 10) +
    text(87, 309, 'aluno-exemplo', 17, c.ink, 600) +
    text(232, 309, 'Initial commit', 17, c.muted) +
    text(565, 309, 'just now', 15, c.muted) +
    row(326, 'README.md', 'Initial commit', 'now') +
    rect(44, 392, 630, 205) +
    text(62, 426, 'README.md', 18, c.ink, 600) +
    line(44, 444, 674, 444) +
    text(65, 489, 'trabalho-arquitetura', 28, c.ink, 600) +
    text(65, 531, 'Trabalho prático da disciplina.', 18, c.muted) +
    `<rect x="250" y="268" width="424" height="311" rx="9" fill="#1f2328" opacity=".1"/>` +
    rect(246, 264, 424, 311, c.paper, c.border, 9) +
    text(266, 295, 'Local', 19, c.ink, 600) +
    text(354, 295, 'Codespaces', 19, c.muted) +
    line(246, 311, 670, 311) +
    icon(266, 330, 'code') +
    text(292, 343, 'Clone', 21, c.ink, 600) +
    text(266, 379, 'HTTPS', 18, c.ink, 600) +
    text(346, 379, 'SSH', 18, c.muted) +
    text(411, 379, 'GitHub CLI', 18, c.muted) +
    line(266, 389, 321, 389, '#fd8c73', 3) +
    rect(266, 406, 384, 36, c.paper, c.border, 6) +
    text(276, 429, 'https://github.com/aluno-exemplo/trabalho-arquitetura.git', 15.5, c.ink) +
    rect(606, 406, 44, 36, c.bg, c.border, 6) +
    icon(619, 415, 'copy') +
    text(266, 467, 'Clone using the web URL.', 16, c.muted) +
    line(246, 487, 670, 487) +
    text(266, 518, 'Open with GitHub Desktop', 18, c.ink) +
    line(246, 534, 670, 534) +
    text(266, 560, 'Download ZIP', 18, c.ink) +
    miniBadge(532, 243, '1') +
    miniBadge(328, 374, '2') +
    miniBadge(628, 463, '3') +
    frameNote(
      '1  Abra Code     2  Selecione HTTPS     3  Copie a URL para usar com git clone no terminal',
    ),
);

await save(
  'github-conferir',
  'Conferir o envio — exemplo',
  'Branch main, último commit e arquivos esperados após o push.',
  765,
  chrome('aluno-exemplo / trabalho-arquitetura') +
    repoHeader() +
    button(44, 226, 112, 'main  ▾') +
    miniBadge(175, 243, '1') +
    text(207, 249, '2 branches     0 tags', 17, c.muted) +
    button(410, 226, 126, 'Go to file') +
    button(551, 226, 123, 'Code  ▾', true) +
    about() +
    rect(44, 278, 630, 70, c.bg) +
    avatar(67, 301, 10) +
    text(87, 307, 'aluno-exemplo', 17, c.ink, 600) +
    text(232, 307, 'Documenta o trabalho e suas instruções', 17, c.ink) +
    text(62, 335, '4f2c8a1 · just now', 15, c.muted) +
    text(544, 335, '2 commits', 16, c.muted) +
    miniBadge(652, 300, '2') +
    row(348, '.gitignore', 'Documenta o trabalho…', 'now') +
    row(392, 'README.md', 'Documenta o trabalho…', 'now') +
    miniBadge(652, 413, '3') +
    rect(44, 461, 630, 204) +
    text(62, 493, 'README.md', 18, c.ink, 600) +
    line(44, 510, 674, 510) +
    text(66, 551, 'Trabalho de Arquitetura de Software', 27, c.ink, 600) +
    line(66, 570, 651, 570) +
    text(66, 603, 'Integrantes · Objetivo · Instruções de execução', 18, c.muted) +
    text(66, 634, 'Material e resultados da atividade.', 18, c.muted) +
    frameNote('1  Branch correta     2  Commit enviado     3  Arquivos esperados'),
);

await save(
  'github-pull-request',
  'Abrir pull request — exemplo',
  'Base main é o destino. Compare feature/relatorio é a origem. Título, descrição e arquivos permitem revisar antes de criar o PR.',
  805,
  chrome('aluno-exemplo / trabalho-arquitetura', 700) +
    tabs('Pull requests') +
    text(44, 184, 'Open a pull request', 29, c.ink, 600) +
    text(
      44,
      213,
      'Create a new pull request by comparing changes across two branches.',
      17,
      c.muted,
    ) +
    rect(44, 236, 872, 62, c.bg) +
    button(59, 250, 160, 'base: main  ▾') +
    text(233, 273, '←', 23, c.muted) +
    button(266, 250, 298, 'compare: feature/relatorio  ▾') +
    text(590, 273, '✓ Able to merge', 18, c.green, 600) +
    text(59, 328, 'DESTINO', 15, c.green, 600) +
    text(266, 328, 'ORIGEM DAS MUDANÇAS', 15, c.purple, 600) +
    text(44, 367, 'Add a title', 18, c.ink, 600) +
    field(44, 380, 630, 'Documenta os resultados do trabalho') +
    rect(44, 434, 630, 168) +
    rect(44, 434, 630, 36, c.bg, c.border, 6) +
    text(59, 458, 'Write', 17, c.ink, 600) +
    text(128, 458, 'Preview', 17, c.muted) +
    text(401, 458, 'B    I    <>    ↗    •', 17, c.muted) +
    lines(
      59,
      500,
      [
        '## O que mudou?',
        'Inclui os resultados no README.',
        '',
        '## Como conferir?',
        'Revisar clareza e instruções antes de integrar.',
      ],
      17,
      c.ink,
      22,
    ) +
    text(704, 368, 'Reviewers', 18, c.ink, 600) +
    text(704, 398, 'No reviews', 16, c.muted) +
    line(704, 418, 909, 418) +
    text(704, 449, 'Assignees', 18, c.ink, 600) +
    text(704, 479, 'No one — assign yourself', 16, c.muted) +
    line(704, 501, 909, 501) +
    text(704, 534, 'Labels', 18, c.ink, 600) +
    text(704, 564, 'None yet', 16, c.muted) +
    rect(44, 620, 630, 35, c.bg) +
    text(59, 643, '1 file changed     README.md     +8  −0', 17, c.ink) +
    button(480, 673, 194, 'Create pull request', true) +
    text(
      36,
      757,
      'Criar o PR solicita revisão; a integração acontece depois da aprovação.',
      19,
      c.ink,
      600,
    ) +
    text(36, 785, 'Confira base, compare e os arquivos antes de continuar.', 18, c.muted),
);
console.log('8 SVGs gerados em public/images/git-github.');
