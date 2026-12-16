// Stage data for "Mochi at the Morning Harbor Market".
// Each stage is ONE harbor scene described as a list of objects. The left
// panel draws that list as written; the right panel draws the very same
// list with the stage's difference patches applied. One description, one
// set of painters, two pictures -- so the only things that can differ
// between the twins are the differences declared here, never drift.

function obj(id, kind, x, y, s, color, extra) {
  return Object.assign(
    { id, kind, x, y, s: s || 1, color, flip: false, count: 3, pattern: 'plain' },
    extra || {},
  );
}

// A difference patch: the object it touches, how the right panel changes
// it, a label for the found message, and the click radius that counts.
function diff(id, objectId, type, alt, label, r) {
  return { id, objectId, type, alt, label, r: r || 46 };
}

export const PANEL = { w: 600, h: 540 };

export const STAGES = [
  {
    id: 'market',
    name: '1. Morning Harbor Market',
    short: 'Market',
    theme: 'market',
    time: 180,
    hints: 3,
    blurb: 'Stalls, sails and fresh oranges.',
    objects: [
      obj('mochi', 'mochi', 108, 428, 1.3, '#ff5d5d'),
      obj('cat', 'cat', 502, 468, 1.05, '#f4a259', { pattern: 'stripes' }),
      obj('gull-a', 'gull', 152, 108, 1, '#ffffff'),
      obj('gull-b', 'gull', 438, 92, 0.9, '#ffffff', { flip: true }),
      obj('sailboat', 'sailboat', 302, 178, 1.12, '#ff5d5d'),
      obj('bunting', 'bunting', 300, 58, 1.15, '#ffd23f', { count: 7 }),
      obj('fishsign', 'fishsign', 90, 242, 1.05, '#118ab2'),
      obj('buoy', 'buoy', 512, 178, 0.95, '#ff5d5d', { pattern: 'stripes' }),
      obj('lifebuoy', 'lifebuoy', 500, 286, 1.05, '#ff5d5d', { pattern: 'stripes' }),
      obj('crate-oranges', 'crate', 198, 338, 1.05, '#ff9f1c', { count: 5 }),
      obj('crate-fish', 'crate', 330, 348, 1, '#2ec4b6', { count: 4 }),
      obj('parasol', 'parasol', 448, 372, 1.08, '#ffd23f', { pattern: 'stripes' }),
      obj('signpost', 'signpost', 62, 362, 0.95, '#118ab2'),
      obj('icecream', 'icecream', 238, 462, 1.05, '#ff8fab'),
      obj('barrel', 'barrel', 388, 462, 1, '#b08968', { pattern: 'stripes' }),
      obj('anchor', 'anchor', 548, 398, 0.95, '#4361ee'),
      obj('balloon', 'balloon', 362, 98, 0.9, '#06d6a0'),
      obj('starfish', 'starfish', 452, 505, 0.9, '#ff9f1c'),
      obj('shell', 'shell', 308, 494, 0.9, '#ff8fab'),
      obj('bucket', 'bucket', 158, 502, 0.9, '#118ab2'),
    ],
    diffs: [
      diff('m-hat', 'mochi', 'color', '#118ab2', 'Mochi sailor hat turns blue', 54),
      diff('m-sail', 'sailboat', 'color', '#ffd23f', 'The big sail turns yellow', 56),
      diff('m-flags', 'bunting', 'count', 5, 'Two harbor flags are missing', 58),
      diff('m-gull', 'gull-a', 'flip', null, 'The gull faces the other way'),
      diff('m-sign', 'fishsign', 'hide', null, 'The fish sign is gone'),
      diff('m-oranges', 'crate-oranges', 'count', 3, 'Two oranges are missing'),
      diff('m-ring', 'lifebuoy', 'pattern', 'dots', 'Life ring stripes become dots'),
      diff('m-parasol', 'parasol', 'color', '#2ec4b6', 'Parasol turns turquoise', 52),
      diff('m-cone', 'icecream', 'color', '#8ac926', 'Ice cream turns green'),
      diff('m-anchor', 'anchor', 'move', [-34, 0], 'The anchor slid sideways'),
    ],
  },
  {
    id: 'ferry',
    name: '2. Ferry and Pier',
    short: 'Ferry',
    theme: 'ferry',
    time: 195,
    hints: 3,
    blurb: 'All aboard, mind the gulls.',
    objects: [
      obj('mochi', 'mochi', 492, 424, 1.28, '#118ab2'),
      obj('cat', 'cat', 96, 468, 1.02, '#8d99ae', { pattern: 'stripes' }),
      obj('ferry', 'ferry', 298, 218, 1.22, '#ff5d5d'),
      obj('smoke', 'smoke', 392, 108, 1, '#ffffff', { count: 3 }),
      obj('gull', 'gull', 128, 96, 1, '#ffffff'),
      obj('balloon', 'balloon', 478, 92, 0.9, '#ffd23f'),
      obj('bunting', 'bunting', 296, 54, 1.1, '#ff8fab', { count: 8 }),
      obj('sailboat', 'sailboat', 112, 188, 0.88, '#2ec4b6'),
      obj('clock', 'clock', 520, 168, 0.98, '#073b4c'),
      obj('lifebuoy', 'lifebuoy', 92, 292, 1.02, '#ffd23f', { pattern: 'stripes' }),
      obj('fishsign', 'fishsign', 196, 308, 0.98, '#ff5d5d'),
      obj('crate', 'crate', 312, 352, 1.02, '#ffd23f', { count: 5 }),
      obj('anchor', 'anchor', 420, 348, 1, '#073b4c'),
      obj('buoy', 'buoy', 550, 322, 0.9, '#2ec4b6', { pattern: 'dots' }),
      obj('signpost', 'signpost', 58, 392, 0.92, '#ff9f1c'),
      obj('icecream', 'icecream', 216, 466, 1, '#118ab2'),
      obj('barrel', 'barrel', 322, 462, 1.02, '#118ab2', { pattern: 'stripes' }),
      obj('starfish', 'starfish', 418, 508, 0.9, '#ff5d5d'),
      obj('shell', 'shell', 552, 486, 0.88, '#ffd6a5'),
      obj('bucket', 'bucket', 150, 512, 0.88, '#ff5d5d'),
    ],
    diffs: [
      diff('f-hat', 'mochi', 'color', '#ffd23f', 'Mochi sailor hat turns yellow', 54),
      diff('f-ferry', 'ferry', 'color', '#118ab2', 'The ferry hull turns blue', 62),
      diff('f-smoke', 'smoke', 'count', 2, 'One puff of smoke is missing'),
      diff('f-gull', 'gull', 'flip', null, 'The gull faces the other way'),
      diff('f-flags', 'bunting', 'count', 6, 'Two pier flags are missing', 58),
      diff('f-clock', 'clock', 'move', [0, 30], 'The pier clock hangs lower'),
      diff('f-ring', 'lifebuoy', 'hide', null, 'The life ring is gone'),
      diff('f-crate', 'crate', 'count', 3, 'Two lemons are missing'),
      diff('f-anchor', 'anchor', 'color', '#ff5d5d', 'The anchor turns coral red'),
      diff('f-buoy', 'buoy', 'pattern', 'stripes', 'Buoy dots become stripes'),
      diff('f-cat', 'cat', 'color', '#f4a259', 'The pier cat turns orange'),
    ],
  },
  {
    id: 'promenade',
    name: '3. Seaside Promenade',
    short: 'Promenade',
    theme: 'promenade',
    time: 210,
    hints: 3,
    blurb: 'Ice cream, parasols, sea breeze.',
    objects: [
      obj('mochi', 'mochi', 300, 438, 1.32, '#ffd23f'),
      obj('cat', 'cat', 72, 482, 0.98, '#ffffff', { pattern: 'dots' }),
      obj('gull', 'gull', 302, 98, 1, '#ffffff'),
      obj('sailboat', 'sailboat', 96, 150, 0.92, '#ffd23f'),
      obj('lighthouse', 'lighthouse', 518, 168, 0.95, '#ff5d5d', { pattern: 'stripes' }),
      obj('bunting', 'bunting', 300, 52, 1.12, '#2ec4b6', { count: 9 }),
      obj('icecream-a', 'icecream', 186, 196, 1.08, '#ff8fab'),
      obj('icecream-b', 'icecream', 418, 196, 1.08, '#8ac926'),
      obj('fishsign', 'fishsign', 302, 218, 0.98, '#073b4c'),
      obj('parasol-l', 'parasol', 112, 318, 1.08, '#ff5d5d', { pattern: 'stripes' }),
      obj('parasol-r', 'parasol', 490, 318, 1.08, '#118ab2', { pattern: 'dots' }),
      obj('lifebuoy', 'lifebuoy', 302, 322, 1.02, '#ff5d5d', { pattern: 'stripes' }),
      obj('bucket', 'bucket', 206, 372, 0.95, '#ffd23f'),
      obj('anchor', 'anchor', 398, 372, 0.95, '#4361ee'),
      obj('crate', 'crate', 142, 452, 1, '#ff5d5d', { count: 4 }),
      obj('barrel', 'barrel', 462, 452, 1, '#b08968', { pattern: 'dots' }),
      obj('crab', 'crab', 212, 508, 0.95, '#ff5d5d'),
      obj('starfish', 'starfish', 392, 510, 0.92, '#ff9f1c'),
      obj('shell', 'shell', 532, 494, 0.88, '#ff8fab'),
      obj('balloon', 'balloon', 398, 104, 0.88, '#ff5d5d'),
    ],
    diffs: [
      diff('p-hat', 'mochi', 'color', '#ff5d5d', 'Mochi sailor hat turns coral', 54),
      diff('p-sail', 'sailboat', 'color', '#118ab2', 'The small sail turns blue'),
      diff('p-light', 'lighthouse', 'pattern', 'dots', 'Lighthouse stripes become dots', 52),
      diff('p-flags', 'bunting', 'count', 7, 'Two promenade flags are missing', 58),
      diff('p-cone-a', 'icecream-a', 'color', '#118ab2', 'Pink ice cream turns blue'),
      diff('p-cone-b', 'icecream-b', 'hide', null, 'Green ice cream is gone'),
      diff('p-parasol-l', 'parasol-l', 'color', '#ffd23f', 'Left parasol turns yellow', 52),
      diff('p-parasol-r', 'parasol-r', 'pattern', 'stripes', 'Right parasol dots become stripes', 52),
      diff('p-ring', 'lifebuoy', 'color', '#118ab2', 'Life ring turns blue'),
      diff('p-crate', 'crate', 'count', 6, 'Two extra apples appear'),
      diff('p-crab', 'crab', 'flip', null, 'The crab faces the other way'),
      diff('p-balloon', 'balloon', 'move', [36, -18], 'The balloon drifted away'),
    ],
  },
  {
    id: 'lighthouse',
    name: '4. Lighthouse at Noon',
    short: 'Lighthouse',
    theme: 'lighthouse',
    time: 225,
    hints: 4,
    blurb: 'The whole harbor, one last hunt.',
    objects: [
      obj('mochi', 'mochi', 128, 432, 1.3, '#2ec4b6'),
      obj('cat', 'cat', 288, 472, 1, '#f4a259', { pattern: 'stripes' }),
      obj('lighthouse', 'lighthouse', 478, 248, 1.42, '#ff5d5d', { pattern: 'stripes' }),
      obj('sailboat', 'sailboat', 182, 182, 1.02, '#ff8fab'),
      obj('ferry', 'ferry', 352, 158, 0.82, '#118ab2'),
      obj('gull-a', 'gull', 88, 96, 0.98, '#ffffff'),
      obj('gull-b', 'gull', 292, 82, 0.92, '#ffffff', { flip: true }),
      obj('bunting', 'bunting', 196, 52, 1.05, '#ffd23f', { count: 7 }),
      obj('clock', 'clock', 552, 96, 0.92, '#ff9f1c'),
      obj('lifebuoy', 'lifebuoy', 84, 278, 1.02, '#ffd23f', { pattern: 'stripes' }),
      obj('buoy', 'buoy', 258, 262, 0.95, '#ff5d5d', { pattern: 'dots' }),
      obj('crate', 'crate', 238, 356, 1.02, '#8ac926', { count: 5 }),
      obj('parasol', 'parasol', 364, 342, 1.05, '#ff8fab', { pattern: 'stripes' }),
      obj('signpost', 'signpost', 58, 392, 0.92, '#2ec4b6'),
      obj('anchor', 'anchor', 330, 462, 0.98, '#073b4c'),
      obj('icecream', 'icecream', 452, 462, 1.02, '#ffd23f'),
      obj('barrel', 'barrel', 548, 428, 0.98, '#118ab2', { pattern: 'stripes' }),
      obj('crab', 'crab', 176, 508, 0.92, '#ff9f1c'),
      obj('starfish', 'starfish', 408, 512, 0.9, '#ff5d5d'),
      obj('fishsign', 'fishsign', 140, 318, 0.95, '#ffd23f'),
    ],
    diffs: [
      diff('l-hat', 'mochi', 'color', '#ff5d5d', 'Mochi sailor hat turns coral', 54),
      diff('l-light', 'lighthouse', 'pattern', 'dots', 'Lighthouse stripes become dots', 60),
      diff('l-sail', 'sailboat', 'color', '#2ec4b6', 'Pink sail turns turquoise', 52),
      diff('l-ferry', 'ferry', 'color', '#ff9f1c', 'The little ferry turns orange', 54),
      diff('l-gull-new', 'gull-b', 'add', null, 'A second gull appears'),
      diff('l-flags', 'bunting', 'count', 5, 'Two harbor flags are missing', 56),
      diff('l-clock', 'clock', 'color', '#118ab2', 'The clock turns blue'),
      diff('l-ring', 'lifebuoy', 'hide', null, 'The life ring is gone'),
      diff('l-buoy', 'buoy', 'pattern', 'stripes', 'Buoy dots become stripes'),
      diff('l-crate', 'crate', 'count', 3, 'Two pears are missing'),
      diff('l-parasol', 'parasol', 'color', '#118ab2', 'Parasol turns blue', 52),
      diff('l-cone', 'icecream', 'color', '#ff8fab', 'Ice cream turns pink'),
      diff('l-cat', 'cat', 'color', '#8d99ae', 'The harbor cat turns grey'),
    ],
  },
];

