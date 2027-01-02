// Cuts the highlights video from the recordings of record.mjs (run with --keep).
//   node scripts/videos/highlights.mjs --out DIR [--frames DIR] [--lang de,en] [--format wide,tall]
import { execFile } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs, promisify } from "node:util";
import { render } from "./engine.mjs";
import { words } from "./scenes.mjs";
import { launch } from "./session.mjs";

const run = promisify(execFile);
const { values } = parseArgs({
  options: {
    out: { type: "string" },
    frames: { type: "string" },
    lang: { type: "string", default: "de,en" },
    format: { type: "string", default: "wide,tall" },
  },
});
const out = resolve(values.out);
const frames = resolve(values.frames ?? join(out, ".frames"));
const LENGTH = 3200;
const title = {
  de: "Das kann Not Another Business System",
  en: "What Not Another Business System can do",
};

// Scene, the caption it starts at, milliseconds after that, speed, subtitle.
const parts = [
  [
    "search",
    3,
    -500,
    1.3,
    "Alles finden mit einer Suche",
    "Find everything with one search",
  ],
  [
    "assistant",
    2,
    0,
    1,
    "Aus der Anfrage wird ein Angebot",
    "An inquiry becomes a quotation",
  ],
  [
    "calculation",
    2,
    2600,
    1.3,
    "Kalkulieren mit Preis und Marge",
    "Calculate with price and margin",
  ],
  [
    "bom",
    2,
    1000,
    1.3,
    "Stücklisten über alle Ebenen",
    "Bills of materials on every level",
  ],
  [
    "planning",
    4,
    300,
    1,
    "Auslastung mit der Maus durchspielen",
    "Try out the workload with the mouse",
  ],
  [
    "board",
    1,
    0,
    1,
    "Sehen, wo jeder Auftrag steht",
    "See where every order stands",
  ],
  [
    "files",
    3,
    -1400,
    1.3,
    "Alles zum Auftrag in einer Akte",
    "Everything about an order in one file",
  ],
  [
    "reorder",
    3,
    0,
    1,
    "Nachbestellen mit zwei Klicks",
    "Reorder with two clicks",
  ],
  [
    "time",
    3,
    300,
    1,
    "Arbeitszeit auf den Tag ziehen",
    "Drag working time onto the day",
  ],
  ["invoice", 4, 600, 1.4, "Liefern und abrechnen", "Ship and invoice"],
  [
    "bank",
    1,
    -600,
    1,
    "Zahlungen finden ihre Rechnung",
    "Payments find their invoice",
  ],
  [
    "service",
    1,
    -600,
    1,
    "Jede Maschine hat ihre Produktakte",
    "Every machine has its product file",
  ],
];

const listFile = join(out, "videos.json");
const list = JSON.parse(await readFile(listFile, "utf8").catch(() => "{}"));
const logo = fileURLToPath(
  new URL("../../public/brand/lockup-dark.svg", import.meta.url),
);
const browser = await launch();
for (const lang of values.lang.split(",")) {
  const clips = [];
  for (const [id, caption, after, speed, de, en] of parts) {
    const timeline = JSON.parse(
      await readFile(join(frames, `${id}-${lang}`, "timeline.json"), "utf8"),
    );
    clips.push({
      timeline,
      at: clips.length * LENGTH,
      length: LENGTH,
      from: Math.max(0, timeline.captions[caption].t + after),
      speed,
      text: lang === "de" ? de : en,
    });
  }
  for (const format of values.format.split(",")) {
    await mkdir(join(out, format), { recursive: true });
    const file = join(out, format, `highlights-${lang}`);
    const seconds = await render(
      browser,
      { clips, length: clips.length * LENGTH, posterClip: 5 },
      {
        format,
        logo,
        title: title[lang],
        note: words[lang].note,
        end: words[lang].end,
        out: file,
      },
    );
    // prettier-ignore
    await run("ffmpeg", ["-y", "-loglevel", "error", "-i", `${file}.png`, "-vf", "scale=960:-1", "-quality", "80", `${file}.webp`]);
    list.highlights = {
      ...list.highlights,
      [lang]: {
        title: title[lang],
        seconds: Math.round(seconds),
        steps: clips.map(({ text }) => text),
      },
    };
    await writeFile(listFile, `${JSON.stringify(list, null, 2)}\n`);
    console.log(`${format}/highlights-${lang}.mp4 ${seconds.toFixed(0)} s`);
  }
}
await browser.close();
