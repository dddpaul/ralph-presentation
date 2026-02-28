const pptxgen = require("pptxgenjs");

// =============================================================================
// Theme: Ocean Gradient
// =============================================================================
const THEME = {
  primary: "065A82",    // deep blue
  secondary: "1C7293",  // teal
  accent: "21295C",     // midnight
  white: "FFFFFF",
  lightBg: "F0F4F8",   // light content background
  textDark: "1A1A2E",  // dark text on light backgrounds
  textMuted: "4A5568",  // muted text
};

const FONTS = {
  header: "Georgia",
  body: "Calibri",
};

// =============================================================================
// Presentation setup
// =============================================================================
const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "dddpaul";
pres.title = "Backlog + Ralph Loop: автономная агентская разработка";

// =============================================================================
// Slide 1 — Title
// =============================================================================
const slide1 = pres.addSlide();
slide1.background = { color: THEME.accent };

// Decorative top bar
slide1.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 0.06,
  fill: { color: THEME.secondary },
});

// Decorative left accent bar
slide1.addShape(pres.shapes.RECTANGLE, {
  x: 0.7, y: 1.4, w: 0.08, h: 2.8,
  fill: { color: THEME.primary },
});

// Title
slide1.addText("Backlog + Ralph Loop", {
  x: 1.1, y: 1.4, w: 8.2, h: 1.2,
  fontFace: FONTS.header,
  fontSize: 44,
  bold: true,
  color: THEME.white,
  align: "left",
  valign: "top",
  margin: 0,
});

// Subtitle line 1
slide1.addText("автономная агентская разработка", {
  x: 1.1, y: 2.5, w: 8.2, h: 0.7,
  fontFace: FONTS.header,
  fontSize: 24,
  color: THEME.secondary,
  align: "left",
  valign: "top",
  margin: 0,
});

// Description
slide1.addText(
  "Как организовать память, задачи и безопасный автоном для AI-агентов",
  {
    x: 1.1, y: 3.3, w: 7, h: 0.7,
    fontFace: FONTS.body,
    fontSize: 16,
    color: "8EACBF",
    align: "left",
    valign: "top",
    margin: 0,
  }
);

// Bottom bar with author
slide1.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 5.1, w: 10, h: 0.525,
  fill: { color: THEME.primary },
});

slide1.addText("dddpaul", {
  x: 0.7, y: 5.1, w: 8.6, h: 0.525,
  fontFace: FONTS.body,
  fontSize: 14,
  color: THEME.white,
  align: "right",
  valign: "middle",
  margin: 0,
});

// =============================================================================
// Slide 2 — Act 1 Divider: «Память и знания»
// =============================================================================
const slide2 = pres.addSlide();
slide2.background = { color: THEME.primary };

// Top accent bar
slide2.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 0.06,
  fill: { color: THEME.secondary },
});

// Act number
slide2.addText("Акт 1", {
  x: 1, y: 1.6, w: 8, h: 0.8,
  fontFace: FONTS.body,
  fontSize: 20,
  color: THEME.secondary,
  align: "center",
  valign: "middle",
  margin: 0,
});

// Main title
slide2.addText("Память и знания", {
  x: 1, y: 2.2, w: 8, h: 1.4,
  fontFace: FONTS.header,
  fontSize: 44,
  bold: true,
  color: THEME.white,
  align: "center",
  valign: "middle",
  margin: 0,
});

// Decorative bottom bar
slide2.addShape(pres.shapes.RECTANGLE, {
  x: 3.5, y: 3.8, w: 3, h: 0.04,
  fill: { color: THEME.secondary },
});

// =============================================================================
// Slide 3 — «Промпты ценнее кода»
// =============================================================================
const slide3 = pres.addSlide();
slide3.background = { color: THEME.lightBg };

// Left accent bar
slide3.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 0.08, h: 5.625,
  fill: { color: THEME.primary },
});

// Title
slide3.addText("Промпты ценнее кода", {
  x: 0.7, y: 0.4, w: 8.6, h: 0.8,
  fontFace: FONTS.header,
  fontSize: 36,
  bold: true,
  color: THEME.accent,
  align: "left",
  valign: "middle",
  margin: 0,
});

// Bullet points
slide3.addText([
  { text: "Промпты и описания задач пишутся людьми — это самое ценное", options: { bullet: true, breakLine: true } },
  { text: "Код генерируется агентом, а идеи и решения — нет", options: { bullet: true, breakLine: true } },
  { text: "Контекст диалога с агентом исчезает после сессии", options: { bullet: true, breakLine: true } },
  { text: "Хочется сохранять для понимания причин решений и переиспользования", options: { bullet: true } },
], {
  x: 0.7, y: 1.5, w: 8.6, h: 3.0,
  fontFace: FONTS.body,
  fontSize: 18,
  color: THEME.textDark,
  align: "left",
  valign: "top",
  margin: 0,
  paraSpaceAfter: 12,
  bullet: { color: THEME.primary },
});

// Accent callout at the bottom
slide3.addShape(pres.shapes.RECTANGLE, {
  x: 0.7, y: 4.4, w: 8.6, h: 0.06,
  fill: { color: THEME.secondary },
});

// =============================================================================
// Slide 4 — «Наивный подход: файлы множатся»
// =============================================================================
const slide4 = pres.addSlide();
slide4.background = { color: THEME.lightBg };

// Left accent bar
slide4.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 0.08, h: 5.625,
  fill: { color: THEME.primary },
});

// Title
slide4.addText("Наивный подход: файлы множатся", {
  x: 0.7, y: 0.4, w: 8.6, h: 0.8,
  fontFace: FONTS.header,
  fontSize: 36,
  bold: true,
  color: THEME.accent,
  align: "left",
  valign: "middle",
  margin: 0,
});

// Chain 1 — boxes with arrows
const chain1Y = 1.7;
const boxH = 0.55;
const boxW = 2.2;
const arrowW = 0.6;

// PROMPT.md box
slide4.addShape(pres.shapes.RECTANGLE, {
  x: 0.9, y: chain1Y, w: boxW, h: boxH,
  fill: { color: THEME.white },
  line: { color: THEME.primary, width: 1.5 },
});
slide4.addText("PROMPT.md", {
  x: 0.9, y: chain1Y, w: boxW, h: boxH,
  fontFace: "Consolas",
  fontSize: 14,
  color: THEME.accent,
  align: "center",
  valign: "middle",
  margin: 0,
});

