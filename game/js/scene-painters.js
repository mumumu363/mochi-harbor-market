// Scene painters for the harbor: four bright backdrops and every object
// that can carry a difference. All art is drawn with canvas paths -- no
// image assets -- in one bold, flat style with a deep-sea ink outline, so
// both twin panels read as the same picture at a glance and every
// difference is a designed change of colour, pattern, count, facing,
// place or presence, never a rendering accident.

export const INK = '#073b4c';

export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function disc(ctx, x, y, r, fill, stroke) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 3;
    ctx.stroke();
  }
}

export function ellipse(ctx, x, y, rx, ry, fill, stroke) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 3;
    ctx.stroke();
  }
}

function outline(ctx, width) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = width || 3.5;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();
}

function poly(ctx, points, fill, strokeWidth) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (strokeWidth !== 0) outline(ctx, strokeWidth);
}

function line(ctx, x1, y1, x2, y2, color, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width || 4;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function cloud(ctx, x, y, s) {
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  for (const [dx, dy, r] of [[-34, 6, 22], [0, -8, 30], [36, 6, 24], [0, 10, 28]]) {
    ctx.beginPath();
    ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2);
    ctx.fill();
  }
}

function waves(ctx, y, color, count, gap, offset) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const x = offset + i * gap;
    ctx.beginPath();
    ctx.arc(x, y, 16, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
}

function awning(ctx, x, y, w, colorA, colorB) {
  const stripes = 6;
  for (let i = 0; i < stripes; i++) {
    const sx = x + (w / stripes) * i;
    poly(ctx, [
      [sx, y], [sx + w / stripes, y],
      [sx + w / stripes - 4, y + 34], [sx + 4, y + 34],
    ], i % 2 ? colorA : colorB, 2.5);
  }
  for (let i = 0; i < stripes; i++) {
    disc(ctx, x + (w / stripes) * (i + 0.5), y + 36, 9, i % 2 ? colorA : colorB, INK);
  }
}

function skyAndSea(ctx, seaY, seaColor) {
  const grad = ctx.createLinearGradient(0, 0, 0, 300);
  grad.addColorStop(0, '#7fd8f7');
  grad.addColorStop(0.65, '#c9f2ff');
  grad.addColorStop(1, '#e8fbff');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 600, 540);
  disc(ctx, 548, 56, 34, '#ffd23f', '#f4a259');
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    line(ctx, 548 + Math.cos(a) * 42, 56 + Math.sin(a) * 42,
      548 + Math.cos(a) * 54, 56 + Math.sin(a) * 54, '#ffb703', 5);
  }
  cloud(ctx, 96, 62, 0.9);
  cloud(ctx, 330, 44, 0.7);
  // distant headland and tiny static sails on the horizon
  poly(ctx, [[0, seaY], [90, seaY - 42], [190, seaY]], '#57b8a2', 0);
  poly(ctx, [[430, seaY], [520, seaY - 34], [600, seaY]], '#57b8a2', 0);
  ctx.fillStyle = seaColor;
  ctx.fillRect(0, seaY, 600, 540 - seaY);
  waves(ctx, seaY + 26, 'rgba(255,255,255,0.75)', 7, 88, 40);
  waves(ctx, seaY + 58, 'rgba(255,255,255,0.45)', 6, 96, 84);
}

