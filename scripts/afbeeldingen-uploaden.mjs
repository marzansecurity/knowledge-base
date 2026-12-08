/**
 * Zet de afbeeldingen uit een map in de private Storage-bucket van de kennisbank,
 * zodat een handgeschreven artikel ze kan tonen via /api/afbeelding/<pad>.
 *
 *   node --env-file=.env.local scripts/afbeeldingen-uploaden.mjs <map> <doelmap> [--droogloop]
 *
 * Voorbeeld:
 *   node --env-file=.env.local scripts/afbeeldingen-uploaden.mjs import/afbeeldingen/mobeye-portal handleidingen/mobeye-portal
 *
 * Elk bestand komt op <doelmap>/<bestandsnaam> in de bucket te staan. In het
 * artikel verwijs je ernaar met:
 *
 *   ![beschrijving](/api/afbeelding/handleidingen/mobeye-portal/01.png)
 *
 * Idempotent: een tweede run overschrijft dezelfde paden (upsert).
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const BUCKET = 'artikel-afbeeldingen';
const MAX_BYTES = 5 * 1024 * 1024; // zelfde grens als uploadAfbeelding in de editor

const TYPES = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
};

const argumenten = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const DROOGLOOP = process.argv.includes('--droogloop');
const [map, doelmap] = argumenten;

if (!map || !doelmap || doelmap.includes('..') || doelmap.startsWith('/')) {
  console.error('Gebruik: scripts/afbeeldingen-uploaden.mjs <map> <doelmap> [--droogloop]');
  process.exit(1);
}

const bestanden = readdirSync(map)
  .filter((b) => TYPES[path.extname(b).toLowerCase()])
  .sort();

if (bestanden.length === 0) {
  console.error(`Geen afbeeldingen gevonden in ${map}`);
  process.exit(1);
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } },
);

const { data: buckets, error: bucketFout } = await supabase.storage.listBuckets();
if (bucketFout) throw bucketFout;
if (!buckets.some((b) => b.name === BUCKET)) {
  console.error(`Bucket ${BUCKET} bestaat niet. Draai eerst scripts/afbeeldingen-ophalen.mjs of maak hem aan.`);
  process.exit(1);
}

let gelukt = 0;
for (const bestand of bestanden) {
  const bytes = readFileSync(path.join(map, bestand));
  if (bytes.length > MAX_BYTES) {
    console.error(`  TE GROOT  ${bestand} (${(bytes.length / 1024 / 1024).toFixed(1)} MB, max 5 MB)`);
    process.exitCode = 1;
    continue;
  }

  const pad = `${doelmap}/${bestand}`;
  if (DROOGLOOP) {
    console.log(`  zou uploaden  ${pad}`);
    continue;
  }

  const { error } = await supabase.storage.from(BUCKET).upload(pad, bytes, {
    contentType: TYPES[path.extname(bestand).toLowerCase()],
    upsert: true,
  });
  if (error) {
    console.error(`  MISLUKT  ${pad}: ${error.message}`);
    process.exitCode = 1;
    continue;
  }
  gelukt += 1;
  process.stdout.write(`\r  ${gelukt}/${bestanden.length} opgeslagen`);
}

console.log(
  DROOGLOOP
    ? `\nDroogloop: ${bestanden.length} bestanden, niets geüpload.\n`
    : `\n\n${gelukt} afbeeldingen in ${BUCKET}/${doelmap}\n`,
);