// Arrow 1
slide4.addText("→", {
  x: 0.9 + boxW, y: chain1Y, w: arrowW, h: boxH,
  fontFace: FONTS.body,
  fontSize: 22,
  color: THEME.secondary,
  align: "center",
  valign: "middle",
  margin: 0,
});

// PLAN.md box
slide4.addShape(pres.shapes.RECTANGLE, {
  x: 0.9 + boxW + arrowW, y: chain1Y, w: boxW, h: boxH,
  fill: { color: THEME.white },
  line: { color: THEME.primary, width: 1.5 },
});
slide4.addText("PLAN.md", {
  x: 0.9 + boxW + arrowW, y: chain1Y, w: boxW, h: boxH,
  fontFace: "Consolas",
  fontSize: 14,
  color: THEME.accent,
  align: "center",
  valign: "middle",
  margin: 0,
});

// Arrow 2
slide4.addText("→", {
  x: 0.9 + (boxW + arrowW) * 2 - arrowW, y: chain1Y, w: arrowW, h: boxH,
  fontFace: FONTS.body,
  fontSize: 22,
  color: THEME.secondary,
  align: "center",
  valign: "middle",
  margin: 0,
});

// PROPOSAL.md box
slide4.addShape(pres.shapes.RECTANGLE, {
  x: 0.9 + (boxW + arrowW) * 2, y: chain1Y, w: boxW, h: boxH,
  fill: { color: THEME.white },
  line: { color: THEME.primary, width: 1.5 },
});
slide4.addText("PROPOSAL.md", {
  x: 0.9 + (boxW + arrowW) * 2, y: chain1Y, w: boxW, h: boxH,
  fontFace: "Consolas",
  fontSize: 14,
  color: THEME.accent,
  align: "center",
  valign: "middle",
  margin: 0,
});

// Chain 2 label
const chain2Y = 2.7;
slide4.addText("Новая идея:", {
  x: 0.7, y: chain2Y, w: 1.6, h: boxH,
  fontFace: FONTS.body,
  fontSize: 14,
  italic: true,
  color: THEME.textMuted,
  align: "left",
  valign: "middle",
  margin: 0,
});

// Chain 2 — smaller boxes
const box2W = 2.0;
const arrow2W = 0.35;
const chain2Files = ["PROMPT-1.md", "PROPOSAL-1.md", "IMPL-1.md"];
let chain2X = 2.3;
chain2Files.forEach((name, i) => {
  if (i > 0) {
    slide4.addText("→", {
      x: chain2X, y: chain2Y, w: arrow2W, h: boxH,
      fontFace: FONTS.body,
      fontSize: 18,
      color: THEME.secondary,
      align: "center",
      valign: "middle",
      margin: 0,
    });
    chain2X += arrow2W;
  }
  slide4.addShape(pres.shapes.RECTANGLE, {
    x: chain2X, y: chain2Y, w: box2W, h: boxH,
    fill: { color: THEME.white },
    line: { color: THEME.textMuted, width: 1, dashType: "dash" },
  });
  slide4.addText(name, {
    x: chain2X, y: chain2Y, w: box2W, h: boxH,
    fontFace: "Consolas",
    fontSize: 12,
    color: THEME.textMuted,
    align: "center",
    valign: "middle",
    margin: 0,
  });
  chain2X += box2W;
});

// Conclusion box
slide4.addShape(pres.shapes.RECTANGLE, {
  x: 0.7, y: 3.8, w: 8.6, h: 1.0,
  fill: { color: THEME.accent },
});
slide4.addText("Репозиторий замусоривается. Нет структуры, нет статусов,\nнет связи между задачами.", {
  x: 0.7, y: 3.8, w: 8.6, h: 1.0,
  fontFace: FONTS.body,
  fontSize: 16,
  bold: true,
  color: THEME.white,
  align: "center",
  valign: "middle",
  margin: 0,
});

// =============================================================================
// Slide 5 — «Ландшафт решений»
// =============================================================================
const slide5 = pres.addSlide();
slide5.background = { color: THEME.lightBg };

// Left accent bar
slide5.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 0.08, h: 5.625,
  fill: { color: THEME.primary },
});

// Title
slide5.addText("Ландшафт решений", {
  x: 0.7, y: 0.4, w: 8.6, h: 0.8,
  fontFace: FONTS.header,
  fontSize: 36,
  bold: true,
  color: THEME.accent,
  align: "left",
  valign: "middle",
  margin: 0,
});

// Tool cards — 4 rows
const tools = [
  { name: "Obsidian + MCP", desc: "структурированные md-файлы, много ручных действий" },
  { name: "Beads (steveyegge)", desc: "БД со знаниями и тасками, CLI обертка, сложновато" },
  { name: "Serena", desc: "IDE-бэкенд для LLM с LSP и memory, требует сервер" },
  { name: "SuperClaude", desc: "фреймворк с MCP, памятью, ролями, командами" },
];

const cardStartY = 1.5;
const cardH = 0.7;
const cardGap = 0.15;

tools.forEach((tool, i) => {
  const y = cardStartY + i * (cardH + cardGap);

  // Card background
  slide5.addShape(pres.shapes.RECTANGLE, {
    x: 0.7, y: y, w: 8.6, h: cardH,
    fill: { color: THEME.white },
    shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.08 },
  });

  // Left accent on card
  slide5.addShape(pres.shapes.RECTANGLE, {
    x: 0.7, y: y, w: 0.06, h: cardH,
    fill: { color: THEME.secondary },
  });

  // Tool name
  slide5.addText(tool.name, {
    x: 1.0, y: y, w: 3.0, h: cardH,
    fontFace: FONTS.body,
    fontSize: 16,
    bold: true,
    color: THEME.accent,
    align: "left",
    valign: "middle",
    margin: 0,
  });

  // Tool description
  slide5.addText(tool.desc, {
    x: 4.0, y: y, w: 5.1, h: cardH,
    fontFace: FONTS.body,
    fontSize: 14,
    color: THEME.textMuted,
    align: "left",
    valign: "middle",
    margin: 0,
  });
});

// Conclusion
slide5.addText("Хочется чего-то проще — тулинг вокруг простых md-файлов", {
  x: 0.7, y: 4.2, w: 8.6, h: 0.7,
  fontFace: FONTS.body,
  fontSize: 16,
  italic: true,
  color: THEME.primary,
  align: "center",
  valign: "middle",
  margin: 0,
});

