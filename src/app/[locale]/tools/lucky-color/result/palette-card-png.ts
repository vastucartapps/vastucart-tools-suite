import type { LuckyColorResult } from '@/lib/numerology/lucky-color';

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
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function formatDateForCard(iso: string, locale: 'en' | 'hi'): string {
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return iso;
  const [y, m, d] = parts;
  return new Date(y, m - 1, d).toLocaleDateString(locale === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function downloadPaletteCardPng(
  result: LuckyColorResult,
  locale: 'en' | 'hi'
): void {
  const isHi = locale === 'hi';
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background parchment gradient
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#fcf6ea');
  bg.addColorStop(1, '#f2e4cb');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Top oxblood header band
  const hdr = ctx.createLinearGradient(0, 0, W, 240);
  hdr.addColorStop(0, '#2b0d10');
  hdr.addColorStop(0.55, '#432326');
  hdr.addColorStop(1, '#20080b');
  ctx.fillStyle = hdr;
  ctx.fillRect(0, 0, W, 250);

  // Outer + inner gold border frames
  ctx.strokeStyle = 'rgba(176, 141, 87, 0.85)';
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, W - 48, H - 48);
  ctx.strokeStyle = 'rgba(223, 190, 131, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(36, 36, W - 72, H - 72);

  // Brand + title inside header
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f0d7a0';
  ctx.font = '700 22px Georgia, serif';
  ctx.fillText('VASTUCART  ·  VEDIC NUMEROLOGY', W / 2, 92);

  ctx.fillStyle = '#fdf6e8';
  ctx.font = '700 54px Georgia, serif';
  ctx.fillText(isHi ? 'मेरा शुभ रंग कार्ड' : 'My Lucky Colour Palette', W / 2, 162);

  ctx.fillStyle = '#ead9b7';
  ctx.font = 'italic 25px Georgia, serif';
  ctx.fillText(
    `${result.fullName}  ·  ${formatDateForCard(result.dateOfBirth, locale)}`,
    W / 2,
    210
  );

  // Numbers + ruling planet strip
  const stripY = 290;
  drawRoundedRect(ctx, 64, stripY, W - 128, 128, 18);
  ctx.fillStyle = '#fdfaf3';
  ctx.fill();
  ctx.strokeStyle = 'rgba(176, 141, 87, 0.6)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const stats: Array<{ label: string; value: string }> = [
    { label: isHi ? 'मूलांक' : 'BIRTH DAY', value: String(result.birthDayNumber) },
    { label: isHi ? 'भाग्यांक' : 'LIFE PATH', value: String(result.lifePathNumber) },
    { label: isHi ? 'नाम अंक' : 'NAME NO.', value: String(result.nameNumber) },
    { label: isHi ? 'शासक ग्रह' : 'RULING PLANET', value: result.rulingPlanet[locale] },
  ];

  const colW = (W - 128) / 4;
  stats.forEach((s, i) => {
    const cx = 64 + colW * i + colW / 2;
    if (i > 0) {
      ctx.strokeStyle = 'rgba(176, 141, 87, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(64 + colW * i, stripY + 24);
      ctx.lineTo(64 + colW * i, stripY + 104);
      ctx.stroke();
    }
    ctx.fillStyle = '#7a5d34';
    ctx.font = '700 15px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(s.label, cx, stripY + 46);
    ctx.fillStyle = '#432326';
    ctx.font = i === 3 ? '700 24px Georgia, serif' : '700 42px Georgia, serif';
    ctx.fillText(s.value, cx, i === 3 ? stripY + 90 : stripY + 96);
  });

  // Primary Lucky Colours section
  ctx.fillStyle = '#432326';
  ctx.font = '700 32px Georgia, serif';
  ctx.fillText(isHi ? 'प्राथमिक शुभ रंग' : 'Primary Lucky Colours', W / 2, 480);

  const pColors = result.primaryLuckyColors.slice(0, 3);
  const gap = 28;
  const cardW = (W - 128 - gap * (pColors.length - 1)) / pColors.length;
  pColors.forEach((c, i) => {
    const x = 64 + i * (cardW + gap);
    const y = 510;
    drawRoundedRect(ctx, x, y, cardW, 240, 20);
    ctx.fillStyle = '#fcf8f0';
    ctx.fill();
    ctx.strokeStyle = 'rgba(176, 141, 87, 0.62)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Swatch rect
    drawRoundedRect(ctx, x + 22, y + 22, cardW - 44, 118, 14);
    ctx.fillStyle = c.hex;
    ctx.fill();
    ctx.strokeStyle = 'rgba(102, 77, 39, 0.4)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#432326';
    ctx.font = '700 26px Georgia, serif';
    ctx.fillText(c.name[locale], x + cardW / 2, y + 178);

    ctx.fillStyle = '#6e5230';
    ctx.font = '700 20px ui-monospace, Menlo, monospace';
    ctx.fillText(c.hex.toUpperCase(), x + cardW / 2, y + 212);
  });

  // 7-Day Week Ahead Strip
  ctx.fillStyle = '#432326';
  ctx.font = '700 30px Georgia, serif';
  ctx.fillText(isHi ? 'साप्ताहिक शुभ रंग चक्र' : 'Your 7-Day Colour Cycle', W / 2, 815);

  const dGap = 14;
  const dW = (W - 128 - dGap * 6) / 7;
  result.weekdayColors.forEach((item, i) => {
    const x = 64 + i * (dW + dGap);
    const y = 845;
    drawRoundedRect(ctx, x, y, dW, 174, 14);
    ctx.fillStyle = item.isAuspicious ? '#f7e6bf' : '#fcf8f0';
    ctx.fill();
    ctx.strokeStyle = item.isAuspicious ? '#c99e56' : 'rgba(176, 141, 87, 0.45)';
    ctx.lineWidth = item.isAuspicious ? 2.5 : 1.5;
    ctx.stroke();

    ctx.fillStyle = '#432326';
    ctx.font = '700 17px Georgia, serif';
    ctx.fillText(item.day[locale].slice(0, 3), x + dW / 2, y + 32);

    ctx.beginPath();
    ctx.arc(x + dW / 2, y + 78, 28, 0, Math.PI * 2);
    ctx.fillStyle = item.color.hex;
    ctx.fill();
    ctx.strokeStyle = 'rgba(102, 77, 39, 0.42)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#3b2421';
    ctx.font = '600 15px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(item.color.name[locale], x + dW / 2, y + 130);

    if (item.isAuspicious) {
      drawRoundedRect(ctx, x + 12, y + 140, dW - 24, 22, 11);
      ctx.fillStyle = '#432326';
      ctx.fill();
      ctx.fillStyle = '#f8e5ba';
      ctx.font = '700 12px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(isHi ? 'शुभ' : 'LUCKY', x + dW / 2, y + 156);
    }
  });

  // Current Year Power Colour card
  const year = new Date().getFullYear();
  drawRoundedRect(ctx, 64, 1058, W - 128, 138, 20);
  const pwrGrad = ctx.createLinearGradient(64, 1058, W - 64, 1196);
  pwrGrad.addColorStop(0, '#4f1d22');
  pwrGrad.addColorStop(1, '#260b0e');
  ctx.fillStyle = pwrGrad;
  ctx.fill();
  ctx.strokeStyle = '#dfbe83';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(146, 1127, 42, 0, Math.PI * 2);
  ctx.fillStyle = result.currentYearColor.hex;
  ctx.fill();
  ctx.strokeStyle = '#dfbe83';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#f0d7a0';
  ctx.font = '700 17px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(
    isHi ? `${year} का पावर रंग` : `${year} PERSONAL YEAR POWER COLOUR`,
    218,
    1102
  );
  ctx.fillStyle = '#fdf6e8';
  ctx.font = '700 38px Georgia, serif';
  ctx.fillText(
    `${result.currentYearColor.name[locale]}  (${result.currentYearColor.hex})`,
    218,
    1152
  );

  // Footer attribution
  ctx.textAlign = 'center';
  ctx.fillStyle = '#6e5a49';
  ctx.font = '600 19px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(
    isHi
      ? 'शैक्षिक और सूचनात्मक उद्देश्यों के लिए  ·  vastucart.in/tools/lucky-color'
      : 'For educational & informational purposes  ·  vastucart.in/tools/lucky-color',
    W / 2,
    1264
  );

  const safeSlug = result.fullName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'reading';
  const link = document.createElement('a');
  link.download = `vastucart-lucky-colours-${safeSlug}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
