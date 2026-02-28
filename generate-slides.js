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
// Save
// =============================================================================
pres.writeFile({ fileName: "presentation.pptx" }).then(() => {
  console.log("Created presentation.pptx");
});