// =============================================================================
// Slide 6 — «Backlog.md»
// =============================================================================
const slide6 = pres.addSlide();
slide6.background = { color: THEME.lightBg };

// Left accent bar
slide6.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 0.08, h: 5.625,
  fill: { color: THEME.primary },
});

// Title
slide6.addText("Backlog.md", {
  x: 0.7, y: 0.4, w: 8.6, h: 0.8,
  fontFace: FONTS.header,
  fontSize: 36,
  bold: true,
  color: THEME.accent,
  align: "left",
  valign: "middle",
  margin: 0,
});

// Bullet points
slide6.addText([
  { text: "CLI + MCP интерфейс вокруг задач и документов в Markdown", options: { bullet: true, breakLine: true } },
  { text: "Структура: backlog/tasks/, backlog/docs/, backlog/decisions/", options: { bullet: true, breakLine: true } },
  { text: "Правило: перед любым изменением кода — сначала backlog task", options: { bullet: true, breakLine: true } },
  { text: "При исследовании проекта агент читает backlog doc", options: { bullet: true } },
], {
  x: 0.7, y: 1.5, w: 8.6, h: 2.8,
  fontFace: FONTS.body,
  fontSize: 18,
  color: THEME.textDark,
  align: "left",
  valign: "top",
  margin: 0,
  paraSpaceAfter: 12,
  bullet: { color: THEME.primary },
});

// Directory structure visualization
slide6.addShape(pres.shapes.RECTANGLE, {
  x: 0.7, y: 3.7, w: 4.2, h: 1.2,
  fill: { color: THEME.white },
  shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.08 },
});

slide6.addText([
  { text: "backlog/", options: { bold: true, breakLine: true } },
  { text: "  ├── tasks/    ", options: { breakLine: true, color: THEME.primary } },
  { text: "  ├── docs/     ", options: { breakLine: true, color: THEME.secondary } },
  { text: "  └── decisions/", options: { color: THEME.textMuted } },
], {
  x: 0.9, y: 3.8, w: 3.8, h: 1.0,
  fontFace: "Consolas",
  fontSize: 13,
  color: THEME.accent,
  align: "left",
  valign: "top",
  margin: 0,
});

// Link
slide6.addText("github.com/MrLesk/Backlog.md", {
  x: 0.7, y: 5.0, w: 8.6, h: 0.4,
  fontFace: FONTS.body,
  fontSize: 12,
  color: THEME.textMuted,
  align: "left",
  valign: "middle",
  margin: 0,
  hyperlink: { url: "https://github.com/MrLesk/Backlog.md" },
});

// =============================================================================
// Slide 7 — DEMO «Backlog в действии»
// =============================================================================
const slide7 = pres.addSlide();
slide7.background = { color: THEME.secondary };

// Top accent bar
slide7.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 0.06,
  fill: { color: THEME.primary },
});

// DEMO label
slide7.addText("DEMO", {
  x: 1, y: 1.2, w: 8, h: 1.4,
  fontFace: FONTS.header,
  fontSize: 72,
  bold: true,
  color: THEME.white,
  align: "center",
  valign: "middle",
  margin: 0,
});

// Subtitle
slide7.addText("Backlog в действии", {
  x: 1, y: 2.6, w: 8, h: 0.7,
  fontFace: FONTS.header,
  fontSize: 24,
  color: "8EACBF",
  align: "center",
  valign: "middle",
  margin: 0,
});

// Demo items
slide7.addText([
  { text: "Создание задачи через CLI", options: { bullet: true, breakLine: true } },
  { text: "Жизненный цикл: To Do → In Progress → Done", options: { bullet: true, breakLine: true } },
  { text: "Explore: агент читает backlog doc", options: { bullet: true } },
], {
  x: 2, y: 3.5, w: 6, h: 1.6,
  fontFace: FONTS.body,
  fontSize: 16,
  color: THEME.white,
  align: "left",
  valign: "top",
  margin: 0,
  paraSpaceAfter: 8,
  bullet: { color: "8EACBF" },
});

// =============================================================================
// Slide 8 — Act 2 Divider: «Автономность»
// =============================================================================
const slide8 = pres.addSlide();
slide8.background = { color: THEME.primary };

// Top accent bar
slide8.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 0.06,
  fill: { color: THEME.secondary },
});

// Act number
slide8.addText("Акт 2", {
  x: 1, y: 1.6, w: 8, h: 0.8,
  fontFace: FONTS.body,
  fontSize: 20,
  color: THEME.secondary,
  align: "center",
  valign: "middle",
  margin: 0,
});

// Main title
slide8.addText("Автономность", {
  x: 1, y: 2.2, w: 8, h: 1.4,
  fontFace: FONTS.header,
  fontSize: 44,
  bold: true,
  color: THEME.white,
  align: "center",
  valign: "middle",
  margin: 0,
});

// Decorative bottom bar
slide8.addShape(pres.shapes.RECTANGLE, {
  x: 3.5, y: 3.8, w: 3, h: 0.04,
  fill: { color: THEME.secondary },
});

// =============================================================================
// Slide 9 — «Хочется автономности»
// =============================================================================
const slide9 = pres.addSlide();
slide9.background = { color: THEME.lightBg };

// Left accent bar
slide9.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 0.08, h: 5.625,
  fill: { color: THEME.primary },
});

// Title
slide9.addText("Хочется автономности", {
  x: 0.7, y: 0.4, w: 8.6, h: 0.8,
  fontFace: FONTS.header,
  fontSize: 36,
  bold: true,
  color: THEME.accent,
  align: "left",
  valign: "middle",
  margin: 0,
});

// Goal statement
slide9.addText("Цель: запустить из консоли, уйти, вернуться к результату", {
  x: 0.7, y: 1.4, w: 8.6, h: 0.6,
  fontFace: FONTS.body,
  fontSize: 18,
  italic: true,
  color: THEME.primary,
  align: "left",
  valign: "middle",
  margin: 0,
});

// Variant cards
const variants = [
  { name: "Claude Code + YOLO mode", desc: "--dangerously-skip-permissions\nНе спрашивает разрешений, но нужна обвязка" },
  { name: "Open Code (open source)", desc: "Полностью открытый, без вопросов\nТоже нужна обвязка — задачи, память, прогресс" },
];

const varCardY = 2.3;
const varCardH = 1.1;
const varCardGap = 0.2;

