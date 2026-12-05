// npm run media:check: fails if a ready clip is over budget, or any id lacks alt text or a poster.
import { readFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const clips = JSON.parse(readFileSync(join(root, 'scripts/video/clips.json'), 'utf8'));
const pub = (p) => join(root, 'public', p);
const errors = [];
let ready = 0;
for (const [id, c] of Object.entries(clips)) {
  if (!c.alt || c.alt.length < 10) errors.push(`${id}: missing alt`);
  if (/—/.test(c.alt)) errors.push(`${id}: em dash in alt`);
  const files = [`v4/video/${id}.mp4`, `v4/video/${id}.webm`, `v4/poster/${id}.webp`, `v4/poster/${id}-360.webp`];
  const present = files.filter((f) => existsSync(pub(f)));
  if (present.length === 0) continue;
  if (present.length !== files.length) errors.push(`${id}: incomplete (${present.length}/4 files)`);
  ready++;
  const videoBudget = id === 'V01' ? 1_000_000 : 1_500_000;
  const posterBudget = id === 'V01' ? 45_000 : 60_000;
  for (const f of files.slice(0, 2)) if (existsSync(pub(f)) && statSync(pub(f)).size > videoBudget) errors.push(`${f}: ${statSync(pub(f)).size} B over ${videoBudget}`);
  if (existsSync(pub(files[2])) && statSync(pub(files[2])).size > posterBudget) errors.push(`${files[2]}: over ${posterBudget}`);
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`media:check ok (${ready} clips encoded)`);
