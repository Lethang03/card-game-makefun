// Lanternchain — make.fun entrypoint (Node 22+, standard library only).
//
// The duel itself is the static site in game/ (one self-contained
// index.html, no network requests). This program hands the entry in: it
// copies game/ and screenshots/ next to the output directory and writes
// dossier.json there using the vendored make.fun library, under the same
// caps the scorer applies (at most 4 screenshots of 256 KiB, bounded game
// tree). Output is deterministic: identical inputs produce identical bytes.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader container the output directory defaults to /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`Lanternchain: dossier.json written (${dossier.length} bytes) to ${out}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`Lanternchain: dossier refused — ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
