// app/api/export/pdf/route.ts
import { NextRequest, NextResponse } from "next/server";
import {
  PDFDocument,
  StandardFonts,
  rgb,
  type PDFFont,
  type PDFPage,
} from "pdf-lib";
import { prisma } from "@/lib/db";

type ExportType = "manuscript" | "part" | "chapter" | "scene";

type TextRun = {
  text: string;
  bold: boolean;
  italic: boolean;
  fontSize?: number;
};

type PdfSection = {
  kind: "part" | "chapter" | "scene";
  heading: string;
  html?: string;
};

type FontSet = {
  regular: PDFFont;
  bold: PDFFont;
  italic: PDFFont;
  boldItalic: PDFFont;
};

function parseFontSizePt(styleAttr: string | undefined): number | undefined {
  if (!styleAttr) return undefined;
  const match = styleAttr.match(/font-size\s*:\s*([\d.]+)\s*(px|pt|rem|em)?/i);
  if (!match) return undefined;
  const value = Number(match[1]);
  if (!Number.isFinite(value) || value <= 0) return undefined;

  const unit = (match[2] || "px").toLowerCase();
  if (unit === "pt") return value;
  if (unit === "rem" || unit === "em") return value * 12;
  return value * 0.75; // px -> pt approximation
}

function decodeEntities(str: string): string {
  return str
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'");
}

function sanitizeWinAnsi(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/[^\x20-\x7E\xA0-\xFF\n]/g, "");
}

function htmlToParagraphs(html: string, baseSize = 11): TextRun[][] {
  const cleaned = html
    .replace(/\r\n/g, "\n")
    // Normalize scene divider variants before splitting blocks
    .replace(
      /<p[^>]*>\s*(?:-\s*\*\s*\*|\*\s*\*\s*\*|\*\s*\*)\s*<\/p>/gi,
      "\n\n* * *\n\n",
    )
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|h[1-6]|li|blockquote)>/gi, "\n\n");

  const rawParagraphs = cleaned.split(/\n{2,}/);
  const paragraphs: TextRun[][] = [];
  const tokenRegex = /(<[^>]+>|[^<]+)/g;

  for (const rawPara of rawParagraphs) {
    const trimmed = rawPara.trim();
    if (!trimmed) continue;

    // Strip accidental running-header / page-number artifacts from pasted drafts
    if (/^(?:page\s*)?\d+$/i.test(trimmed)) continue;

    const runs: TextRun[] = [];
    const stack: { bold: boolean; italic: boolean; fontSize?: number }[] = [
      { bold: false, italic: false, fontSize: undefined },
    ];

    let match: RegExpExecArray | null;
    tokenRegex.lastIndex = 0;

    while ((match = tokenRegex.exec(trimmed)) !== null) {
      const token = match[0];
      const top = stack[stack.length - 1];

      if (token.startsWith("<")) {
        const isClosing = token.startsWith("</");
        const tagMatch = token.match(/^<\/?\s*([a-z0-9]+)/i);
        const tag = tagMatch ? tagMatch[1].toLowerCase() : "";

        if (isClosing) {
          if (stack.length > 1) stack.pop();
        } else {
          const styleMatch = token.match(/style\s*=\s*["']([^"']*)["']/i);
          const styleStr = styleMatch?.[1] ?? "";
          const parsedSize = parseFontSizePt(styleStr);

          const nextBold =
            top.bold ||
            tag === "strong" ||
            tag === "b" ||
            /font-weight\s*:\s*(bold|[6-9]00)/i.test(styleStr);
          const nextItalic =
            top.italic ||
            tag === "em" ||
            tag === "i" ||
            /font-style\s*:\s*italic/i.test(styleStr);
          const nextSize = parsedSize ?? top.fontSize;

          stack.push({
            bold: nextBold,
            italic: nextItalic,
            fontSize: nextSize,
          });
        }
      } else {
        const text = sanitizeWinAnsi(decodeEntities(token)).replace(
          /\s+/g,
          " ",
        );
        if (text) {
          runs.push({
            text,
            bold: top.bold,
            italic: top.italic,
            fontSize: top.fontSize ?? baseSize,
          });
        }
      }
    }

    if (runs.length > 0) {
      paragraphs.push(runs);
    }
  }

  return paragraphs;
}

function pickFont(
  run: { bold: boolean; italic: boolean },
  fonts: FontSet,
): PDFFont {
  if (run.bold && run.italic) return fonts.boldItalic;
  if (run.bold) return fonts.bold;
  if (run.italic) return fonts.italic;
  return fonts.regular;
}

