// AURORA MAIL — polar night flight: hand-in program (Node 22, standard library only).
//
// The game itself is the static site under game/ (one self-contained index.html,
// canvas 2D pseudo-3D, WebAudio, keyboard + mouse, no network requests). This
// program is only the courier: it copies game/ and screenshots/ beside this
// file into the output directory and writes dossier.json there with the
// vendored make.fun library, exactly as the bounty kit prescribes.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The run is deterministic: same repository in, same bytes out, every time.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Caps mirror the scorer's: dossier text budget, at most 4 screenshots of
// 256 KiB each, and the game/ tree limits (files, bytes, path length).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(here, name);
  if (!existsSync(from)) {
    throw new Error(`aurora-mail-flight: ${name}/ is missing beside main.ts`);
  }
  cpSync(from, join(out, name), { recursive: true });
}

// Fail early, with a readable message, if the screenshots break the caps:
// the grader keeps a run's output, so a local run is where this is caught.
function checkScreenshots(): void {
  const dir = join(here, "screenshots");
  const names = readdirSync(dir).filter((n) => !n.startsWith(".")).sort();
  if (names.length < 3 || names.length > caps.screenshots.max) {
    throw new Error(`aurora-mail-flight: screenshots/ holds ${names.length} images, want 3 or 4`);
  }
  for (const name of names) {
    const bytes = statSync(join(dir, name)).size;
    if (bytes > caps.screenshots.max_bytes) {
      throw new Error(`aurora-mail-flight: screenshots/${name} is ${bytes} bytes, over the 256 KiB cap`);
    }
  }
}

// The page the browser opens must sit at game/'s root; refuse to hand in a
// tree without it rather than letting the dossier gate discover it later.
function checkGameEntry(): void {
  const entry = join(here, "game", "index.html");
  if (!existsSync(entry) || !statSync(entry).isFile()) {
    throw new Error("aurora-mail-flight: game/index.html is missing");
  }
}

mkdirSync(out, { recursive: true });
checkScreenshots();
checkGameEntry();
copyTree("game");
mkdirSync(join(out, "screenshots"), { recursive: true });
copyTree("screenshots");

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, "dossier.json"), dossier);
  console.log(`aurora-mail-flight: dossier.json written (${dossier.length} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`aurora-mail-flight: dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