// Resolve what one object looks like in one panel. Panel 0 is the original;
// panel 1 carries every difference patch for the stage. An "add" patch is
// the mirror of "hide": absent on the left, present on the right.
export function objectInPanel(stage, object, panel) {
  const view = Object.assign({}, object);
  const patch = stage.diffs.find((d) => d.objectId === object.id);
  if (panel === 0) {
    if (patch && patch.type === 'add') view.hidden = true;
    return view;
  }
  if (!patch) return view;
  if (patch.type === 'hide') view.hidden = true;
  if (patch.type === 'color') view.color = patch.alt;
  if (patch.type === 'pattern') view.pattern = patch.alt;
  if (patch.type === 'count') view.count = patch.alt;
  if (patch.type === 'flip') view.flip = !view.flip;
  if (patch.type === 'move') { view.x += patch.alt[0]; view.y += patch.alt[1]; }
  if (patch.type === 'size') view.s *= patch.alt;
  return view;
}

// Where a difference sits, in panel coordinates, for markers and clicks.
// A moved object is marked halfway between its two homes so one ring
// covers the change in both panels.
export function differenceSpot(stage, patch) {
  const object = stage.objects.find((o) => o.id === patch.objectId);
  if (!object) return { x: 300, y: 270, r: patch.r };
  if (patch.type === 'move') {
    return {
      x: object.x + patch.alt[0] / 2,
      y: object.y + patch.alt[1] / 2,
      r: patch.r + 14,
    };
  }
  return { x: object.x, y: object.y, r: patch.r };
}