variants.forEach((v, i) => {
  const y = varCardY + i * (varCardH + varCardGap);

  // Card background
  slide9.addShape(pres.shapes.RECTANGLE, {
    x: 0.7, y: y, w: 8.6, h: varCardH,
    fill: { color: THEME.white },
    shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.08 },
  });

  // Left accent on card
  slide9.addShape(pres.shapes.RECTANGLE, {
    x: 0.7, y: y, w: 0.06, h: varCardH,
    fill: { color: THEME.secondary },
  });

  // Variant name
  slide9.addText(v.name, {
    x: 1.0, y: y + 0.1, w: 3.2, h: 0.5,
    fontFace: FONTS.body,
    fontSize: 16,
    bold: true,
    color: THEME.accent,
    align: "left",
    valign: "middle",
    margin: 0,
  });

  // Variant description
  slide9.addText(v.desc, {
    x: 4.2, y: y + 0.1, w: 4.9, h: varCardH - 0.2,
    fontFace: FONTS.body,
    fontSize: 14,
    color: THEME.textMuted,
    align: "left",
    valign: "middle",
    margin: 0,
  });
});

// Problem callout
slide9.addShape(pres.shapes.RECTANGLE, {
  x: 0.7, y: 4.2, w: 8.6, h: 0.9,
  fill: { color: THEME.accent },
});
slide9.addText("Проблема: агенту нужна обвязка — задачи, память, контроль прогресса", {
  x: 0.7, y: 4.2, w: 8.6, h: 0.9,
  fontFace: FONTS.body,
  fontSize: 16,
  bold: true,
  color: THEME.white,
  align: "center",
  valign: "middle",
  margin: 0,
});

// =============================================================================
// Slide 10 — «Подходы к автономности»
// =============================================================================
const slide10 = pres.addSlide();
slide10.background = { color: THEME.lightBg };

// Left accent bar
slide10.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 0.08, h: 5.625,
  fill: { color: THEME.primary },
});

// Title
slide10.addText("Подходы к автономности", {
  x: 0.7, y: 0.4, w: 8.6, h: 0.8,
  fontFace: FONTS.header,
  fontSize: 36,
  bold: true,
  color: THEME.accent,
  align: "left",
  valign: "middle",
  margin: 0,
});

// Two-column comparison
const colW = 4.0;
const colLeftX = 0.7;
const colRightX = 5.3;
const colTopY = 1.5;
const colH = 3.5;

// Left column — SDD / spec-kit
slide10.addShape(pres.shapes.RECTANGLE, {
  x: colLeftX, y: colTopY, w: colW, h: colH,
  fill: { color: THEME.white },
  shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.08 },
});

slide10.addShape(pres.shapes.RECTANGLE, {
  x: colLeftX, y: colTopY, w: colW, h: 0.06,
  fill: { color: THEME.secondary },
});

slide10.addText("SDD / spec-kit", {
  x: colLeftX + 0.2, y: colTopY + 0.2, w: colW - 0.4, h: 0.5,
  fontFace: FONTS.body,
  fontSize: 18,
  bold: true,
  color: THEME.accent,
  align: "left",
  valign: "middle",
  margin: 0,
});

slide10.addText([
  { text: "Спецификация → Планирование → Имплементация", options: { bullet: true, breakLine: true } },
  { text: "Форсит правильный подход", options: { bullet: true, breakLine: true } },
  { text: "github.com/github/spec-kit", options: { bullet: true, breakLine: true } },
  { text: "Один агент на всю задачу — контекст растёт", options: { bullet: true } },
], {
  x: colLeftX + 0.2, y: colTopY + 0.8, w: colW - 0.4, h: 2.5,
  fontFace: FONTS.body,
  fontSize: 14,
  color: THEME.textDark,
  align: "left",
  valign: "top",
  margin: 0,
  paraSpaceAfter: 8,
  bullet: { color: THEME.secondary },
});

// Right column — Ralph loop
slide10.addShape(pres.shapes.RECTANGLE, {
  x: colRightX, y: colTopY, w: colW, h: colH,
  fill: { color: THEME.white },
  shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.08 },
});

slide10.addShape(pres.shapes.RECTANGLE, {
  x: colRightX, y: colTopY, w: colW, h: 0.06,
  fill: { color: THEME.primary },
});

slide10.addText("Ralph loop", {
  x: colRightX + 0.2, y: colTopY + 0.2, w: colW - 0.4, h: 0.5,
  fontFace: FONTS.body,
  fontSize: 18,
  bold: true,
  color: THEME.accent,
  align: "left",
  valign: "middle",
  margin: 0,
});

slide10.addText([
  { text: "Bash-цикл, один агент на одну задачу", options: { bullet: true, breakLine: true } },
  { text: "Чистый контекст каждый раз", options: { bullet: true, breakLine: true } },
  { text: "ghuntley.com/ralph", options: { bullet: true, breakLine: true } },
  { text: "Ключевой принцип: clean agent per task", options: { bullet: true } },
], {
  x: colRightX + 0.2, y: colTopY + 0.8, w: colW - 0.4, h: 2.5,
  fontFace: FONTS.body,
  fontSize: 14,
  color: THEME.textDark,
  align: "left",
  valign: "top",
  margin: 0,
  paraSpaceAfter: 8,
  bullet: { color: THEME.primary },
});

// =============================================================================
// Slide 11 — «Оригинальный Ralph»
// =============================================================================
const slide11 = pres.addSlide();
slide11.background = { color: THEME.lightBg };

// Left accent bar
slide11.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 0.08, h: 5.625,
  fill: { color: THEME.primary },
});

// Title
slide11.addText("Оригинальный Ralph", {
  x: 0.7, y: 0.4, w: 8.6, h: 0.8,
  fontFace: FONTS.header,
  fontSize: 36,
  bold: true,
  color: THEME.accent,
  align: "left",
  valign: "middle",
  margin: 0,
});

// Flow diagram: boxes with arrows showing the cycle
const flowY = 1.5;
const flowBoxW = 1.5;
const flowBoxH = 0.55;
const flowArrowW = 0.35;
const flowSteps = ["Старт", "Берёт задачу", "Выполняет", "Статус", "Умирает"];
let flowX = 0.7;

