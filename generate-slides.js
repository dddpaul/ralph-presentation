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
// Save
// =============================================================================
pres.writeFile({ fileName: "presentation.pptx" }).then(() => {
  console.log("Created presentation.pptx");
});
