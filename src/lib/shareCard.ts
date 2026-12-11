import type { Verse } from "@/data/verses";

const WIDTH = 1080;
const HEIGHT = 1440;

const INK = "#1a140f";
const INK_SOFT = "#3d2e22";
const PAPER = "#f3e6c8";
const SAFFRON = "#c4842a";
const POMEGRANATE = "#9d3a32";
const DUST = "#8d7358";

export type ShareCard = {
  blob: Blob;
  url: string;
};

function wrap(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const trial = current ? `${current} ${word}` : word;
    if (ctx.measureText(trial).width <= maxWidth) {
      current = trial;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [""];
}

function fitSize(
  ctx: CanvasRenderingContext2D,
  lines: readonly string[],
  maxWidth: number,
  family: string,
  weight: string,
  style: string,
  start: number,
  min: number,
) {
  let size = start;
  while (size > min) {
    ctx.font = `${style} ${weight} ${size}px ${family}`.replace(/\s+/g, " ").trim();
    const tooWide = lines.some((line) => ctx.measureText(line).width > maxWidth);
    if (!tooWide) return size;
    size -= 2;
  }
  return min;
}

function drawRose(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = POMEGRANATE;
  const petals: Array<[number, number]> = [
    [0, -22],
    [20, -6],
    [12, 18],
    [-12, 18],
    [-20, -6],
  ];
  for (const [px, py] of petals) {
    ctx.beginPath();
    ctx.ellipse(px, py, 16, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = SAFFRON;
  ctx.beginPath();
  ctx.arc(0, 2, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function frame(ctx: CanvasRenderingContext2D) {
  ctx.strokeStyle = POMEGRANATE;
  ctx.lineWidth = 3;
  ctx.strokeRect(48, 48, WIDTH - 96, HEIGHT - 96);
  ctx.strokeStyle = SAFFRON;
  ctx.lineWidth = 2;
  ctx.strokeRect(66, 66, WIDTH - 132, HEIGHT - 132);
  ctx.fillStyle = POMEGRANATE;
  for (const [x, y] of [
    [48, 48],
    [WIDTH - 48, 48],
    [48, HEIGHT - 48],
    [WIDTH - 48, HEIGHT - 48],
  ]) {
    ctx.fillRect(x - 7, y - 7, 14, 14);
  }
}

export async function renderShareCard(verse: Verse): Promise<ShareCard> {
  await document.fonts.ready;
  await document.fonts.load("500 64px Vazirmatn");
  await document.fonts.load("italic 32px Fraunces");
  await document.fonts.load("400 36px Fraunces");
  await document.fonts.load("600 28px Fraunces");

  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available.");

  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  frame(ctx);
  drawRose(ctx, WIDTH / 2, 168);

  const maxWidth = WIDTH - 200;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.direction = "ltr";
  ctx.fillStyle = SAFFRON;
  ctx.font = "600 28px Fraunces";
  if ("letterSpacing" in ctx) {
    ctx.letterSpacing = "0.22em";
  }
  ctx.fillText("RUMI DAILY", WIDTH / 2, 250);
  if ("letterSpacing" in ctx) {
    ctx.letterSpacing = "0px";
  }

  const persianSize = fitSize(ctx, verse.persian, maxWidth, "Vazirmatn", "500", "", 54, 32);
  ctx.font = `500 ${persianSize}px Vazirmatn`;
  ctx.fillStyle = INK;
  ctx.direction = "rtl";
  let y = 350;
  for (const line of verse.persian) {
    ctx.fillText(line, WIDTH / 2, y);
    y += persianSize * 1.7;
  }

  y += 12;
  ctx.direction = "ltr";
  const transliterationSize = 26;
  ctx.font = `italic ${transliterationSize}px Fraunces`;
  ctx.fillStyle = DUST;
  for (const line of verse.transliteration) {
    for (const piece of wrap(ctx, line, maxWidth)) {
      ctx.fillText(piece, WIDTH / 2, y);
      y += transliterationSize * 1.45;
    }
  }

  y += 16;
  ctx.strokeStyle = SAFFRON;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(WIDTH / 2 - 42, y);
  ctx.lineTo(WIDTH / 2 + 42, y);
  ctx.stroke();
  y += 62;

  const englishSize = 34;
  ctx.font = `400 ${englishSize}px Fraunces`;
  ctx.fillStyle = INK_SOFT;
  for (const line of wrap(ctx, verse.english, maxWidth)) {
    ctx.fillText(line, WIDTH / 2, y);
    y += englishSize * 1.45;
  }

  y += 36;
  ctx.fillStyle = DUST;
  ctx.font = "400 24px Fraunces";
  ctx.fillText(verse.source, WIDTH / 2, y);
  y += 40;
  ctx.font = "400 20px Fraunces";
  ctx.fillText("Persian in the public domain", WIDTH / 2, y);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((result) => {
      if (result) resolve(result);
      else reject(new Error("Could not export the share card."));
    }, "image/png");
  });

  return { blob, url: URL.createObjectURL(blob) };
}

export function shareFileName(verse: Verse): string {
  return `rumi-daily-${verse.id}.png`;
}