flowSteps.forEach((step, i) => {
  if (i > 0) {
    slide11.addText("→", {
      x: flowX, y: flowY, w: flowArrowW, h: flowBoxH,
      fontFace: FONTS.body,
      fontSize: 18,
      color: THEME.secondary,
      align: "center",
      valign: "middle",
      margin: 0,
    });
    flowX += flowArrowW;
  }
  slide11.addShape(pres.shapes.RECTANGLE, {
    x: flowX, y: flowY, w: flowBoxW, h: flowBoxH,
    fill: { color: THEME.white },
    line: { color: THEME.primary, width: 1.5 },
  });
  slide11.addText(step, {
    x: flowX, y: flowY, w: flowBoxW, h: flowBoxH,
    fontFace: FONTS.body,
    fontSize: 12,
    bold: true,
    color: THEME.accent,
    align: "center",
    valign: "middle",
    margin: 0,
  });
  flowX += flowBoxW;
});

// Bullet points below
slide11.addText([
  { text: "PRD в JSON-формате с задачами и статусами", options: { bullet: true, breakLine: true } },
  { text: "Цикл запускает нового агента с чистым контекстом", options: { bullet: true, breakLine: true } },
  { text: "Из коробки: скрипт, скилы для PRD, CLAUDE.md", options: { bullet: true, breakLine: true } },
  { text: "progress.txt — простой трекинг прогресса", options: { bullet: true, breakLine: true } },
  { text: "Плагин Ralph Wiggum нарушает принцип — работает в диалоговом режиме", options: { bullet: true } },
], {
  x: 0.7, y: 2.3, w: 8.6, h: 2.5,
  fontFace: FONTS.body,
  fontSize: 16,
  color: THEME.textDark,
  align: "left",
  valign: "top",
  margin: 0,
  paraSpaceAfter: 8,
  bullet: { color: THEME.primary },
});

// Links at bottom
slide11.addText("github.com/snarktank/ralph  ·  ghuntley.com/ralph", {
  x: 0.7, y: 5.0, w: 8.6, h: 0.4,
  fontFace: FONTS.body,
  fontSize: 12,
  color: THEME.textMuted,
  align: "left",
  valign: "middle",
  margin: 0,
});

// =============================================================================
// Slide 12 — «Backlog + Ralph = Backlog Ralph Loop»
// =============================================================================
const slide12 = pres.addSlide();
slide12.background = { color: THEME.lightBg };

// Left accent bar
slide12.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 0.08, h: 5.625,
  fill: { color: THEME.primary },
});

// Title
slide12.addText("Backlog + Ralph", {
  x: 0.7, y: 0.4, w: 8.6, h: 0.8,
  fontFace: FONTS.header,
  fontSize: 36,
  bold: true,
  color: THEME.accent,
  align: "left",
  valign: "middle",
  margin: 0,
});

// Motivation
slide12.addText("Зачем кастомайзить progress.txt, если есть Backlog.md?", {
  x: 0.7, y: 1.3, w: 8.6, h: 0.5,
  fontFace: FONTS.body,
  fontSize: 16,
  italic: true,
  color: THEME.primary,
  align: "left",
  valign: "middle",
  margin: 0,
});

// Components as a 2x2 grid of cards
const components = [
  { name: "ralph.sh", desc: "Основной агентский цикл — запуск, проверка, остановка" },
  { name: "CLAUDE.md", desc: "Инструкции: lifecycle, правила, code review" },
  { name: "skills/", desc: "ralph-init, ralph-prd, ralph-backlog" },
  { name: ".devcontainer/", desc: "Контейнер для безопасного запуска" },
];

const gridColW = 4.1;
const gridRowH = 1.1;
const gridGap = 0.2;
const gridStartX = 0.7;
const gridStartY = 2.1;

components.forEach((comp, i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const gx = gridStartX + col * (gridColW + gridGap);
  const gy = gridStartY + row * (gridRowH + gridGap);

  // Card background
  slide12.addShape(pres.shapes.RECTANGLE, {
    x: gx, y: gy, w: gridColW, h: gridRowH,
    fill: { color: THEME.white },
    shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.08 },
  });

  // Left accent
  slide12.addShape(pres.shapes.RECTANGLE, {
    x: gx, y: gy, w: 0.06, h: gridRowH,
    fill: { color: THEME.secondary },
  });

  // Component name
  slide12.addText(comp.name, {
    x: gx + 0.2, y: gy + 0.1, w: gridColW - 0.4, h: 0.4,
    fontFace: "Consolas",
    fontSize: 15,
    bold: true,
    color: THEME.accent,
    align: "left",
    valign: "middle",
    margin: 0,
  });

  // Component description
  slide12.addText(comp.desc, {
    x: gx + 0.2, y: gy + 0.5, w: gridColW - 0.4, h: 0.5,
    fontFace: FONTS.body,
    fontSize: 13,
    color: THEME.textMuted,
    align: "left",
    valign: "top",
    margin: 0,
  });
});

// Link at bottom
slide12.addText("github.com/dddpaul/ralph", {
  x: 0.7, y: 5.0, w: 8.6, h: 0.4,
  fontFace: FONTS.body,
  fontSize: 12,
  color: THEME.textMuted,
  align: "left",
  valign: "middle",
  margin: 0,
  hyperlink: { url: "https://github.com/dddpaul/ralph" },
});

// =============================================================================
// Slide 13 — «Анатомия ralph.sh»
// =============================================================================
const slide13 = pres.addSlide();
slide13.background = { color: THEME.lightBg };

// Left accent bar
slide13.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 0.08, h: 5.625,
  fill: { color: THEME.primary },
});

// Title
slide13.addText("Анатомия ralph.sh", {
  x: 0.7, y: 0.4, w: 8.6, h: 0.8,
  fontFace: FONTS.header,
  fontSize: 36,
  bold: true,
  color: THEME.accent,
  align: "left",
  valign: "middle",
  margin: 0,
});

// Pseudocode block
slide13.addShape(pres.shapes.RECTANGLE, {
  x: 0.7, y: 1.4, w: 5.6, h: 3.0,
  fill: { color: THEME.accent },
});

slide13.addText([
  { text: "for i in 1..MAX_ITERATIONS:", options: { breakLine: true } },
  { text: "  todos = backlog task list -s 'To Do'", options: { breakLine: true } },
  { text: "  if no todos → exit 'All done!'", options: { breakLine: true } },
  { text: "", options: { breakLine: true } },
  { text: "  prompt = 'MODE: autonomous'", options: { breakLine: true } },
  { text: "  run claude --skip-permissions", options: { breakLine: true } },
  { text: "", options: { breakLine: true } },
  { text: "  if '<promise>COMPLETE</promise>'", options: { breakLine: true } },
  { text: "    → exit", options: { breakLine: true } },
  { text: "done", options: {} },
], {
  x: 0.9, y: 1.5, w: 5.2, h: 2.8,
  fontFace: "Consolas",
  fontSize: 13,
  color: THEME.white,
  align: "left",
  valign: "top",
  margin: 0,
  paraSpaceAfter: 2,
});

