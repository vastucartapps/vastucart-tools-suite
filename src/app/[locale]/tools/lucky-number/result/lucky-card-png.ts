import type { LuckyNumberResult } from '@/lib/numerology/lucky-number';

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function downloadLuckyNumbersCardPng(
  result: LuckyNumberResult,
  formattedDob: string,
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

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#fcf6ea');
  bg.addColorStop(1, '#f2e4cb');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const hdr = ctx.createLinearGradient(0, 0, W, 240);
  hdr.addColorStop(0, '#2b0d10');
  hdr.addColorStop(0.55, '#432326');
  hdr.addColorStop(1, '#20080b');
  ctx.fillStyle = hdr;
  ctx.fillRect(0, 0, W, 246);

  ctx.strokeStyle = 'rgba(176, 141, 87, 0.85)';
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, W - 48, H - 48);
  ctx.strokeStyle = 'rgba(223, 190, 131, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(36, 36, W - 72, H - 72);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f0d7a0';
  ctx.font = '700 22px Georgia, serif';
  ctx.fillText('VASTUCART  ·  VEDIC NUMEROLOGY', W / 2, 92);

  ctx.fillStyle = '#fdf6e8';
  ctx.font = '700 54px Georgia, serif';
  ctx.fillText(isHi ? 'मेरे शुभ अंक कार्ड' : 'My Lucky Numbers', W / 2, 162);

  ctx.fillStyle = '#ead9b7';
  ctx.font = 'italic 26px Georgia, serif';
  ctx.fillText(`${formattedDob}  ·  ${result.rulingPlanet[locale]}`, W / 2, 208);

  // Primary Lucky Numbers medallions
  ctx.fillStyle = '#432326';
  ctx.font = '700 32px Georgia, serif';
  ctx.fillText(isHi ? 'प्राथमिक शुभ अंक' : 'Primary Lucky Numbers', W / 2, 314);

  const prim = result.primaryLuckyNumbers;
  const pGap = 40;
  const pR = 72;
  const totalW = prim.length * pR * 2 + (prim.length - 1) * pGap;
  prim.forEach((n, i) => {
    const cx = (W - totalW) / 2 + pR + i * (pR * 2 + pGap);
    const cy = 424;
    ctx.beginPath();
    ctx.arc(cx, cy, pR, 0, Math.PI * 2);
    const g = ctx.createRadialGradient(cx - 18, cy - 22, 10, cx, cy, pR);
    g.addColorStop(0, '#7a2c32');
    g.addColorStop(1, '#260b0e');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = '#dfbe83';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#f8e5ba';
    ctx.font = '700 68px Georgia, serif';
    ctx.fillText(String(n), cx, cy + 23);
  });

  // Core Numbers Row
  roundRect(ctx, 64, 540, W - 128, 130, 18);
  ctx.fillStyle = '#fdfaf3';
  ctx.fill();
  ctx.strokeStyle = 'rgba(176, 141, 87, 0.6)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const stats = [
    { label: isHi ? 'मूलांक' : 'BIRTH DAY', value: String(result.birthDayNumber) },
    { label: isHi ? 'भाग्यांक' : 'LIFE PATH', value: String(result.lifePathNumber) },
    { label: isHi ? 'पर्सनल ईयर' : 'PERSONAL YEAR', value: String(result.personalYearNumber) },
    { label: isHi ? 'पर्सनल मंथ' : 'PERSONAL MONTH', value: String(result.personalMonthNumber) },
  ];
  const colW = (W - 128) / 4;
  stats.forEach((s, i) => {
    const cx = 64 + colW * i + colW / 2;
    if (i > 0) {
      ctx.strokeStyle = 'rgba(176, 141, 87, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(64 + colW * i, 564);
      ctx.lineTo(64 + colW * i, 646);
      ctx.stroke();
    }
    ctx.fillStyle = '#7a5d34';
    ctx.font = '700 15px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(s.label, cx, 586);
    ctx.fillStyle = '#432326';
    ctx.font = '700 44px Georgia, serif';
    ctx.fillText(s.value, cx, 640);
  });

  // Profile Highlights Box
  roundRect(ctx, 64, 708, W - 128, 190, 18);
  ctx.fillStyle = '#f8efd9';
  ctx.fill();
  ctx.strokeStyle = 'rgba(176, 141, 87, 0.56)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const prof = [
    { k: isHi ? 'तत्व' : 'ELEMENT', v: result.luckyElement[locale] },
    { k: isHi ? 'दिशा' : 'DIRECTION', v: result.luckyDirection[locale] },
    { k: isHi ? 'रत्न' : 'GEMSTONE', v: result.luckyGemstone[locale] },
    { k: isHi ? 'धातु' : 'METAL', v: result.luckyMetal[locale] },
  ];
  const pColW = (W - 128) / 2;
  prof.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 110 + col * pColW;
    const y = 768 + row * 80;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#7a5d34';
    ctx.font = '700 14px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(item.k, x, y);
    ctx.fillStyle = '#432326';
    ctx.font = '700 26px Georgia, serif';
    ctx.fillText(item.v, x, y + 32);
  });

  // Secondary, Lucky Days, Lucky Dates
  ctx.textAlign = 'center';
  roundRect(ctx, 64, 934, W - 128, 112, 18);
  ctx.fillStyle = '#fcf8f0';
  ctx.fill();
  ctx.strokeStyle = 'rgba(176, 141, 87, 0.55)';
  ctx.stroke();

  ctx.fillStyle = '#7a5d34';
  ctx.font = '700 16px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(isHi ? 'शुभ दिन और द्वितीयक अंक' : 'LUCKY DAYS & SUPPORTIVE NUMBERS', W / 2, 974);
  ctx.fillStyle = '#432326';
  ctx.font = '700 26px Georgia, serif';
  ctx.fillText(
    `${result.luckyDaysOfWeek.map((d) => d[locale]).join(' · ')}   |   ${result.secondaryLuckyNumbers.join(', ')}`,
    W / 2,
    1016
  );

  // Dark Oxblood Lucky Dates Band
  roundRect(ctx, 64, 1082, W - 128, 118, 20);
  const darkGrad = ctx.createLinearGradient(64, 1082, W - 64, 1200);
  darkGrad.addColorStop(0, '#4f1d22');
  darkGrad.addColorStop(1, '#260b0e');
  ctx.fillStyle = darkGrad;
  ctx.fill();
  ctx.strokeStyle = '#dfbe83';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#f0d7a0';
  ctx.font = '700 16px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(isHi ? 'माह की शुभ तिथियाँ' : 'LUCKY DATES EACH MONTH', W / 2, 1120);
  ctx.fillStyle = '#fdf6e8';
  ctx.font = '700 28px Georgia, serif';
  ctx.fillText(result.luckyDates.slice(0, 11).join('  ·  '), W / 2, 1166);

  ctx.fillStyle = '#6e5a49';
  ctx.font = '600 19px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(
    isHi
      ? 'शैक्षिक और सूचनात्मक उद्देश्यों के लिए  ·  vastucart.in/tools/lucky-number'
      : 'For educational & informational purposes  ·  vastucart.in/tools/lucky-number',
    W / 2,
    1268
  );

  const link = document.createElement('a');
  link.download = 'vastucart-lucky-numbers.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}
