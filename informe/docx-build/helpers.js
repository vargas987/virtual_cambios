const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle,
  PageBreak, TableOfContents, Header, Footer, PageNumber, VerticalAlign,
  convertInchesToTwip, LevelFormat, NumberFormat, ExternalHyperlink,
  TabStopType, TabStopPosition, ImageRun
} = require("docx");
const fs = require("fs");

// ── PALETA VERDE INSTITUCIONAL / SEGURIDAD ─────────────────────
const C = {
  verdeNoche:    "0F2E24",
  verdeBosque:   "1E5A43",
  verdeMedio:    "2F7D5C",
  verdeOliva:    "6B8E23",
  menta:         "A7D7C5",
  mentaBg:       "E8F4EF",
  crema:         "F7F3E8",
  arena:         "E8DCC5",
  dorado:        "C9A227",
  doradoBg:      "FFF7D6",
  ambar:         "D9822B",
  ambarBg:       "FCE8D2",
  coral:         "C94C4C",
  coralBg:       "F9E1E1",
  exitoBg:       "E4F2E4",
  grisTexto:     "333333",
  grisSecundario:"6B6B6B",
  grisBorde:     "CFC7B8",
  grisFilaAlt:   "FAF7EF",
  codigoBg:      "1C1F1D",
  blanco:        "FFFFFF",
  tableHead:     "0F2E24",
};

const FONT_TITLE = "Cambria";
const FONT_BODY = "Calibri";
const FONT_CODE = "Consolas";

// ───────────────────────── HELPERS ─────────────────────────

function h1(text, num) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 480, after: 240 },
    border: { bottom: { color: C.verdeNoche, space: 6, style: BorderStyle.SINGLE, size: 12 } },
    children: [
      new TextRun({ text: num ? `${num}  ` : "", bold: true, color: C.dorado, font: FONT_TITLE, size: 30 }),
      new TextRun({ text, bold: true, color: C.verdeNoche, font: FONT_TITLE, size: 30 }),
    ],
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 320, after: 160 },
    children: [new TextRun({ text, bold: true, color: C.verdeBosque, font: FONT_TITLE, size: 25 })],
  });
}

function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 240, after: 120 },
    children: [new TextRun({ text, bold: true, color: C.verdeMedio, font: FONT_TITLE, size: 22 })],
  });
}

function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 200, line: 300 },
    alignment: AlignmentType.JUSTIFIED,
    children: Array.isArray(text)
      ? text
      : [new TextRun({ text, color: C.grisTexto, font: FONT_BODY, size: 22, ...opts })],
  });
}

function bullet(text, level = 0) {
  return new Paragraph({
    spacing: { after: 100 },
    alignment: AlignmentType.JUSTIFIED,
    numbering: { reference: "bullet-list", level },
    children: [new TextRun({ text, color: C.grisTexto, font: FONT_BODY, size: 22 })],
  });
}