function cobbles(ctx, y) {
  ctx.fillStyle = '#f7e3b0';
  ctx.fillRect(0, y, 600, 540 - y);
  ctx.fillStyle = '#eecf8f';
  ctx.fillRect(0, y, 600, 8);
  ctx.strokeStyle = 'rgba(176,137,104,0.45)';
  ctx.lineWidth = 3;
  for (let row = 0; row < 4; row++) {
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.ellipse(42 + i * 76 + (row % 2) * 34, y + 34 + row * 44, 30, 13, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

export function paintBackdrop(ctx, theme) {
  if (theme === 'market') {
    skyAndSea(ctx, 196, '#19b8c9');
    // market stalls: striped awnings over wooden counters
    awning(ctx, 18, 252, 176, '#ff5d5d', '#ffffff');
    awning(ctx, 212, 252, 176, '#ffd23f', '#ffffff');
    awning(ctx, 406, 252, 176, '#2ec4b6', '#ffffff');
    for (const x of [26, 220, 414]) {
      ctx.fillStyle = '#b08968';
      rr(ctx, x, 372, 160, 54, 8); ctx.fill(); outline(ctx, 3);
      line(ctx, x + 8, 398, x + 152, 398, '#8a5a33', 4);
    }
    cobbles(ctx, 426);
  } else if (theme === 'ferry') {
    skyAndSea(ctx, 252, '#12a5c4');
    // terminal building behind the pier
    ctx.fillStyle = '#fff3d6';
    rr(ctx, 356, 92, 220, 128, 10); ctx.fill(); outline(ctx, 3.5);
    poly(ctx, [[344, 96], [466, 48], [588, 96]], '#ff5d5d');
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = '#8be9fd';
      rr(ctx, 380 + i * 50, 126, 34, 44, 6); ctx.fill(); outline(ctx, 3);
    }
    ctx.fillStyle = '#118ab2';
    rr(ctx, 402, 182, 128, 30, 8); ctx.fill();
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FERRY', 466, 198);
    // pier planks
    ctx.fillStyle = '#c98f5f';
    ctx.fillRect(0, 404, 600, 136);
    ctx.strokeStyle = 'rgba(122,72,40,0.55)';
    ctx.lineWidth = 4;
    for (let i = 0; i < 9; i++) line(ctx, i * 72, 404, i * 72 - 26, 540, 'rgba(122,72,40,0.55)', 4);
    line(ctx, 0, 440, 600, 440, 'rgba(122,72,40,0.55)', 4);
    line(ctx, 0, 492, 600, 492, 'rgba(122,72,40,0.55)', 4);
    for (const x of [40, 300, 560]) {
      ctx.fillStyle = '#8a5a33';
      rr(ctx, x, 372, 18, 64, 6); ctx.fill(); outline(ctx, 3);
    }
  } else if (theme === 'promenade') {
    skyAndSea(ctx, 224, '#16b8b0');
    // beach huts along the boardwalk
    const hutColors = ['#ff8fab', '#ffd23f', '#2ec4b6', '#ff9f1c'];
    hutColors.forEach((color, i) => {
      const x = 24 + i * 146;
      ctx.fillStyle = '#ffffff';
      rr(ctx, x, 262, 116, 104, 8); ctx.fill(); outline(ctx, 3);
      poly(ctx, [[x - 8, 266], [x + 58, 220], [x + 124, 266]], color);
      ctx.fillStyle = color;
      rr(ctx, x + 38, 296, 40, 70, 6); ctx.fill(); outline(ctx, 3);
    });
    ctx.fillStyle = '#ffe3a3';
    ctx.fillRect(0, 386, 600, 154);
    ctx.fillStyle = '#f7cf7d';
    ctx.fillRect(0, 386, 600, 10);
    for (let i = 0; i < 26; i++) {
      disc(ctx, 24 + ((i * 67) % 560), 420 + ((i * 37) % 104), 3.5, 'rgba(176,137,104,0.5)');
    }
  } else {
    // lighthouse noon: cliff, path and rocks
    skyAndSea(ctx, 286, '#0ea5c6');
    poly(ctx, [[372, 540], [430, 330], [600, 300], [600, 540]], '#8ecb7a');
    poly(ctx, [[372, 540], [430, 330], [486, 540]], '#74b862', 0);
    ctx.fillStyle = '#f7e3b0';
    ctx.fillRect(0, 424, 420, 116);
    ctx.fillStyle = '#eecf8f';
    ctx.fillRect(0, 424, 420, 8);
    for (const [x, y, r] of [[392, 500, 30], [452, 522, 24], [540, 506, 34]]) {
      ellipse(ctx, x, y, r, r * 0.55, '#9aa5a1', INK);
    }
    for (let i = 0; i < 9; i++) {
      const x = 446 + (i % 3) * 58;
      const y = 392 + Math.floor(i / 3) * 46;
      line(ctx, x, y, x, y - 16, '#2d6a4f', 4);
      disc(ctx, x, y - 22, 8, ['#ff8fab', '#ffd23f', '#ffffff'][i % 3], INK);
    }
  }
}

// ---- object painters -------------------------------------------------
// Every painter draws around (0,0); paintObject places, scales and flips.

function paintMochi(ctx, o) {
  ellipse(ctx, 0, 44, 40, 10, 'rgba(7,59,76,0.18)');
  // feet
  ellipse(ctx, -24, 40, 16, 9, '#ff8fab', INK);
  ellipse(ctx, 24, 40, 16, 9, '#ff8fab', INK);
  // round rice-cake body
  ellipse(ctx, 0, 2, 44, 42, '#ffffff', INK);
  // sailor collar and neckerchief in the hat colour
  poly(ctx, [[-34, 18], [34, 18], [18, 42], [-18, 42]], o.color);
  poly(ctx, [[-9, 30], [9, 30], [0, 50]], '#ffd23f');
  // arms, one waving at the harbor
  line(ctx, -40, 8, -58, -14, INK, 9);
  disc(ctx, -59, -16, 9, '#ffffff', INK);
  line(ctx, 40, 10, 56, 24, INK, 9);
  disc(ctx, 57, 25, 9, '#ffffff', INK);
  // sailor hat
  ellipse(ctx, 0, -38, 34, 13, o.color, INK);
  rr(ctx, -26, -58, 52, 24, 11);
  ctx.fillStyle = '#ffffff'; ctx.fill(); outline(ctx, 3.5);
  line(ctx, -26, -44, 26, -44, o.color, 7);
  disc(ctx, 0, -50, 6, o.color, INK);
  // face
  disc(ctx, -15, -12, 4.5, INK);
  disc(ctx, 15, -12, 4.5, INK);
  ctx.beginPath();
  ctx.arc(0, -6, 9, Math.PI * 0.15, Math.PI * 0.85);
  ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.stroke();
  ellipse(ctx, -27, -2, 8, 5, 'rgba(255,143,171,0.75)');
  ellipse(ctx, 27, -2, 8, 5, 'rgba(255,143,171,0.75)');
}

function paintCat(ctx, o) {
  ellipse(ctx, 0, 36, 36, 9, 'rgba(7,59,76,0.18)');
  // tail curling round
  ctx.beginPath();
  ctx.arc(30, 18, 20, Math.PI * 0.9, Math.PI * 1.9);
  ctx.strokeStyle = o.color; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath();
  ctx.arc(30, 18, 20, Math.PI * 0.9, Math.PI * 1.9);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ellipse(ctx, 0, 14, 32, 28, o.color, INK);
  disc(ctx, 0, -22, 25, o.color, INK);
  poly(ctx, [[-22, -36], [-16, -58], [-4, -42]], o.color);
  poly(ctx, [[22, -36], [16, -58], [4, -42]], o.color);
  poly(ctx, [[-18, -40], [-15, -51], [-8, -42]], '#ff8fab', 0);
  poly(ctx, [[18, -40], [15, -51], [8, -42]], '#ff8fab', 0);
  if (o.pattern === 'stripes') {
    for (const x of [-14, 0, 14]) line(ctx, x, -44, x, -34, INK, 4);
    for (const y of [4, 18]) line(ctx, -26, y, -14, y + 4, INK, 4);
  } else if (o.pattern === 'dots') {
    for (const [x, y] of [[-16, 2], [14, 12], [-4, 26]]) disc(ctx, x, y, 6, '#ff8fab', INK);
  }
  disc(ctx, -9, -24, 3.5, INK);
  disc(ctx, 9, -24, 3.5, INK);
  poly(ctx, [[-4, -16], [4, -16], [0, -11]], '#ff5d5d', 0);
  line(ctx, -26, -14, -12, -13, INK, 2.5);
  line(ctx, 26, -14, 12, -13, INK, 2.5);
  ellipse(ctx, -16, 38, 12, 7, o.color, INK);
  ellipse(ctx, 16, 38, 12, 7, o.color, INK);
  // tiny sailor scarf
  poly(ctx, [[-14, -2], [14, -2], [0, 14]], '#ff5d5d');
}

function paintGull(ctx, o) {
  ellipse(ctx, 0, 6, 38, 22, '#ffffff', INK);
  // wing
  ctx.beginPath();
  ctx.ellipse(-4, 4, 26, 14, -0.25, 0, Math.PI * 2);
  ctx.fillStyle = '#dbeafe'; ctx.fill(); outline(ctx, 3);
  line(ctx, -24, 10, 16, -4, '#93c5fd', 4);
  // tail
  poly(ctx, [[-34, 0], [-56, -12], [-52, 8], [-34, 12]], '#e2e8f0');
  // head and beak
  disc(ctx, 34, -14, 17, '#ffffff', INK);
  poly(ctx, [[48, -18], [72, -11], [48, -6]], '#ff9f1c');
  disc(ctx, 38, -18, 3.5, INK);
  ellipse(ctx, 30, -8, 6, 4, 'rgba(255,143,171,0.7)');
  // sailor cap
  ctx.beginPath();
  ctx.arc(34, -24, 15, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fillStyle = '#118ab2'; ctx.fill(); outline(ctx, 3);
  // legs
  line(ctx, -6, 26, -6, 40, '#ff9f1c', 4);
  line(ctx, 10, 26, 10, 40, '#ff9f1c', 4);
  line(ctx, -12, 40, 0, 40, '#ff9f1c', 4);
  line(ctx, 4, 40, 16, 40, '#ff9f1c', 4);
}

function paintSailboat(ctx, o) {
  line(ctx, 0, -64, 0, 30, '#8a5a33', 6);
  // main sail in the boat colour, jib in white
  poly(ctx, [[4, -62], [4, 22], [52, 22]], o.color);
  poly(ctx, [[-4, -52], [-4, 22], [-42, 22]], '#ffffff');
  line(ctx, 8, -34, 34, -2, 'rgba(255,255,255,0.8)', 5);
  // pennant
  poly(ctx, [[0, -64], [26, -56], [0, -48]], '#ffd23f');
  // hull
  poly(ctx, [[-54, 28], [54, 28], [38, 54], [-38, 54]], '#8a5a33');
  poly(ctx, [[-54, 28], [54, 28], [48, 40], [-48, 40]], o.color, 0);
  for (const x of [-26, 0, 26]) disc(ctx, x, 46, 5, '#ffffff', INK);
  waves(ctx, 66, 'rgba(255,255,255,0.9)', 3, 40, -40);
}

function paintBunting(ctx, o) {
  const width = 230;
  ctx.beginPath();
  ctx.moveTo(-width / 2, -16);
  ctx.quadraticCurveTo(0, 22, width / 2, -16);
  ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.stroke();
  const colors = ['#ff5d5d', '#ffd23f', '#2ec4b6', '#ff8fab', '#118ab2', '#ff9f1c'];
  for (let i = 0; i < o.count; i++) {
    const t = o.count === 1 ? 0.5 : i / (o.count - 1);
    const x = -width / 2 + 18 + t * (width - 36);
    const y = -16 + Math.sin(t * Math.PI) * 19;
    poly(ctx, [[x - 14, y], [x + 14, y], [x, y + 34]],
      i === 0 ? o.color : colors[i % colors.length]);
  }
}

function paintFishSign(ctx, o) {
  line(ctx, 0, 14, 0, 58, '#8a5a33', 9);
  rr(ctx, -52, -42, 104, 58, 12);
  ctx.fillStyle = '#fff3d6'; ctx.fill(); outline(ctx, 4);
  // fish silhouette
  ellipse(ctx, -6, -13, 30, 16, o.color, INK);
  poly(ctx, [[20, -13], [42, -28], [42, 2]], o.color);
  disc(ctx, -22, -17, 4, '#ffffff', INK);
  ctx.beginPath();
  ctx.arc(-2, -13, 12, -1.1, 1.1);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.stroke();
  for (const x of [-30, 0, 30]) disc(ctx, x, -36, 4, '#ffd23f', INK);
}

function paintBuoy(ctx, o) {
  poly(ctx, [[-26, 42], [26, 42], [16, -18], [-16, -18]], o.color);
  if (o.pattern === 'stripes') {
    poly(ctx, [[-21, 12], [21, 12], [24, 30], [-24, 30]], '#ffffff', 0);
    poly(ctx, [[-18, -8], [18, -8], [20, 2], [-20, 2]], '#ffffff', 0);
  } else if (o.pattern === 'dots') {
    for (const [x, y] of [[-10, 0], [11, 14], [-12, 28], [8, -10]]) {
      disc(ctx, x, y, 6, '#ffffff', INK);
    }
  }
  line(ctx, 0, -18, 0, -38, INK, 6);
  disc(ctx, 0, -46, 11, '#ffd23f', INK);
  disc(ctx, 0, -46, 4.5, '#fff3d6');
  waves(ctx, 56, 'rgba(255,255,255,0.9)', 3, 34, -34);
}

function paintLifebuoy(ctx, o) {
  disc(ctx, 0, 0, 40, '#ffffff', INK);
  if (o.pattern === 'dots') {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      disc(ctx, Math.cos(a) * 29, Math.sin(a) * 29, 7.5, o.color, INK);
    }
  } else {
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      ctx.save();
      ctx.translate(Math.cos(a) * 29, Math.sin(a) * 29);
      ctx.rotate(a + Math.PI / 2);
      rr(ctx, -13, -11, 26, 22, 6);
      ctx.fillStyle = o.color; ctx.fill(); outline(ctx, 3);
      ctx.restore();
    }
  }
  disc(ctx, 0, 0, 18, '#bdeffc', INK);
  ctx.beginPath();
  ctx.arc(0, 0, 40, 0, Math.PI * 2);
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
}

function paintCrate(ctx, o) {
  // fruit piled on top, count is the difference that matters
  const spots = [[-34, -26], [-12, -32], [12, -32], [34, -26], [0, -44], [-24, -44]];
  for (let i = 0; i < Math.min(o.count, spots.length); i++) {
    const [x, y] = spots[i];
    disc(ctx, x, y, 14, o.color, INK);
    line(ctx, x, y - 13, x + 5, y - 20, '#2d6a4f', 4);
    ellipse(ctx, x + 9, y - 19, 7, 4, '#57a773', INK);
    disc(ctx, x - 5, y - 5, 4, 'rgba(255,255,255,0.75)');
  }
  // wooden crate
  poly(ctx, [[-52, -16], [52, -16], [44, 42], [-44, 42]], '#c98f5f');
  for (const y of [2, 20]) line(ctx, -49 + (y > 10 ? 3 : 0), y, 49 - (y > 10 ? 3 : 0), y, '#8a5a33', 5);
  for (const x of [-30, 0, 30]) line(ctx, x, -14, x * 0.88, 40, 'rgba(138,90,51,0.7)', 4);
  rr(ctx, -54, -22, 108, 12, 5);
  ctx.fillStyle = '#a9744f'; ctx.fill(); outline(ctx, 3);
}

function paintParasol(ctx, o) {
  line(ctx, 0, -6, 8, 58, '#8a5a33', 7);
  ctx.beginPath();
  ctx.arc(0, 2, 58, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fillStyle = o.color; ctx.fill(); outline(ctx, 4);
  if (o.pattern === 'stripes') {
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 2, 58, Math.PI, Math.PI * 2);
    ctx.closePath(); ctx.clip();
    for (const x of [-38, 0, 38]) {
      poly(ctx, [[x - 13, 4], [x + 13, 4], [x * 0.4, -56]], '#ffffff', 0);
    }
    ctx.restore();
  } else if (o.pattern === 'dots') {
    for (const [x, y] of [[-36, -22], [-12, -38], [16, -34], [38, -18], [0, -14]]) {
      disc(ctx, x, y, 8, '#ffffff', INK);
    }
  }
  for (let i = 0; i < 5; i++) {
    disc(ctx, -46 + i * 23, 4, 8, i % 2 ? '#ffffff' : o.color, INK);
  }
  line(ctx, 0, -56, 0, -68, INK, 5);
  disc(ctx, 0, -72, 7, '#ffd23f', INK);
}

function paintSignpost(ctx, o) {
  line(ctx, 0, -52, 0, 58, '#8a5a33', 11);
  disc(ctx, 0, -58, 9, '#ffd23f', INK);
  poly(ctx, [[-6, -46], [48, -46], [60, -34], [48, -22], [-6, -22]], o.color);
  poly(ctx, [[6, -14], [-48, -14], [-60, -2], [-48, 10], [6, 10]], '#ff9f1c');
  poly(ctx, [[-6, 18], [42, 18], [54, 29], [42, 40], [-6, 40]], '#2ec4b6');
  for (const [x, y] of [[22, -34], [-22, -2], [18, 29]]) disc(ctx, x, y, 5, '#ffffff');
  ellipse(ctx, 0, 60, 26, 7, 'rgba(7,59,76,0.2)');
}

function paintIcecream(ctx, o) {
  poly(ctx, [[-24, 2], [24, 2], [0, 60]], '#e0a458');
  line(ctx, -17, 14, 8, 44, 'rgba(138,90,51,0.65)', 3.5);
  line(ctx, 17, 14, -8, 44, 'rgba(138,90,51,0.65)', 3.5);
  line(ctx, -21, 8, 21, 8, 'rgba(138,90,51,0.65)', 3.5);
  disc(ctx, 0, -16, 30, o.color, INK);
  disc(ctx, -22, 0, 13, o.color, INK);
  disc(ctx, 22, 0, 13, o.color, INK);
  disc(ctx, 0, 6, 14, o.color, INK);
  for (const [x, y] of [[-14, -24], [10, -30], [16, -8], [-4, -6]]) {
    line(ctx, x - 5, y, x + 5, y - 4, '#ffffff', 4);
  }
  line(ctx, 4, -44, 14, -56, '#2d6a4f', 4);
  disc(ctx, 2, -48, 10, '#e63946', INK);
  disc(ctx, -2, -52, 3.5, '#ffffff');
}

function paintBarrel(ctx, o) {
  ctx.beginPath();
  ctx.moveTo(-30, -40);
  ctx.quadraticCurveTo(-42, 0, -30, 42);
  ctx.lineTo(30, 42);
  ctx.quadraticCurveTo(42, 0, 30, -40);
  ctx.closePath();
  ctx.fillStyle = o.color; ctx.fill(); outline(ctx, 4);
  ellipse(ctx, 0, -40, 30, 9, '#e8c39e', INK);
  if (o.pattern === 'dots') {
    for (const [x, y] of [[-16, -14], [14, -20], [0, 8], [-18, 24], [18, 26]]) {
      disc(ctx, x, y, 7, '#ffffff', INK);
    }
  } else {
    for (const y of [-22, 0, 24]) {
      ctx.beginPath();
      ctx.ellipse(0, y, 37 - Math.abs(y) * 0.12, 9, 0, 0.12 * Math.PI, 0.88 * Math.PI);
      ctx.strokeStyle = '#5b3a29'; ctx.lineWidth = 7; ctx.stroke();
    }
  }
  for (const x of [-15, 15]) line(ctx, x, -36, x * 1.15, 38, 'rgba(7,59,76,0.35)', 3.5);
}

function paintAnchor(ctx, o) {
  ctx.strokeStyle = o.color;
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, -42, 13, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -42, 13, 0, Math.PI * 2);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  line(ctx, 0, -30, 0, 42, o.color, 12);
  line(ctx, -30, -16, 30, -16, o.color, 10);
  disc(ctx, -32, -16, 8, o.color, INK);
  disc(ctx, 32, -16, 8, o.color, INK);
  ctx.beginPath();
  ctx.arc(0, 8, 38, Math.PI * 0.12, Math.PI * 0.88);
  ctx.strokeStyle = o.color; ctx.lineWidth = 12; ctx.stroke();
  poly(ctx, [[-40, 18], [-56, 2], [-24, 2]], o.color);
  poly(ctx, [[40, 18], [56, 2], [24, 2]], o.color);
  line(ctx, 0, -30, 0, 42, 'rgba(255,255,255,0.45)', 4);
}