// Options panel on the right
slide13.addText("Опции", {
  x: 6.6, y: 1.4, w: 2.9, h: 0.5,
  fontFace: FONTS.body,
  fontSize: 16,
  bold: true,
  color: THEME.accent,
  align: "left",
  valign: "middle",
  margin: 0,
});

const options = [
  { flag: "--tool", desc: "amp | claude" },
  { flag: "--model", desc: "claude-opus-4-6" },
  { flag: "--devcontainer", desc: "запуск в контейнере" },
];

options.forEach((opt, i) => {
  const oy = 2.0 + i * 0.7;

  slide13.addText(opt.flag, {
    x: 6.6, y: oy, w: 2.9, h: 0.3,
    fontFace: "Consolas",
    fontSize: 13,
    bold: true,
    color: THEME.primary,
    align: "left",
    valign: "middle",
    margin: 0,
  });

  slide13.addText(opt.desc, {
    x: 6.6, y: oy + 0.3, w: 2.9, h: 0.3,
    fontFace: FONTS.body,
    fontSize: 12,
    color: THEME.textMuted,
    align: "left",
    valign: "middle",
    margin: 0,
  });
});

// =============================================================================
// Slide 14 — DEMO «Ralph Loop»
// =============================================================================
const slide14 = pres.addSlide();
slide14.background = { color: THEME.secondary };

// Top accent bar
slide14.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 0.06,
  fill: { color: THEME.primary },
});

// DEMO label
slide14.addText("DEMO", {
  x: 1, y: 1.2, w: 8, h: 1.4,
  fontFace: FONTS.header,
  fontSize: 72,
  bold: true,
  color: THEME.white,
  align: "center",
  valign: "middle",
  margin: 0,
});

// Subtitle
slide14.addText("Ralph Loop в действии", {
  x: 1, y: 2.6, w: 8, h: 0.7,
  fontFace: FONTS.header,
  fontSize: 24,
  color: "8EACBF",
  align: "center",
  valign: "middle",
  margin: 0,
});

// Demo items
slide14.addText([
  { text: "Продолжение разработки игры с новыми тасками", options: { bullet: true, breakLine: true } },
  { text: "Создание epub-читалки по описанию", options: { bullet: true, breakLine: true } },
  { text: "Создание этой презентации", options: { bullet: true } },
], {
  x: 2, y: 3.5, w: 6, h: 1.6,
  fontFace: FONTS.body,
  fontSize: 16,
  color: THEME.white,
  align: "left",
  valign: "top",
  margin: 0,
  paraSpaceAfter: 8,
  bullet: { color: "8EACBF" },
});

// =============================================================================
// Slide 15 — Act 3 Divider: «Безопасность»
// =============================================================================
const slide15 = pres.addSlide();
slide15.background = { color: THEME.accent };

// Top accent bar
slide15.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 0.06,
  fill: { color: THEME.secondary },
});

// Act number
slide15.addText("Акт 3", {
  x: 1, y: 1.6, w: 8, h: 0.8,
  fontFace: FONTS.body,
  fontSize: 20,
  color: THEME.secondary,
  align: "center",
  valign: "middle",
  margin: 0,
});

// Main title
slide15.addText("Безопасность", {
  x: 1, y: 2.2, w: 8, h: 1.4,
  fontFace: FONTS.header,
  fontSize: 44,
  bold: true,
  color: THEME.white,
  align: "center",
  valign: "middle",
  margin: 0,
});

// Decorative bottom bar
slide15.addShape(pres.shapes.RECTANGLE, {
  x: 3.5, y: 3.8, w: 3, h: 0.04,
  fill: { color: THEME.secondary },
});

// =============================================================================
// Slide 16 — «Безопасность: три уровня защиты»
// =============================================================================
const slide16 = pres.addSlide();
slide16.background = { color: THEME.lightBg };

// Left accent bar
slide16.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 0.08, h: 5.625,
  fill: { color: THEME.primary },
});

// Title
slide16.addText("Безопасность: три уровня защиты", {
  x: 0.7, y: 0.3, w: 8.6, h: 0.7,
  fontFace: FONTS.header,
  fontSize: 32,
  bold: true,
  color: THEME.accent,
  align: "left",
  valign: "middle",
  margin: 0,
});

// Three layers as stacked bars (bottom to top = level 1 to level 3)
const layerW = 8.6;
const layerH = 1.25;
const layerGap = 0.15;
const layerStartY = 1.2;
const layers = [
  {
    level: "3",
    title: "Devcontainer (Docker)",
    color: THEME.primary,
    items: "Полная изоляция на уровне контейнера · Спецификация вокруг Dockerfile\nРаботает на разных ОС и runtime · Поддержка в IDE",
  },
  {
    level: "2",
    title: "Sandboxing приложения",
    color: THEME.secondary,
    items: "Ограничения на bash tool, агент спрашивает разрешение\nНа macOS из коробки, на Linux нет · Скрипты в общем user namespace",
  },
  {
    level: "1",
    title: "Alignment модели",
    color: THEME.textMuted,
    items: "Claude не сразу «поймёт» опасный запрос\nЛегко обходится — ненадёжный уровень",
  },
];

layers.forEach((layer, i) => {
  const ly = layerStartY + i * (layerH + layerGap);

  // Layer background
  slide16.addShape(pres.shapes.RECTANGLE, {
    x: 0.7, y: ly, w: layerW, h: layerH,
    fill: { color: THEME.white },
    shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.08 },
  });

  // Left color accent
  slide16.addShape(pres.shapes.RECTANGLE, {
    x: 0.7, y: ly, w: 0.08, h: layerH,
    fill: { color: layer.color },
  });

  // Level badge
  slide16.addShape(pres.shapes.RECTANGLE, {
    x: 1.0, y: ly + 0.15, w: 0.6, h: 0.4,
    fill: { color: layer.color },
  });
  slide16.addText(layer.level, {
    x: 1.0, y: ly + 0.15, w: 0.6, h: 0.4,
    fontFace: FONTS.body,
    fontSize: 16,
    bold: true,
    color: THEME.white,
    align: "center",
    valign: "middle",
    margin: 0,
  });

  // Layer title
  slide16.addText(layer.title, {
    x: 1.8, y: ly + 0.1, w: 7.3, h: 0.4,
    fontFace: FONTS.body,
    fontSize: 16,
    bold: true,
    color: THEME.accent,
    align: "left",
    valign: "middle",
    margin: 0,
  });

  // Layer details
  slide16.addText(layer.items, {
    x: 1.8, y: ly + 0.5, w: 7.3, h: layerH - 0.6,
    fontFace: FONTS.body,
    fontSize: 12,
    color: THEME.textMuted,
    align: "left",
    valign: "top",
    margin: 0,
  });
});

