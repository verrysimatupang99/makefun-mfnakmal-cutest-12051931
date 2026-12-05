import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertValidPngArtifact } from './src/artifact.ts';

const width = 1024;
const height = 1024;
const maxBytes = 1_048_576;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'assets', 'pip-portrait.png');
const target = join(outputDir, 'entry.png');

const portrait = readFileSync(source);
assertValidPngArtifact(portrait, { width, height, maxBytes });
mkdirSync(outputDir, { recursive: true });
writeFileSync(target, portrait);
console.log(`wrote ${target}: ${width}x${height}, ${portrait.length} bytes`);
