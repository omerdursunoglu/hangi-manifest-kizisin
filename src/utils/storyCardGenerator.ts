import type { QuizResult } from './quizEngine';

const CANVAS_W = 1080;
const CANVAS_H = 1920;

function loadImageForCanvas(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    const isExternal =
      typeof window !== 'undefined' &&
      /^https?:\/\//i.test(src) &&
      !src.startsWith(window.location.origin);
    if (isExternal) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function generateAndDownloadStoryCard(
  result: QuizResult,
  resolvedPhotoSrc: string | null
): Promise<void> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    await document.fonts.ready;
  }

  const { winner, compatibilityPercent, reasons, secondaryMember, secondaryPercent } =
    result;

  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Zemin (#FAF1F3) ve yumuşak seramik pembe köşe ışığı
  ctx.fillStyle = '#FAF1F3';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  const glow = ctx.createRadialGradient(960, 120, 40, 960, 120, 760);
  glow.addColorStop(0, 'rgba(231, 184, 198, 0.45)');
  glow.addColorStop(0.55, 'rgba(244, 220, 227, 0.18)');
  glow.addColorStop(1, 'rgba(250, 241, 243, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Dış dergi çerçevesi
  ctx.strokeStyle = 'rgba(181, 88, 118, 0.24)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 40, 40, CANVAS_W - 80, CANVAS_H - 80, 28);
  ctx.stroke();

  // 2. Üst Dergi Başlığı
  ctx.fillStyle = '#6E505B';
  ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HANGİ MANIFEST KIZISIN?', CANVAS_W / 2, 114);

  // İnce üst ayırıcı çizgi
  ctx.strokeStyle = 'rgba(181, 88, 118, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(110, 144);
  ctx.lineTo(CANVAS_W - 110, 144);
  ctx.stroke();

  // 3. 4:5 Portre Paspartu Çerçevesi
  const frameW = 590;
  const frameH = 738; // 4:5
  const frameX = (CANVAS_W - frameW) / 2;
  const frameY = 184;

  ctx.fillStyle = '#FFF9FA';
  drawRoundedRect(ctx, frameX - 16, frameY - 16, frameW + 32, frameH + 32, 22);
  ctx.fill();
  ctx.strokeStyle = 'rgba(181, 88, 118, 0.24)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const img = resolvedPhotoSrc ? await loadImageForCanvas(resolvedPhotoSrc) : null;

  ctx.save();
  drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 14);
  ctx.clip();

  if (img) {
    // object-cover + object-top hizalaması (yüzü kesmez)
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const targetRatio = frameW / frameH;
    let drawW = frameW;
    let drawH = frameH;
    let offsetX = frameX;
    let offsetY = frameY;

    if (imgRatio > targetRatio) {
      drawH = frameH;
      drawW = frameH * imgRatio;
      offsetX = frameX - (drawW - frameW) / 2;
    } else {
      drawW = frameW;
      drawH = frameW / imgRatio;
      offsetY = frameY; // object-top
    }
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  } else {
    // Editoryal Monogram Çerçevesi (Güvenli Fallback)
    const grad = ctx.createLinearGradient(frameX, frameY, frameX + frameW, frameY + frameH);
    grad.addColorStop(0, '#FFF9FA');
    grad.addColorStop(1, `${winner.colorHex}33`);
    ctx.fillStyle = grad;
    ctx.fillRect(frameX, frameY, frameW, frameH);

    ctx.strokeStyle = `${winner.colorHex}66`;
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, frameX + 20, frameY + 20, frameW - 40, frameH - 40, 10);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(CANVAS_W / 2, frameY + frameH / 2 - 42, 116, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 249, 250, 0.85)';
    ctx.fill();
    ctx.strokeStyle = winner.colorHex;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#26151C';
    ctx.font = 'italic 500 104px "Bodoni Moda", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(winner.initials, CANVAS_W / 2, frameY + frameH / 2 - 36);
    ctx.textBaseline = 'alphabetic';

    ctx.fillStyle = '#6E505B';
    ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(winner.role.toUpperCase(), CANVAS_W / 2, frameY + frameH / 2 + 132);
  }
  ctx.restore();

  // Köşe Uyum Rozeti ve Renk Etiketi
  ctx.fillStyle = 'rgba(255, 249, 250, 0.94)';
  drawRoundedRect(ctx, frameX + 22, frameY + 22, 168, 46, 23);
  ctx.fill();
  ctx.strokeStyle = 'rgba(181, 88, 118, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(frameX + 48, frameY + 45, 8, 0, Math.PI * 2);
  ctx.fillStyle = winner.colorHex;
  ctx.fill();

  ctx.fillStyle = '#26151C';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(winner.colorName.toUpperCase(), frameX + 68, frameY + 52);

  // Uyum yüzdesi etiketi (sağ üst)
  ctx.fillStyle = '#B55876';
  drawRoundedRect(ctx, frameX + frameW - 190, frameY + 22, 168, 46, 23);
  ctx.fill();
  ctx.fillStyle = '#FFF9FA';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`%${compatibilityPercent} UYUM`, frameX + frameW - 106, frameY + 52);

  // 4. Üye Adı ve Unvanı
  ctx.textAlign = 'center';
  ctx.fillStyle = '#26151C';
  ctx.font = '600 72px "Bodoni Moda", Georgia, serif';
  ctx.fillText(winner.name, CANVAS_W / 2, 1020);

  ctx.fillStyle = '#B55876';
  ctx.font = 'italic 500 34px "Bodoni Moda", Georgia, serif';
  ctx.fillText(winner.title, CANVAS_W / 2, 1074);

  // Künye satırı
  ctx.fillStyle = '#6E505B';
  ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `${winner.zodiac}  •  ${winner.education}  •  ${winner.role}`,
    CANVAS_W / 2,
    1124
  );

  // 5. Kısa "Neden?" Özeti (İlk 2 gerekçe, kompakt)
  const boxX = 96;
  const boxY = 1168;
  const boxW = CANVAS_W - 192;
  const boxH = 340;

  ctx.fillStyle = '#FFF9FA';
  drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 20);
  ctx.fill();
  ctx.strokeStyle = 'rgba(181, 88, 118, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#B55876';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`NEDEN ${winner.firstName.toUpperCase()}?`, boxX + 36, boxY + 52);

  let cursorY = boxY + 98;
  ctx.fillStyle = '#26151C';
  ctx.font = '400 24px "Plus Jakarta Sans", sans-serif';

  for (const reason of reasons.slice(0, 2)) {
    const lines = wrapText(ctx, `•  ${reason.snippet}`, boxW - 72);
    for (const line of lines.slice(0, 3)) {
      ctx.fillText(line, boxX + 36, cursorY);
      cursorY += 34;
    }
    cursorY += 16;
  }

  // 6. Alıntı Kartı
  ctx.textAlign = 'center';
  ctx.fillStyle = '#26151C';
  ctx.font = 'italic 400 30px "Bodoni Moda", Georgia, serif';
  const quoteLines = wrapText(ctx, `“${winner.quote}”`, CANVAS_W - 180);
  let quoteY = 1586;
  for (const qLine of quoteLines.slice(0, 3)) {
    ctx.fillText(qLine, CANVAS_W / 2, quoteY);
    quoteY += 42;
  }

  ctx.fillStyle = '#6E505B';
  ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`— ${winner.name}, ${winner.quoteSource}`, CANVAS_W / 2, quoteY + 14);

  // 7. Alt İkinci Yansıma Satırı
  ctx.fillStyle = '#6E505B';
  ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `İkinci yansımanda %${secondaryPercent} ${secondaryMember.name} enerjisi var`,
    CANVAS_W / 2,
    1828
  );

  // İndirme
  const filename = `hangi-manifest-kizisin-${winner.id}.png`;
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/png')
  );

  if (!blob) return;

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
