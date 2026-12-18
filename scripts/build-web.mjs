// Copies src/ -> dist/ and obfuscates every inline <script> so the HTML
// inside the APK cannot be read or copied easily.
import fs from 'node:fs';
import path from 'node:path';
import JavaScriptObfuscator from 'javascript-obfuscator';

const SRC = 'src', OUT = 'dist';
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const OBF = {
  compact: true,
  simplify: true,
  stringArray: true,
  stringArrayEncoding: ['base64'],
  stringArrayThreshold: 0.75,
  stringArrayRotate: true,
  stringArrayShuffle: true,
  splitStrings: true,
  splitStringsChunkLength: 8,
  identifierNamesGenerator: 'hexadecimal',
  renameGlobals: false,      // inline onclick="fn()" handlers need global names
  controlFlowFlattening: false,
  deadCodeInjection: false,
  selfDefending: false,
  debugProtection: false,
  sourceType: 'module',      // pages use ES-module imports (Firebase)
};

let failed = 0;
for (const file of fs.readdirSync(SRC)) {
  const from = path.join(SRC, file), to = path.join(OUT, file);
  if (!file.endsWith('.html')) { fs.copyFileSync(from, to); continue; }
  let html = fs.readFileSync(from, 'utf8');
  html = html.replace(/<!--(?!\[if)[\s\S]*?-->/g, '');
  html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (m, attrs, code) => {
    if (/\bsrc\s*=/.test(attrs) || !code.trim()) return m;
    if (/type\s*=\s*["'](?!module|text\/javascript)/i.test(attrs)) return m;
    try {
      const out = JavaScriptObfuscator.obfuscate(code, OBF).getObfuscatedCode().replace(/<\/(script)/gi, '<\\/$1');
      return `<script${attrs}>${out}</script>`;
    } catch (e) {
      failed++;
      console.warn(`! ${file}: a script block could not be obfuscated (${e.message}); left as is`);
      return m;
    }
  });
  fs.writeFileSync(to, html);
  console.log('built', to, `${(html.length / 1024).toFixed(0)} KB`);
}
if (failed) console.warn(`${failed} script block(s) were left un-obfuscated`);
