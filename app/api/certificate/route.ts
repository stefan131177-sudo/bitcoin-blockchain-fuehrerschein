import { NextResponse } from "next/server";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";

function formatDate(dateISO: string, lang: "de" | "en") {
  const [y, m, d] = dateISO.split("-");
  if (!y || !m || !d) return dateISO;
  return lang === "de" ? `${d}.${m}.${y}` : `${y}-${m}-${d}`;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const lang = (searchParams.get("lang") === "en" ? "en" : "de") as "de" | "en";
  const fullName = (searchParams.get("name") ?? "").trim();
  const certId = (searchParams.get("id") ?? "").trim();
  const dateISO = (searchParams.get("date") ?? "").trim();

  if (!fullName || !certId || !dateISO) {
    return NextResponse.json({ error: "Missing name/id/date" }, { status: 400 });
  }

  // --- Create PDF
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([842, 595]); // A4 landscape (points)

  const { width, height } = page.getSize();

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  // Colors
  const bg = rgb(0.04, 0.04, 0.04); // near black
  const white = rgb(1, 1, 1);
  const softWhite = rgb(0.9, 0.9, 0.9);
  const orange = rgb(0.97, 0.58, 0.1); // btc orange-ish
  const border = rgb(0.18, 0.18, 0.18);

  // Background
  page.drawRectangle({
    x: 0,
    y: 0,
    width,
    height,
    color: bg,
  });

  // Outer border
  const margin = 36;
  page.drawRectangle({
    x: margin,
    y: margin,
    width: width - margin * 2,
    height: height - margin * 2,
    borderColor: border,
    borderWidth: 2,
  });

  // Orange accent line
  page.drawRectangle({
    x: margin,
    y: height - margin - 10,
    width: width - margin * 2,
    height: 6,
    color: orange,
  });

  // --- Embed MCN logo (optional)
  try {
    const logoPath = path.join(process.cwd(), "public", "brand", "mcn-logo.png");
    const pngBytes = fs.readFileSync(logoPath);
    const png = await pdfDoc.embedPng(pngBytes);
    const logoW = 56;
    const logoH = (png.height / png.width) * logoW;

    page.drawImage(png, {
      x: margin + 18,
      y: height - margin - 18 - logoH,
      width: logoW,
      height: logoH,
      opacity: 0.95,
    });
  } catch {
    // ignore if logo missing
  }

  // Title
  const title =
    lang === "de"
      ? "Bitcoin & Blockchain Führerschein"
      : "Bitcoin & Blockchain License";

  page.drawText(title, {
    x: margin + 18,
    y: height - margin - 90,
    size: 28,
    font: fontBold,
    color: white,
  });

  // Subtitle
  const subtitle =
    lang === "de"
      ? "Zertifikat über den erfolgreichen Abschluss"
      : "Certificate of successful completion";

  page.drawText(subtitle, {
    x: margin + 18,
    y: height - margin - 120,
    size: 14,
    font: fontRegular,
    color: softWhite,
  });

  // Name (label)
  const nameLabel = lang === "de" ? "Verliehen an" : "Awarded to";
  page.drawText(nameLabel.toUpperCase(), {
    x: margin + 18,
    y: height / 2 + 70,
    size: 10,
    font: fontBold,
    color: softWhite,
  });

  // Name big
  page.drawText(fullName, {
    x: margin + 18,
    y: height / 2 + 25,
    size: 34,
    font: fontBold,
    color: orange,
  });

  // Body text
  const body =
    lang === "de"
      ? "Dieser Nachweis bestätigt das Verständnis zentraler Grundlagen zu Bitcoin, Blockchain-Technologie, Sicherheit und Selbstverwahrung."
      : "This certificate confirms understanding of key fundamentals of Bitcoin, blockchain technology, security, and self-custody.";

  page.drawText(body, {
    x: margin + 18,
    y: height / 2 - 10,
    size: 12,
    font: fontRegular,
    color: softWhite,
    maxWidth: width - margin * 2 - 36,
    lineHeight: 16,
  });

  // Footer meta
  const leftLabel = lang === "de" ? "Abschlussdatum" : "Completion date";
  const rightLabel = lang === "de" ? "Zertifikats-ID" : "Certificate ID";

  const dateText = formatDate(dateISO, lang);

  page.drawText(leftLabel, {
    x: margin + 18,
    y: margin + 86,
    size: 10,
    font: fontBold,
    color: softWhite,
  });

  page.drawText(dateText, {
    x: margin + 18,
    y: margin + 64,
    size: 14,
    font: fontRegular,
    color: white,
  });

  page.drawText(rightLabel, {
    x: width - margin - 260,
    y: margin + 86,
    size: 10,
    font: fontBold,
    color: softWhite,
  });

  page.drawText(certId, {
    x: width - margin - 260,
    y: margin + 64,
    size: 14,
    font: fontRegular,
    color: white,
  });

  // Small brand line
  const brandLine = "Mindset Cashflow Network (MCN)";
  page.drawText(brandLine, {
    x: margin + 18,
    y: margin + 26,
    size: 10,
    font: fontRegular,
    color: softWhite,
  });

  const pdfBytes = await pdfDoc.save();
const buf = Buffer.from(pdfBytes);

return new Response(buf, {
  status: 200,
  headers: {
    "Content-Type": "application/pdf",
    "Content-Disposition": `attachment; filename="certificate-${certId}.pdf"`,
    "Cache-Control": "no-store",
  },
});



  
}