function paintBalloon(ctx, o) {
  ctx.beginPath();
  ctx.moveTo(0, 30);
  ctx.quadraticCurveTo(-16, 48, 2, 62);
  ctx.quadraticCurveTo(16, 74, 0, 88);
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  ellipse(ctx, 0, -12, 32, 40, o.color, INK);
  poly(ctx, [[-7, 26], [7, 26], [0, 38]], o.color);
  ellipse(ctx, -12, -28, 9, 16, 'rgba(255,255,255,0.65)');
  // little white anchor stamp on the balloon
  line(ctx, 8, -22, 8, 2, '#ffffff', 4);
  line(ctx, -2, -14, 18, -14, '#ffffff', 4);
  ctx.beginPath();
  ctx.arc(8, -6, 11, Math.PI * 0.15, Math.PI * 0.85);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.stroke();
}

function paintStarfish(ctx, o) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    const r = i % 2 ? 17 : 38;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = o.color; ctx.fill(); outline(ctx, 4);
  disc(ctx, 0, 0, 6, '#ffffff', INK);
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i / 5) * Math.PI * 2;
    disc(ctx, Math.cos(a) * 22, Math.sin(a) * 22, 4, '#ffffff');
  }
  disc(ctx, -9, -12, 3.5, INK);
  disc(ctx, 9, -12, 3.5, INK);
  ctx.beginPath();
  ctx.arc(0, -6, 7, Math.PI * 0.15, Math.PI * 0.85);
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
}