function wrapRuns(
  runs: TextRun[],
  maxWidth: number,
  fonts: FontSet,
  fallbackSize: number,
) {
  type PositionedRun = {
    text: string;
    font: PDFFont;
    size: number;
    width: number;
  };
  const lines: { items: PositionedRun[]; lineHeight: number }[] = [];

  let currentItems: PositionedRun[] = [];
  let currentWidth = 0;
  let currentMaxSize = fallbackSize;

  const flushLine = () => {
    lines.push({
      items: currentItems,
      lineHeight: currentMaxSize * 1.45,
    });
    currentItems = [];
    currentWidth = 0;
    currentMaxSize = fallbackSize;
  };

  for (const run of runs) {
    const size = run.fontSize ?? fallbackSize;
    const font = pickFont(run, fonts);
    const tokens = run.text.split(/(\s+)/).filter(Boolean);

    for (const token of tokens) {
      const isSpace = /^\s+$/.test(token);
      const wordText = isSpace ? " " : token;
      const width = font.widthOfTextAtSize(wordText, size);

      if (
        !isSpace &&
        currentWidth + width > maxWidth &&
        currentItems.length > 0
      ) {
        flushLine();
      }

      if (isSpace && currentItems.length === 0) continue;

      currentItems.push({ text: wordText, font, size, width });
      currentWidth += width;
      if (size > currentMaxSize) currentMaxSize = size;
    }
  }

  if (currentItems.length > 0) flushLine();
  return lines;
}

function slugify(input: string): string {
  return (
    sanitizeWinAnsi(input)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "export"
  );
}

