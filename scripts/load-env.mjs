import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const envPath = resolve('.env');
const outputPath = resolve('public/app-config.json');

const values = {};

if (existsSync(envPath)) {
  const lines = readFileSync(envPath, 'utf8').split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith('#') || !trimmed.includes('=')) {
      continue;
    }

    const index = trimmed.indexOf('=');
    const key = trimmed.slice(0, index).trim();
    const value = trimmed.slice(index + 1).trim().replace(/^['"]|['"]$/g, '');
    values[key] = value;
  }
}

const weatherApiUrl = process.env.WEATHER_API_URL || values.WEATHER_API_URL;

if (!weatherApiUrl) {
  throw new Error('Missing WEATHER_API_URL. Set it in .env locally or as a GitHub Actions secret.');
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(
  outputPath,
  `${JSON.stringify({ weatherApiUrl }, null, 2)}\n`,
);