// =============================================================================
// Slide 17 — «Devcontainer: как это работает»
// =============================================================================
const slide17 = pres.addSlide();
slide17.background = { color: THEME.lightBg };

// Left accent bar
slide17.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 0.08, h: 5.625,
  fill: { color: THEME.primary },
});

// Title
slide17.addText("Devcontainer: как это работает", {
  x: 0.7, y: 0.4, w: 8.6, h: 0.8,
  fontFace: FONTS.header,
  fontSize: 32,
  bold: true,
  color: THEME.accent,
  align: "left",
  valign: "middle",
  margin: 0,
});

// Three component cards
const dcComponents = [
  {
    name: "devcontainer.json",
    desc: "Конфигурация контейнера — extensions, mounts, env vars, ports",
  },
  {
    name: "Dockerfile",
    desc: "Образ со всеми зависимостями — Node.js, Claude Code, zsh, git-delta",
  },
  {
    name: "init-firewall.sh",
    desc: "iptables для ограничения сети — NET_ADMIN, NET_RAW capabilities",
  },
];

const dcCardStartY = 1.5;
const dcCardH = 0.85;
const dcCardGap = 0.15;

dcComponents.forEach((comp, i) => {
  const cy = dcCardStartY + i * (dcCardH + dcCardGap);

  // Card background
  slide17.addShape(pres.shapes.RECTANGLE, {
    x: 0.7, y: cy, w: 8.6, h: dcCardH,
    fill: { color: THEME.white },
    shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.08 },
  });

  // Left accent
  slide17.addShape(pres.shapes.RECTANGLE, {
    x: 0.7, y: cy, w: 0.06, h: dcCardH,
    fill: { color: THEME.secondary },
  });

  // Component name
  slide17.addText(comp.name, {
    x: 1.0, y: cy, w: 3.0, h: dcCardH,
    fontFace: "Consolas",
    fontSize: 15,
    bold: true,
    color: THEME.accent,
    align: "left",
    valign: "middle",
    margin: 0,
  });

  // Component description
  slide17.addText(comp.desc, {
    x: 4.0, y: cy, w: 5.1, h: dcCardH,
    fontFace: FONTS.body,
    fontSize: 14,
    color: THEME.textMuted,
    align: "left",
    valign: "middle",
    margin: 0,
  });
});

// Key insight callout
slide17.addShape(pres.shapes.RECTANGLE, {
  x: 0.7, y: 4.2, w: 8.6, h: 0.9,
  fill: { color: THEME.accent },
});
slide17.addText("Агент работает с полными правами (--dangerously-skip-permissions),\nно полностью изолирован от хоста", {
  x: 0.7, y: 4.2, w: 8.6, h: 0.9,
  fontFace: FONTS.body,
  fontSize: 16,
  bold: true,
  color: THEME.white,
  align: "center",
  valign: "middle",
  margin: 0,
});

// Link
slide17.addText("containers.dev", {
  x: 0.7, y: 5.2, w: 8.6, h: 0.3,
  fontFace: FONTS.body,
  fontSize: 12,
  color: THEME.textMuted,
  align: "left",
  valign: "middle",
  margin: 0,
  hyperlink: { url: "https://containers.dev" },
});

// =============================================================================
// Slide 18 — DEMO «Ralph Loop + Devcontainer»
// =============================================================================
const slide18 = pres.addSlide();
slide18.background = { color: THEME.secondary };

// Top accent bar
slide18.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 0.06,
  fill: { color: THEME.primary },
});

// DEMO label
slide18.addText("DEMO", {
  x: 1, y: 1.2, w: 8, h: 1.4,
  fontFace: FONTS.header,
  fontSize: 72,
  bold: true,
  color: THEME.white,
  align: "center",
  valign: "middle",
  margin: 0,
});

// Subtitle
slide18.addText("Ralph Loop + Devcontainer", {
  x: 1, y: 2.6, w: 8, h: 0.7,
  fontFace: FONTS.header,
  fontSize: 24,
  color: "8EACBF",
  align: "center",
  valign: "middle",
  margin: 0,
});

// Demo command
slide18.addShape(pres.shapes.RECTANGLE, {
  x: 2, y: 3.6, w: 6, h: 0.7,
  fill: { color: THEME.accent },
});
slide18.addText("./ralph.sh --devcontainer", {
  x: 2, y: 3.6, w: 6, h: 0.7,
  fontFace: "Consolas",
  fontSize: 18,
  color: THEME.white,
  align: "center",
  valign: "middle",
  margin: 0,
});

// Project note
slide18.addText("на проекте task-tracker", {
  x: 2, y: 4.4, w: 6, h: 0.5,
  fontFace: FONTS.body,
  fontSize: 14,
  color: "8EACBF",
  align: "center",
  valign: "middle",
  margin: 0,
});

// =============================================================================
// Slide 19 — «Итоги»
// =============================================================================
const slide19 = pres.addSlide();
slide19.background = { color: THEME.lightBg };

// Left accent bar
slide19.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 0.08, h: 5.625,
  fill: { color: THEME.primary },
});

// Title
slide19.addText("Итоги", {
  x: 0.7, y: 0.3, w: 8.6, h: 0.7,
  fontFace: FONTS.header,
  fontSize: 36,
  bold: true,
  color: THEME.accent,
  align: "left",
  valign: "middle",
  margin: 0,
});

// Two-column layout
const prosConsColW = 4.1;
const prosConsColH = 4.0;
const prosConsTopY = 1.2;
const prosConsLeftX = 0.7;
const prosConsRightX = 5.2;

// Left column — Минусы
slide19.addShape(pres.shapes.RECTANGLE, {
  x: prosConsLeftX, y: prosConsTopY, w: prosConsColW, h: prosConsColH,
  fill: { color: THEME.white },
  shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.08 },
});

