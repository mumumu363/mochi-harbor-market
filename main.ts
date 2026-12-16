// Hand-in program for "Mochi at the Morning Harbor Market", a spot the
// difference game entered in make.fun's best-spot-the-difference-game
// bounty. It copies game/ and screenshots/ beside this file into the
// output directory and writes dossier.json with the kit's vendored
// library, exactly the layout the sealed gate expects. Node 22, standard
// library only, no network: the same bytes come out on every run.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The twin harbor pictures, markers and counter all live in game/js;
// this file only hands them in, byte for byte, on every run.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const GAME_NAME = 'Mochi at the Morning Harbor Market';
const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry is only the game, its four screenshots, and the dossier.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntry(): void {
  mkdirSync(out, { recursive: true });
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  if (existsSync(join(here, 'screenshots'))) {
    cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
  }
}

copyEntry();
// Guard: the four screenshots are part of the entry, never optional.
if (!existsSync(join(out, 'screenshots', '1-cover.jpg'))) {
  throw new Error('screenshots/1-cover.jpg missing from the hand-in');
}
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log('dossier written for ' + GAME_NAME);