function paintShell(ctx, o) {
  ctx.beginPath();
  ctx.moveTo(0, 30);
  ctx.arc(0, 30, 42, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fillStyle = o.color; ctx.fill(); outline(ctx, 4);
  for (let i = 0; i < 5; i++) {
    const a = Math.PI + (i / 4) * Math.PI;
    line(ctx, 0, 30, Math.cos(a) * 40, 30 + Math.sin(a) * 40, 'rgba(255,255,255,0.85)', 4);
  }
  ctx.beginPath();
  ctx.arc(0, 30, 26, Math.PI, Math.PI * 2);
  ctx.strokeStyle = 'rgba(7,59,76,0.4)'; ctx.lineWidth = 3.5; ctx.stroke();
  rr(ctx, -18, 26, 36, 14, 6);
  ctx.fillStyle = '#fff3d6'; ctx.fill(); outline(ctx, 3);
  disc(ctx, 0, 8, 8, '#ffffff', INK);
}

function paintBucket(ctx, o) {
  ctx.beginPath();
  ctx.arc(0, -18, 30, Math.PI, Math.PI * 2);
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
  poly(ctx, [[-34, -18], [34, -18], [26, 42], [-26, 42]], o.color);
  rr(ctx, -38, -26, 76, 14, 6);
  ctx.fillStyle = '#ffffff'; ctx.fill(); outline(ctx, 3.5);
  // sand heaped inside, with a tiny flag
  ellipse(ctx, 0, -24, 28, 10, '#ffe3a3', INK);
  line(ctx, 8, -28, 8, -56, INK, 4);
  poly(ctx, [[8, -56], [32, -49], [8, -42]], '#ff5d5d');
  disc(ctx, 0, 12, 11, '#ffffff', INK);
  line(ctx, -6, 12, 6, 12, o.color, 4);
}

function paintFerry(ctx, o) {
  // hull in the ferry colour
  poly(ctx, [[-98, 18], [98, 18], [74, 70], [-74, 70]], o.color);
  poly(ctx, [[-98, 18], [98, 18], [92, 34], [-92, 34]], '#ffffff', 0);
  for (let i = 0; i < 6; i++) disc(ctx, -62 + i * 25, 54, 6.5, '#ffffff', INK);
  // cabin decks
  rr(ctx, -74, -18, 148, 46, 10);
  ctx.fillStyle = '#ffffff'; ctx.fill(); outline(ctx, 4);
  rr(ctx, -52, -52, 104, 38, 10);
  ctx.fillStyle = '#fff3d6'; ctx.fill(); outline(ctx, 4);
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = '#8be9fd';
    rr(ctx, -62 + i * 28, -6, 19, 20, 5); ctx.fill(); outline(ctx, 2.5);
  }
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = '#8be9fd';
    rr(ctx, -40 + i * 26, -42, 17, 18, 5); ctx.fill(); outline(ctx, 2.5);
  }
  // funnel and mast
  rr(ctx, 34, -86, 26, 40, 7);
  ctx.fillStyle = '#073b4c'; ctx.fill(); outline(ctx, 3.5);
  rr(ctx, 34, -86, 26, 13, 6);
  ctx.fillStyle = o.color; ctx.fill();
  line(ctx, -66, -52, -66, -92, '#8a5a33', 6);
  poly(ctx, [[-66, -92], [-36, -84], [-66, -76]], '#ffd23f');
  // life ring on the cabin side
  disc(ctx, 62, 2, 13, '#ffffff', INK);
  disc(ctx, 62, 2, 6, '#8be9fd', INK);
  waves(ctx, 76, 'rgba(255,255,255,0.95)', 5, 42, -84);
}

