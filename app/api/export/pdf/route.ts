// app/api/export/pdf/route.ts
import { NextRequest, NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb, type PDFFont } from "pdf-lib";
import { prisma } from "@/lib/db";

type ExportType = "manuscript" | "part" | "chapter" | "scene";

type PdfSection = {
  heading: string;
  level: 1 | 2 | 3; // 1 = part/title, 2 = chapter, 3 = scene
  body?: string;
};

function stripHtml(html: string) {
  return html
    .replace(/<\/(p|div|h[1-6]|li|br)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function wrapText(text: string, font: PDFFont, size: number, maxWidth: number) {
  const lines: string[] = [];
  for (const paragraph of text.split("\n")) {
    const trimmed = paragraph.trim();
    if (!trimmed) {
      lines.push("");
      continue;
    }

    const words = trimmed.split(/\s+/);
    let current = "";

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

export async function GET(req: NextRequest) {
  const type = req.nextUrl.searchParams.get("type") as ExportType | null;
  const id = Number(req.nextUrl.searchParams.get("id"));

  if (
    !type ||
    !["manuscript", "part", "chapter", "scene"].includes(type) ||
    !id
  ) {
    return NextResponse.json({ error: "Invalid type or id" }, { status: 400 });
  }

  let docTitle = "Export";
  const sections: PdfSection[] = [];

  if (type === "scene") {
    const scene = await prisma.scene.findUnique({ where: { id } });
    if (!scene)
      return NextResponse.json({ error: "Scene not found" }, { status: 404 });
    docTitle = scene.title || "Untitled Scene";
    sections.push({ heading: docTitle, level: 3, body: scene.text ?? "" });
  } else if (type === "chapter") {
    const chapter = await prisma.chapter.findUnique({ where: { id } });
    if (!chapter)
      return NextResponse.json({ error: "Chapter not found" }, { status: 404 });
    docTitle = chapter.title || "Untitled Chapter";
    sections.push({ heading: docTitle, level: 2 });

    const scenes = await prisma.scene.findMany({
      where: { id: { in: chapter.sceneIds } },
    });
    const sceneMap = new Map(scenes.map((s) => [s.id, s]));

    for (const sceneId of chapter.sceneIds) {
      const scene = sceneMap.get(sceneId);
      if (scene) {
        sections.push({
          heading: scene.title || "Untitled Scene",
          level: 3,
          body: scene.text ?? "",
        });
      }
    }
  } else if (type === "part") {
    const part = await prisma.part.findUnique({ where: { id } });
    if (!part)
      return NextResponse.json({ error: "Part not found" }, { status: 404 });
    docTitle = part.title || "Untitled Part";
    sections.push({ heading: docTitle, level: 1 });

    const chapters = await prisma.chapter.findMany({
      where: { id: { in: part.chapterIds } },
    });
    const chapterMap = new Map(chapters.map((c) => [c.id, c]));
    const allSceneIds = chapters.flatMap((c) => c.sceneIds);
    const scenes = await prisma.scene.findMany({
      where: { id: { in: allSceneIds } },
    });
    const sceneMap = new Map(scenes.map((s) => [s.id, s]));

    for (const chapterId of part.chapterIds) {
      const chapter = chapterMap.get(chapterId);
      if (!chapter) continue;
      sections.push({ heading: chapter.title || "Untitled Chapter", level: 2 });
      for (const sceneId of chapter.sceneIds) {
        const scene = sceneMap.get(sceneId);
        if (scene) {
          sections.push({
            heading: scene.title || "Untitled Scene",
            level: 3,
            body: scene.text ?? "",
          });
        }
      }
    }
  } else {
    // manuscript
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
    const partMap = new Map(manuscript.parts.map((p) => [p.id, p]));
    const chapterMap = new Map(manuscript.chapters.map((c) => [c.id, c]));
    const sceneMap = new Map(manuscript.scenes.map((s) => [s.id, s]));

    const pushChapter = (chapterId: number) => {
      const chapter = chapterMap.get(chapterId);
      if (!chapter) return;
      sections.push({ heading: chapter.title || "Untitled Chapter", level: 2 });
      for (const sceneId of chapter.sceneIds) {
        const scene = sceneMap.get(sceneId);
        if (scene) {
          sections.push({
            heading: scene.title || "Untitled Scene",
            level: 3,
            body: scene.text ?? "",
          });
        }
      }
    };

    for (const childKey of manuscript.childrenIds) {
      const [kind, rawId] = childKey.split(":");
      const childId = Number(rawId);
      if (kind === "part") {
        const part = partMap.get(childId);
        if (!part) continue;
        sections.push({ heading: part.title || "Untitled Part", level: 1 });
        for (const chapterId of part.chapterIds) pushChapter(chapterId);
      } else if (kind === "chapter") {
        pushChapter(childId);
      }
    }
  }

  // Build multi-page PDF
  const pdfDoc = await PDFDocument.create();
  const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const pageWidth = 612;
  const pageHeight = 792;
  const margin = 54;
  const maxWidth = pageWidth - margin * 2;

  let page = pdfDoc.addPage([pageWidth, pageHeight]);
  let y = pageHeight - margin;

  const ensureSpace = (needed: number) => {
    if (y - needed < margin) {
      page = pdfDoc.addPage([pageWidth, pageHeight]);
      y = pageHeight - margin;
    }
  };

  for (const section of sections) {
    const fontSize = section.level === 1 ? 20 : section.level === 2 ? 15 : 12;
    const lineHeight = fontSize * 1.4;
    const headingLines = wrapText(section.heading, bold, fontSize, maxWidth);

    ensureSpace(lineHeight * 2);
    for (const line of headingLines) {
      ensureSpace(lineHeight);
      page.drawText(line, {
        x: margin,
        y,
        size: fontSize,
        font: bold,
        color: rgb(0, 0, 0),
      });
      y -= lineHeight;
    }
    y -= 6;

    if (section.body) {
      const bodyLines = wrapText(
        stripHtml(section.body),
        regular,
        11,
        maxWidth,
      );
      for (const line of bodyLines) {
        ensureSpace(16);
        if (line) {
          page.drawText(line, {
            x: margin,
            y,
            size: 11,
            font: regular,
            color: rgb(0.1, 0.1, 0.1),
          });
        }
        y -= 16;
      }
      y -= 12;
    }
  }

  const bytes = await pdfDoc.save();
  const safeName =
    docTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "export";

  return new NextResponse(Buffer.from(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${safeName}.pdf"`,
    },
  });
}