// Red top bar for cons
slide19.addShape(pres.shapes.RECTANGLE, {
  x: prosConsLeftX, y: prosConsTopY, w: prosConsColW, h: 0.06,
  fill: { color: "C53030" },
});

slide19.addText("Минусы", {
  x: prosConsLeftX + 0.2, y: prosConsTopY + 0.15, w: prosConsColW - 0.4, h: 0.5,
  fontFace: FONTS.body,
  fontSize: 18,
  bold: true,
  color: "C53030",
  align: "left",
  valign: "middle",
  margin: 0,
});

slide19.addText([
  { text: "Объём тулинга и вариаций зашкаливает", options: { bullet: true, breakLine: true } },
  { text: "Настройка CLAUDE.md — пробы и ошибки", options: { bullet: true, breakLine: true } },
  { text: "В автономе агент может зависнуть", options: { bullet: true, breakLine: true } },
  { text: "Devcontainer: отдельный Dockerfile под каждый стек", options: { bullet: true, breakLine: true } },
  { text: "Не для параллельной разработки (локальные таски, git flow)", options: { bullet: true } },
], {
  x: prosConsLeftX + 0.2, y: prosConsTopY + 0.7, w: prosConsColW - 0.4, h: prosConsColH - 0.9,
  fontFace: FONTS.body,
  fontSize: 13,
  color: THEME.textDark,
  align: "left",
  valign: "top",
  margin: 0,
  paraSpaceAfter: 8,
  bullet: { color: "C53030" },
});

// Right column — Плюсы
slide19.addShape(pres.shapes.RECTANGLE, {
  x: prosConsRightX, y: prosConsTopY, w: prosConsColW, h: prosConsColH,
  fill: { color: THEME.white },
  shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.08 },
});

// Green top bar for pros
slide19.addShape(pres.shapes.RECTANGLE, {
  x: prosConsRightX, y: prosConsTopY, w: prosConsColW, h: 0.06,
  fill: { color: "2F855A" },
});

slide19.addText("Плюсы", {
  x: prosConsRightX + 0.2, y: prosConsTopY + 0.15, w: prosConsColW - 0.4, h: 0.5,
  fontFace: FONTS.body,
  fontSize: 18,
  bold: true,
  color: "2F855A",
  align: "left",
  valign: "middle",
  margin: 0,
});

slide19.addText([
  { text: "Рабочие решения для автономной и безопасной разработки", options: { bullet: true, breakLine: true } },
  { text: "Тиражируемость: Claude, Codex, Gemini", options: { bullet: true, breakLine: true } },
  { text: "Полный контроль и контекст в одном месте", options: { bullet: true, breakLine: true } },
  { text: "Универсальность: код, презентации, анализ", options: { bullet: true, breakLine: true } },
  { text: "Шаринг через git", options: { bullet: true, breakLine: true } },
  { text: "Чем круче модель — тем меньше тулинга", options: { bullet: true } },
], {
  x: prosConsRightX + 0.2, y: prosConsTopY + 0.7, w: prosConsColW - 0.4, h: prosConsColH - 0.9,
  fontFace: FONTS.body,
  fontSize: 13,
  color: THEME.textDark,
  align: "left",
  valign: "top",
  margin: 0,
  paraSpaceAfter: 8,
  bullet: { color: "2F855A" },
});

// =============================================================================
// Slide 20 — «Ссылки»
// =============================================================================
const slide20 = pres.addSlide();
slide20.background = { color: THEME.lightBg };

// Left accent bar
slide20.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 0, w: 0.08, h: 5.625,
  fill: { color: THEME.primary },
});

// Title
slide20.addText("Ссылки", {
  x: 0.7, y: 0.4, w: 8.6, h: 0.8,
  fontFace: FONTS.header,
  fontSize: 36,
  bold: true,
  color: THEME.accent,
  align: "left",
  valign: "middle",
  margin: 0,
});

// Links as styled cards
const links = [
  { name: "Backlog.md", url: "https://github.com/MrLesk/Backlog.md", desc: "CLI + MCP тулинг для задач в Markdown" },
  { name: "Ralph (оригинал)", url: "https://github.com/snarktank/ralph", desc: "Оригинальный Ralph loop от snarktank" },
  { name: "Backlog Ralph Loop", url: "https://github.com/dddpaul/ralph", desc: "Форк с интеграцией Backlog.md и devcontainer" },
  { name: "Dev Containers", url: "https://containers.dev", desc: "Спецификация Development Containers" },
  { name: "Ralph idea", url: "https://ghuntley.com/ralph", desc: "Идея Ralph — clean agent per task" },
];

const linkCardStartY = 1.5;
const linkCardH = 0.7;
const linkCardGap = 0.12;

links.forEach((link, i) => {
  const ly = linkCardStartY + i * (linkCardH + linkCardGap);

  // Card background
  slide20.addShape(pres.shapes.RECTANGLE, {
    x: 0.7, y: ly, w: 8.6, h: linkCardH,
    fill: { color: THEME.white },
    shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.08 },
  });

  // Left accent
  slide20.addShape(pres.shapes.RECTANGLE, {
    x: 0.7, y: ly, w: 0.06, h: linkCardH,
    fill: { color: THEME.secondary },
  });

  // Link name
  slide20.addText(link.name, {
    x: 1.0, y: ly, w: 3.0, h: linkCardH,
    fontFace: FONTS.body,
    fontSize: 16,
    bold: true,
    color: THEME.accent,
    align: "left",
    valign: "middle",
    margin: 0,
  });

  // Description
  slide20.addText(link.desc, {
    x: 4.0, y: ly, w: 3.6, h: linkCardH,
    fontFace: FONTS.body,
    fontSize: 13,
    color: THEME.textMuted,
    align: "left",
    valign: "middle",
    margin: 0,
  });

  // URL (clickable)
  slide20.addText(link.url.replace("https://", ""), {
    x: 7.6, y: ly, w: 1.6, h: linkCardH,
    fontFace: FONTS.body,
    fontSize: 10,
    color: THEME.primary,
    align: "right",
    valign: "middle",
    margin: 0,
    hyperlink: { url: link.url },
  });
});

// =============================================================================
// Save
// =============================================================================
pres.writeFile({ fileName: "presentation.pptx" }).then(() => {
  console.log("Created presentation.pptx");
});