function paintSmoke(ctx, o) {
  const puffs = [[-30, 16, 20], [2, 0, 27], [36, -20, 21]];
  for (let i = 0; i < Math.min(o.count, puffs.length); i++) {
    const [x, y, r] = puffs[i];
    disc(ctx, x, y, r, '#dbe7ee', INK);
    disc(ctx, x - r * 0.35, y - r * 0.35, r * 0.32, '#ffffff');
  }
}

function paintClock(ctx, o) {
  line(ctx, 0, -44, 0, -62, INK, 6);
  disc(ctx, 0, 0, 44, o.color, INK);
  disc(ctx, 0, 0, 35, '#ffffff', INK);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, Math.cos(a) * 28, Math.sin(a) * 28, i % 3 === 0 ? 4 : 2.4, INK);
  }
  line(ctx, 0, 0, 0, -24, INK, 6);
  line(ctx, 0, 0, 17, 9, INK, 6);
  disc(ctx, 0, 0, 6, '#ff5d5d', INK);
}

function paintLighthouse(ctx, o) {
  // tapered tower, white with the keeper colour as stripes or dots
  poly(ctx, [[-34, 92], [34, 92], [22, -52], [-22, -52]], '#ffffff');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-34, 92); ctx.lineTo(34, 92); ctx.lineTo(22, -52); ctx.lineTo(-22, -52);
  ctx.closePath(); ctx.clip();
  if (o.pattern === 'dots') {
    for (const [x, y] of [[-14, 62], [15, 40], [-12, 12], [13, -14], [0, -38], [18, 74]]) {
      disc(ctx, x, y, 11, o.color, INK);
    }
  } else {
    for (const y of [58, 8, -42]) {
      ctx.fillStyle = o.color;
      ctx.fillRect(-40, y, 80, 26);
    }
  }
  ctx.restore();
  poly(ctx, [[-34, 92], [34, 92], [22, -52], [-22, -52]], 'rgba(0,0,0,0)');
  // gallery, lamp room and roof
  rr(ctx, -30, -66, 60, 16, 6);
  ctx.fillStyle = INK; ctx.fill();
  rr(ctx, -19, -96, 38, 32, 6);
  ctx.fillStyle = '#ffd23f'; ctx.fill(); outline(ctx, 3.5);
  line(ctx, 0, -96, 0, -64, INK, 4);
  poly(ctx, [[-28, -96], [28, -96], [0, -126]], o.color);
  disc(ctx, 0, -128, 7, '#ffd23f', INK);
  // light beams
  poly(ctx, [[-20, -88], [-92, -108], [-92, -62]], 'rgba(255,210,63,0.4)', 0);
  poly(ctx, [[20, -88], [92, -108], [92, -62]], 'rgba(255,210,63,0.4)', 0);
  // door and window
  rr(ctx, -11, 52, 22, 40, 10);
  ctx.fillStyle = INK; ctx.fill();
  disc(ctx, 5, 72, 3.5, '#ffd23f');
  disc(ctx, 0, -24, 9, '#8be9fd', INK);
}