export async function GET(req: NextRequest) {
  const type = req.nextUrl.searchParams.get("type") as ExportType | null;
  const id = Number(req.nextUrl.searchParams.get("id"));

  if (
    !type ||
    !["manuscript", "part", "chapter", "scene"].includes(type) ||
    !Number.isInteger(id) ||
    id <= 0
  ) {
    return NextResponse.json({ error: "Invalid type or id" }, { status: 400 });
  }

  let docTitle = "Export";
  let subtitle = "";
  let authorName = "";
  const sections: PdfSection[] = [];
  const seenSceneIds = new Set<number>();

  const pushScene = (scene: {
    id: number;
    title: string | null;
    text: string | null;
  }) => {
    if (seenSceneIds.has(scene.id)) return;
    seenSceneIds.add(scene.id);
    sections.push({
      kind: "scene",
      heading: scene.title || "Untitled Scene",
      html: scene.text ?? "",
    });
  };

  if (type === "scene") {
    const scene = await prisma.scene.findUnique({ where: { id } });
    if (!scene) {
      return NextResponse.json({ error: "Scene not found" }, { status: 404 });
    }
    docTitle = scene.title || "Untitled Scene";
    pushScene(scene);
  } else if (type === "chapter") {
    const chapter = await prisma.chapter.findUnique({ where: { id } });
    if (!chapter) {
      return NextResponse.json({ error: "Chapter not found" }, { status: 404 });
    }
    docTitle = chapter.title || "Untitled Chapter";
    sections.push({ kind: "chapter", heading: docTitle });

    const scenes = await prisma.scene.findMany({
      where: { id: { in: chapter.sceneIds } },
    });
    const sceneMap = new Map(scenes.map((s) => [s.id, s]));

    for (const sceneId of chapter.sceneIds) {
      const scene = sceneMap.get(sceneId);
      if (scene) pushScene(scene);
    }
  } else if (type === "part") {
    const part = await prisma.part.findUnique({ where: { id } });
    if (!part) {
      return NextResponse.json({ error: "Part not found" }, { status: 404 });
    }
    docTitle = part.title || "Untitled Part";
    sections.push({ kind: "part", heading: docTitle });

    const chapters = await prisma.chapter.findMany({
      where: { id: { in: part.chapterIds } },
    });
    const chapterMap = new Map(chapters.map((c) => [c.id, c]));
    const sceneIds = chapters.flatMap((c) => c.sceneIds);
    const scenes = await prisma.scene.findMany({
      where: { id: { in: sceneIds } },
    });
    const sceneMap = new Map(scenes.map((s) => [s.id, s]));

    for (const chapterId of part.chapterIds) {
      const chapter = chapterMap.get(chapterId);
      if (!chapter) continue;
      sections.push({
        kind: "chapter",
        heading: chapter.title || "Untitled Chapter",
      });
      for (const sceneId of chapter.sceneIds) {
        const scene = sceneMap.get(sceneId);
        if (scene) pushScene(scene);
      }
    }
  } else {
    const manuscript = await prisma.manuscript.findUnique({
      where: { id },
      include: { parts: true, chapters: true, scenes: true },
    });
    if (!manuscript) {
      return NextResponse.json(
        { error: "Manuscript not found" },
        { status: 404 },
      );
    }

    docTitle = manuscript.title || "Manuscript";
    // Adjust these field lookups if your Prisma schema uses different names
    subtitle =
      "subtitle" in manuscript && typeof manuscript.subtitle === "string"
        ? manuscript.subtitle
        : "";
    authorName =
      "author" in manuscript && typeof manuscript.author === "string"
        ? manuscript.author
        : "";

    const partMap = new Map(manuscript.parts.map((p) => [p.id, p]));
    const chapterMap = new Map(manuscript.chapters.map((c) => [c.id, c]));
    const sceneMap = new Map(manuscript.scenes.map((s) => [s.id, s]));

    const pushChapter = (chapterId: number) => {
      const chapter = chapterMap.get(chapterId);
      if (!chapter) return;
      sections.push({
        kind: "chapter",
        heading: chapter.title || "Untitled Chapter",
      });
      for (const sceneId of chapter.sceneIds) {
        const scene = sceneMap.get(sceneId);
        if (scene) pushScene(scene);
      }
    };

    for (const childKey of manuscript.childrenIds) {
      const [kind, rawId] = childKey.split(":");
      const childId = Number(rawId);
      if (kind === "part") {
        const part = partMap.get(childId);
        if (!part) continue;
        sections.push({ kind: "part", heading: part.title || "Untitled Part" });
        for (const chapterId of part.chapterIds) {
          pushChapter(chapterId);
        }
      } else if (kind === "chapter") {
        pushChapter(childId);
      }
    }

    // Fallback: include any orphan scenes not linked via ordering arrays
    for (const scene of manuscript.scenes) {
      if (!seenSceneIds.has(scene.id)) {
        pushScene(scene);
      }
    }
  }

  console.log("[export/pdf]", {
    type,
    id,
    docTitle,
    sectionCount: sections.length,
    headings: sections.map((s) => `${s.kind}:${s.heading}`),
  });

  const pdfDoc = await PDFDocument.create();
  const fonts: FontSet = {
    regular: await pdfDoc.embedFont(StandardFonts.Helvetica),
    bold: await pdfDoc.embedFont(StandardFonts.HelveticaBold),
    italic: await pdfDoc.embedFont(StandardFonts.HelveticaOblique),
    boldItalic: await pdfDoc.embedFont(StandardFonts.HelveticaBoldOblique),
  };

  const pageWidth = 612;
  const pageHeight = 792;
  const margin = 54;
  const headerY = pageHeight - 32;
  const contentTopY = pageHeight - 68;
  const maxWidth = pageWidth - margin * 2;

  const runningTitle = sanitizeWinAnsi(docTitle).toUpperCase();
  const cleanSubtitle = sanitizeWinAnsi(subtitle);
  const cleanAuthor = sanitizeWinAnsi(authorName);

  const addContentPage = (): PDFPage => {
    const p = pdfDoc.addPage([pageWidth, pageHeight]);

    if (type === "manuscript") {
      const headerSize = 9;
      const headerWidth = fonts.regular.widthOfTextAtSize(
        runningTitle,
        headerSize,
      );
      p.drawText(runningTitle, {
        x: Math.max(margin, (pageWidth - headerWidth) / 2),
        y: headerY,
        size: headerSize,
        font: fonts.regular,
        color: rgb(0.4, 0.4, 0.4),
      });
    }

    return p;
  };

  // Cover page for full manuscript exports
  if (type === "manuscript") {
    const coverPage = pdfDoc.addPage([pageWidth, pageHeight]);
    const titleLines = wrapRuns(
      [{ text: runningTitle, bold: true, italic: false, fontSize: 28 }],
      maxWidth,
      fonts,
      28,
    );

    let coverY = pageHeight * 0.58;
    for (const line of titleLines) {
      const lineWidth = line.items.reduce((sum, item) => sum + item.width, 0);
      let x = (pageWidth - lineWidth) / 2;
      for (const item of line.items) {
        coverPage.drawText(item.text, {
          x,
          y: coverY,
          size: item.size,
          font: item.font,
          color: rgb(0, 0, 0),
        });
        x += item.width;
      }
      coverY -= line.lineHeight;
    }

    if (cleanSubtitle) {
      const subSize = 13;
      const subWidth = fonts.italic.widthOfTextAtSize(cleanSubtitle, subSize);
      coverPage.drawText(cleanSubtitle, {
        x: Math.max(margin, (pageWidth - subWidth) / 2),
        y: coverY - 18,
        size: subSize,
        font: fonts.italic,
        color: rgb(0.25, 0.25, 0.25),
      });
      coverY -= 44;
    }

    const byline = cleanAuthor ? `by ${cleanAuthor}` : "";
    if (byline) {
      const bySize = 14;
      const byWidth = fonts.regular.widthOfTextAtSize(byline, bySize);
      coverPage.drawText(byline, {
        x: Math.max(margin, (pageWidth - byWidth) / 2),
        y: Math.min(coverY - 24, pageHeight * 0.42),
        size: bySize,
        font: fonts.regular,
        color: rgb(0.15, 0.15, 0.15),
      });
    }
  }

  let page = addContentPage();
  let y = contentTopY;
  let hasContentOnCurrentPage = false;
  let sceneIndexInChapter = 0;

  const startNewPage = () => {
    page = addContentPage();
    y = contentTopY;
    hasContentOnCurrentPage = false;
  };

  const ensureSpace = (needed: number) => {
    if (y - needed < margin) {
      startNewPage();
    }
  };

  for (let i = 0; i < sections.length; i++) {
    const section = sections[i];
    const cleanHeading = sanitizeWinAnsi(section.heading);

    if (section.kind === "part") {
      if (hasContentOnCurrentPage) startNewPage();
      sceneIndexInChapter = 0;

      const partSize = 22;
      const partLines = wrapRuns(
        [{ text: cleanHeading, bold: true, italic: false, fontSize: partSize }],
        maxWidth,
        fonts,
        partSize,
      );

      let partY = pageHeight * 0.48;
      for (const line of partLines) {
        const lineWidth = line.items.reduce((sum, item) => sum + item.width, 0);
        let x = (pageWidth - lineWidth) / 2;
        for (const item of line.items) {
          page.drawText(item.text, {
            x,
            y: partY,
            size: item.size,
            font: item.font,
            color: rgb(0, 0, 0),
          });
          x += item.width;
        }
        partY -= line.lineHeight;
      }

      // Only force a new page after a Part if there are more sections to render
      if (i < sections.length - 1) {
        startNewPage();
      }
      continue;
    }

    if (section.kind === "chapter") {
      if (hasContentOnCurrentPage) startNewPage();
      sceneIndexInChapter = 0;

      const chapterSize = 16;
      const chapterLines = wrapRuns(
        [
          {
            text: cleanHeading,
            bold: true,
            italic: false,
            fontSize: chapterSize,
          },
        ],
        maxWidth,
        fonts,
        chapterSize,
      );

      ensureSpace(chapterSize * 2.5);
      for (const line of chapterLines) {
        let x = margin;
        for (const item of line.items) {
          page.drawText(item.text, {
            x,
            y,
            size: item.size,
            font: item.font,
            color: rgb(0, 0, 0),
          });
          x += item.width;
        }
        y -= line.lineHeight;
      }
      y -= 16;
      hasContentOnCurrentPage = true;
      continue;
    }

    // Scene
    if (sceneIndexInChapter > 0) {
      ensureSpace(44);
      y -= 8;
      const divider = "* * *";
      const divWidth = fonts.regular.widthOfTextAtSize(divider, 12);
      page.drawText(divider, {
        x: (pageWidth - divWidth) / 2,
        y,
        size: 12,
        font: fonts.regular,
        color: rgb(0.25, 0.25, 0.25),
      });
      y -= 24;
    }
    sceneIndexInChapter += 1;

    if (section.html) {
      const paragraphs = htmlToParagraphs(section.html, 11);
      for (const runs of paragraphs) {
        const isStandaloneDivider =
          runs.length === 1 && runs[0].text.trim() === "* * *";

        if (isStandaloneDivider) {
          ensureSpace(36);
          y -= 6;
          const divider = "* * *";
          const divWidth = fonts.regular.widthOfTextAtSize(divider, 12);
          page.drawText(divider, {
            x: (pageWidth - divWidth) / 2,
            y,
            size: 12,
            font: fonts.regular,
            color: rgb(0.25, 0.25, 0.25),
          });
          y -= 22;
          hasContentOnCurrentPage = true;
          continue;
        }

        const lines = wrapRuns(runs, maxWidth, fonts, 11);
        for (const line of lines) {
          ensureSpace(line.lineHeight);
          let x = margin;
          for (const item of line.items) {
            page.drawText(item.text, {
              x,
              y,
              size: item.size,
              font: item.font,
              color: rgb(0.1, 0.1, 0.1),
            });
            x += item.width;
          }
          y -= line.lineHeight;
        }
        y -= 8;
        hasContentOnCurrentPage = true;
      }
    }
  }

  const bytes = await pdfDoc.save();
  const filename = `${slugify(docTitle)}.pdf`;

  return new NextResponse(Buffer.from(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
