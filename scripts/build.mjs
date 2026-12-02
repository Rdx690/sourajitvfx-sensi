import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const source = resolve(root, 'public');
const output = resolve(root, 'dist');
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
cpSync(source, output, { recursive: true });

// These are intentionally public Supabase values. Never inject a service-role key here.
const config = {
  supabaseUrl: process.env.SUPABASE_URL || '',
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY || ''
};
writeFileSync(resolve(output, 'community-config.js'), `window.SOURAJITVFX_CONFIG = ${JSON.stringify(config)};\n`);
console.log('Static site copied from public/ to dist/.');