function paintCrab(ctx, o) {
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      line(ctx, side * 26, 8 + i * 7, side * (48 + i * 4), 22 + i * 8, o.color, 7);
    }
    // claw
    line(ctx, side * 24, -6, side * 44, -24, o.color, 9);
    disc(ctx, side * 50, -30, 16, o.color, INK);
    poly(ctx, [[side * 50, -46], [side * 68, -38], [side * 52, -28]], '#ffffff', 0);
  }
  ellipse(ctx, 0, 4, 36, 26, o.color, INK);
  line(ctx, -12, -18, -14, -34, INK, 4);
  line(ctx, 12, -18, 14, -34, INK, 4);
  disc(ctx, -14, -38, 8, '#ffffff', INK);
  disc(ctx, 14, -38, 8, '#ffffff', INK);
  disc(ctx, -14, -38, 3.5, INK);
  disc(ctx, 14, -38, 3.5, INK);
  ctx.beginPath();
  ctx.arc(0, 2, 11, Math.PI * 0.15, Math.PI * 0.85);
  ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.stroke();
  ellipse(ctx, -20, 6, 7, 4.5, 'rgba(255,255,255,0.55)');
  ellipse(ctx, 20, 6, 7, 4.5, 'rgba(255,255,255,0.55)');
}

const PAINTERS = {
  mochi: paintMochi,
  cat: paintCat,
  gull: paintGull,
  sailboat: paintSailboat,
  bunting: paintBunting,
  fishsign: paintFishSign,
  buoy: paintBuoy,
  lifebuoy: paintLifebuoy,
  crate: paintCrate,
  parasol: paintParasol,
  signpost: paintSignpost,
  icecream: paintIcecream,
  barrel: paintBarrel,
  anchor: paintAnchor,
  balloon: paintBalloon,
  starfish: paintStarfish,
  shell: paintShell,
  bucket: paintBucket,
  ferry: paintFerry,
  smoke: paintSmoke,
  clock: paintClock,
  lighthouse: paintLighthouse,
  crab: paintCrab,
};

// Draw one object of a panel view. A gentle bob for things that float
// keeps the harbor alive; the bob is a function of position and time
// only, so both panels bob identically and never fake a difference.
export function paintObject(ctx, view, t) {
  if (view.hidden) return;
  const painter = PAINTERS[view.kind];
  if (!painter) return;
  const floating = ['sailboat', 'ferry', 'buoy'].includes(view.kind);
  const bob = floating ? Math.sin(t * 1.6 + view.x * 0.05) * 3 : 0;
  ctx.save();
  ctx.translate(view.x, view.y + bob);
  ctx.scale(view.s * (view.flip ? -1 : 1), view.s);
  painter(ctx, view, t);
  ctx.restore();
}