function chapterSeparator(numeral, title) {
  return new Table({
    width: { size: 9638, type: WidthType.DXA },
    columnWidths: [9638],
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: C.verdeNoche },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: C.verdeNoche },
      left: { style: BorderStyle.SINGLE, size: 4, color: C.verdeNoche },
      right: { style: BorderStyle.SINGLE, size: 4, color: C.verdeNoche },
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 9638, type: WidthType.DXA },
            shading: { type: ShadingType.CLEAR, fill: C.verdeNoche },
            margins: { top: 200, bottom: 200, left: 300, right: 300 },
            children: [
              new Paragraph({
                alignment: AlignmentType.LEFT,
                children: [
                  new TextRun({ text: `CAPÍTULO ${numeral}`, bold: true, color: C.dorado, font: FONT_TITLE, size: 20 }),
                ],
              }),
              new Paragraph({
                alignment: AlignmentType.LEFT,
                children: [
                  new TextRun({ text: title, bold: true, color: C.blanco, font: FONT_TITLE, size: 32 }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

// Colored note box (info / warning / privacy)
function box(label, text, kind) {
  const styles = {
    nota:     { bg: C.mentaBg,  border: C.verdeBosque, labelColor: C.verdeBosque, tag: "NOTA TÉCNICA" },
    importante: { bg: C.doradoBg, border: C.dorado,    labelColor: "7A5E10",      tag: "IMPORTANTE" },
    privacidad: { bg: C.coralBg,  border: C.coral,      labelColor: C.coral,       tag: "PRIVACIDAD" },
    evidencia: { bg: C.arena,    border: C.verdeOliva,  labelColor: C.verdeOliva,  tag: "EVIDENCIA" },
  };
  const st = styles[kind] || styles.nota;
  return new Table({
    width: { size: 9638, type: WidthType.DXA },
    columnWidths: [9638],
    borders: {
      top: { style: BorderStyle.SINGLE, size: 8, color: st.border },
      bottom: { style: BorderStyle.SINGLE, size: 8, color: st.border },
      left: { style: BorderStyle.SINGLE, size: 8, color: st.border },
      right: { style: BorderStyle.SINGLE, size: 8, color: st.border },
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 9638, type: WidthType.DXA },
            shading: { type: ShadingType.CLEAR, fill: st.bg },
            margins: { top: 160, bottom: 160, left: 220, right: 220 },
            children: [
              new Paragraph({
                spacing: { after: 80 },
                children: [new TextRun({ text: `${label || st.tag}`, bold: true, color: st.labelColor, font: FONT_TITLE, size: 20 })],
              }),
              new Paragraph({
                alignment: AlignmentType.JUSTIFIED,
                children: [new TextRun({ text, color: C.grisTexto, font: FONT_BODY, size: 21 })],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

// Placeholder box for images/screenshots with dashed-look border
function imagePlaceholder(text) {
  return new Table({
    width: { size: 9638, type: WidthType.DXA },
    columnWidths: [9638],
    borders: {
      top: { style: BorderStyle.DASHED, size: 8, color: C.dorado },
      bottom: { style: BorderStyle.DASHED, size: 8, color: C.dorado },
      left: { style: BorderStyle.DASHED, size: 8, color: C.dorado },
      right: { style: BorderStyle.DASHED, size: 8, color: C.dorado },
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 9638, type: WidthType.DXA },
            shading: { type: ShadingType.CLEAR, fill: C.crema },
            verticalAlign: VerticalAlign.CENTER,
            margins: { top: 500, bottom: 500, left: 300, right: 300 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [new TextRun({ text: "🖼  " + text, italics: true, color: C.grisSecundario, font: FONT_BODY, size: 20 })],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

// Real image embedded, with a caption below it
function imageFigure(imagePath, width, height, caption) {
  const buffer = fs.readFileSync(imagePath);
  const ext = imagePath.toLowerCase().endsWith(".png") ? "png" : "jpg";
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 120 },
      children: [
        new ImageRun({
          type: ext,
          data: buffer,
          transformation: { width, height },
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 240 },
      children: [new TextRun({ text: caption, italics: true, color: C.grisSecundario, font: FONT_BODY, size: 19 })],
    }),
  ];
}

// Code / command box
function codeBox(lines) {
  return new Table({
    width: { size: 9638, type: WidthType.DXA },
    columnWidths: [9638],
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: C.verdeNoche },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: C.verdeNoche },
      left: { style: BorderStyle.SINGLE, size: 4, color: C.verdeNoche },
      right: { style: BorderStyle.SINGLE, size: 4, color: C.verdeNoche },
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 9638, type: WidthType.DXA },
            shading: { type: ShadingType.CLEAR, fill: C.codigoBg },
            margins: { top: 160, bottom: 160, left: 220, right: 220 },
            children: lines.map((l, i) => new Paragraph({
              spacing: { after: i === lines.length - 1 ? 0 : 40 },
              children: [new TextRun({ text: l, color: C.menta, font: FONT_CODE, size: 19 })],
            })),
          }),
        ],
      }),
    ],
  });
}

// Generic data table: header row + rows of strings, optional column widths (DXA, must sum ~9638)
function dataTable(headers, rows, colWidths) {
  const totalWidth = 9638;
  const widths = colWidths || headers.map(() => Math.floor(totalWidth / headers.length));
  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map((htext, i) => new TableCell({
      width: { size: widths[i], type: WidthType.DXA },
      shading: { type: ShadingType.CLEAR, fill: C.tableHead },
      verticalAlign: VerticalAlign.CENTER,
      margins: { top: 100, bottom: 100, left: 120, right: 120 },
      children: [new Paragraph({
        children: [new TextRun({ text: htext, bold: true, color: C.blanco, font: FONT_BODY, size: 20 })],
      })],
    })),
  });
  const bodyRows = rows.map((row, ridx) => new TableRow({
    children: row.map((cell, i) => new TableCell({
      width: { size: widths[i], type: WidthType.DXA },
      shading: { type: ShadingType.CLEAR, fill: ridx % 2 === 0 ? C.blanco : C.grisFilaAlt },
      verticalAlign: VerticalAlign.CENTER,
      margins: { top: 90, bottom: 90, left: 120, right: 120 },
      children: [new Paragraph({
        alignment: AlignmentType.LEFT,
        children: [new TextRun({ text: cell, color: C.grisTexto, font: FONT_BODY, size: 20 })],
      })],
    })),
  }));
  return new Table({
    width: { size: totalWidth, type: WidthType.DXA },
    columnWidths: widths,
    borders: {
      top: { style: BorderStyle.SINGLE, size: 2, color: C.grisBorde },
      bottom: { style: BorderStyle.SINGLE, size: 2, color: C.grisBorde },
      left: { style: BorderStyle.SINGLE, size: 2, color: C.grisBorde },
      right: { style: BorderStyle.SINGLE, size: 2, color: C.grisBorde },
      insideHorizontal: { style: BorderStyle.SINGLE, size: 2, color: C.grisBorde },
      insideVertical: { style: BorderStyle.SINGLE, size: 2, color: C.grisBorde },
    },
    rows: [headerRow, ...bodyRows],
  });
}

function spacer(h = 200) {
  return new Paragraph({ spacing: { after: h }, children: [] });
}

function pageBreak() {
  return new Paragraph({ children: [new PageBreak()] });
}

module.exports = {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle,
  PageBreak, TableOfContents, Header, Footer, PageNumber, VerticalAlign,
  convertInchesToTwip, LevelFormat, NumberFormat, ExternalHyperlink,
  TabStopType, TabStopPosition, fs, ImageRun,
  C, FONT_TITLE, FONT_BODY, FONT_CODE,
  h1, h2, h3, p, bullet, chapterSeparator, box, imagePlaceholder, imageFigure, codeBox,
  dataTable, spacer, pageBreak,
};
