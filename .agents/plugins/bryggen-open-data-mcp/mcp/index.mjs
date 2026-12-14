import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const REPO_ROOT = path.resolve(import.meta.dirname, '../../../..');
const CACHE_DIR = path.join(REPO_ROOT, '.cache', 'open-data');
const REFS_DIR = path.join(REPO_ROOT, 'workspace', 'bundle', 'references');

const LOVDATA_URL = 'https://api.lovdata.no/v1/publicData/get/gjeldende-lover.tar.bz2';
const BRREG_STIFTELSEN_URL = 'https://data.brreg.no/enhetsregisteret/api/enheter/971481803';
const BRREG_MUSEUM_URL = 'https://data.brreg.no/enhetsregisteret/api/enheter/958945574';
const KARTVERKET_ADR_URL = 'https://ws.geonorge.no/adresser/v1/sok?sok=Bredsg%C3%A5rden%206%20Bergen';

const SERVER_INFO = { name: 'bryggen-open-data-mcp', version: '1.0.0' };
const TOOLS = [
  {
    name: 'sync_bryggen_references',
    description: 'Sync Lovdata Kulturminneloven, Brønnøysundregistrene (Stiftelsen Bryggen & Bryggens Museum), and Kartverket Adresser + Høydedata (DTM/DOM) into workspace/bundle/references/.',
    inputSchema: { type: 'object', properties: {} },
  },
];

function stripTags(html) {
  return html
    .replace(/<tr[^>]*>/gi, '\n| ')
    .replace(/<\/t[hd]>\s*<t[hd][^>]*>/gi, ' | ')
    .replace(/<\/tr>/gi, ' |')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<\/h[1-6]>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  return res.json();
}

async function syncKulturminneloven(nowIso, staleIso) {
  await fs.mkdir(CACHE_DIR, { recursive: true });
  const archivePath = path.join(CACHE_DIR, 'gjeldende-lover.tar.bz2');
  const extractDir = path.join(CACHE_DIR, 'lover');

  try {
    await fs.access(archivePath);
  } catch {
    const res = await fetch(LOVDATA_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status} downloading ${LOVDATA_URL}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(archivePath, buf);
  }

  await fs.mkdir(extractDir, { recursive: true });
  const existing = await fs.readdir(extractDir);
  if (existing.length === 0) {
    await execFileAsync('tar', ['-xf', archivePath, '-C', extractDir]);
  }

  // Locate Lov om kulturminner by <title> metadata
  const files = await fs.readdir(extractDir, { recursive: true });
  let matchedRel = null;
  let matchedXml = null;
  let matchedTitle = null;

  for (const rel of files) {
    if (!String(rel).endsWith('.xml')) continue;
    const full = path.join(extractDir, String(rel));
    const head = (await fs.readFile(full, 'utf8')).slice(0, 4000);
    const titleMatch = head.match(/<title[^>]*>([^<]+)<\/title>/i);
    if (titleMatch && /Lov om kulturminner/i.test(titleMatch[1])) {
      matchedRel = String(rel).replace(/\\/g, '/');
      matchedTitle = titleMatch[1].trim();
      matchedXml = await fs.readFile(full, 'utf8');
      break;
    }
  }

  if (!matchedXml || !matchedRel) {
    throw new Error('Could not locate "Lov om kulturminner" in gjeldende-lover.tar.bz2');
  }

  // Extract <article class="legalArticle"> blocks for core sections
  const targetSections = new Set(['1', '2', '3', '4', '8', '15', '15a', '15 a', '19', '20', '27']);
  const articles = [...matchedXml.matchAll(/<article[^>]*class="[^"]*legalArticle[^"]*"[^>]*>([\s\S]*?)<\/article>/gi)];
  if (articles.length === 0) {
    throw new Error('0 legalArticle nodes matched in kulturminneloven XML');
  }

  const extracted = [];
  for (const m of articles) {
    const block = m[1];
    const headerMatch = block.match(/<span[^>]*class="[^"]*legalArticleValue[^"]*"[^>]*>([\s\S]*?)<\/span>/i);
    const rawSec = headerMatch ? stripTags(headerMatch[1]).replace(/^§\s*/, '').replace(/\.$/, '').trim() : '';
    const normSec = rawSec.toLowerCase().replace(/\s+/g, ' ');
    if (targetSections.has(normSec)) {
      const text = stripTags(block);
      extracted.push(`### § ${rawSec}\n\n${text}`);
    }
  }

  if (extracted.length === 0) {
    throw new Error('0 target sections extracted from kulturminneloven XML');
  }

  let body = '';
  for (const sec of extracted) {
    if ((body.length + sec.length) > 9500) break;
    body += `${sec}\n\n`;
  }

  const sourceUrl = `${LOVDATA_URL}#${matchedRel}`;
  const md = `---
type: Reference
title: "${matchedTitle.replace(/"/g, '\\"')}"
description: "Konsolidert utdrag av sentrale paragrafer i kulturminneloven fra Lovdata åpne data (NLOD 2.0)."
tags:
  - kulturminneloven
  - lovdata
  - fredning
  - kulturmiljo
status: stable
x-license: NLOD-2.0
generated:
  by: bryggen-open-data-sync/1.0
  at: "${nowIso}"
verified:
  - by: bryggen-open-data-sync/1.0
    at: "${nowIso}"
stale_after: "${staleIso}"
sources:
  - id: lovdata-kulturminneloven
    resource: "${sourceUrl}"
    title: "${matchedTitle.replace(/"/g, '\\"')} (Lovdata åpne data)"
    mime_type: application/xml
    retrieved_at: "${nowIso}"
---

# ${matchedTitle}

Sentrale bestemmelser hentet direkte fra Lovdata åpne data (\`gjeldende-lover.tar.bz2\`, fil \`${matchedRel}\`)[^lovdata-kulturminneloven].

${body.trim()}

[^lovdata-kulturminneloven]: ${matchedTitle} (Lovdata åpne data, NLOD 2.0)
`;

  await fs.mkdir(REFS_DIR, { recursive: true });
  await fs.writeFile(path.join(REFS_DIR, 'kulturminneloven.md'), md, 'utf8');
  return { file: 'kulturminneloven.md', sections: extracted.length, sourceUrl };
}

async function syncEntityAndSite(nowIso, staleIso) {
  const [stiftelsen, museum, adrData] = await Promise.all([
    fetchJson(BRREG_STIFTELSEN_URL),
    fetchJson(BRREG_MUSEUM_URL),
    fetchJson(KARTVERKET_ADR_URL),
  ]);

  const adr = adrData?.adresser?.[0];
  if (!adr?.representasjonspunkt) {
    throw new Error('Kartverket address lookup returned no representasjonspunkt for Bredsgården 6 Bergen');
  }
  const lat = adr.representasjonspunkt.lat;
  const lon = adr.representasjonspunkt.lon;

  const dtmUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?nord=${lat}&ost=${lon}&koordsys=4326`;
  const domUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?nord=${lat}&ost=${lon}&koordsys=4326`;

  const [dtmData, domData] = await Promise.all([fetchJson(dtmUrl), fetchJson(domUrl)]);
  const dtmZ = dtmData?.punkter?.[0]?.z;
  const domZ = domData?.punkter?.[0]?.z;

  if (typeof dtmZ !== 'number' || typeof domZ !== 'number' || domZ === dtmZ) {
    throw new Error(`Invalid DTM/DOM elevation pair: dtm=${dtmZ}, dom=${domZ}`);
  }
  const roofHeight = (domZ - dtmZ).toFixed(2);

  const md = `---
type: Reference
title: "Stiftelsen Bryggen, Stiftelsen Bryggens Museum og fysisk stedfesting (Bredsgården 6, Bergen)"
description: "Offisielle nøkkeldata fra Brønnøysundregistrene og Kartverket (adresse, matrikkel og LiDAR DTM/DOM-høydedata) for Bryggen i Bergen."
tags:
  - stiftelsen-bryggen
  - brreg
  - kartverket
  - bergen
status: stable
x-license: NLOD-2.0
generated:
  by: bryggen-open-data-sync/1.0
  at: "${nowIso}"
verified:
  - by: bryggen-open-data-sync/1.0
    at: "${nowIso}"
stale_after: "${staleIso}"
sources:
  - id: brreg-stiftelsen-bryggen
    resource: "${BRREG_STIFTELSEN_URL}"
    title: "Enhetsregisteret: STIFTELSEN BRYGGEN (org.nr. 971481803)"
    mime_type: application/json
    retrieved_at: "${nowIso}"
  - id: brreg-bryggens-museum
    resource: "${BRREG_MUSEUM_URL}"
    title: "Enhetsregisteret: STIFTELSEN BRYGGENS MUSEUM (org.nr. 958945574)"
    mime_type: application/json
    retrieved_at: "${nowIso}"
  - id: kartverket-adresse-bredsgarden
    resource: "${KARTVERKET_ADR_URL}"
    title: "Kartverket Adresser: Bredsgården 6, 5003 Bergen"
    mime_type: application/json
    retrieved_at: "${nowIso}"
  - id: kartverket-hoyde-dtm
    resource: "${dtmUrl}"
    title: "Kartverket Høydedata (DTM1 terrenghøyde): Bredsgården 6, Bergen"
    mime_type: application/json
    retrieved_at: "${nowIso}"
  - id: kartverket-hoyde-dom
    resource: "${domUrl}"
    title: "Kartverket Høydedata (DOM1 overflatehøyde): Bredsgården 6, Bergen"
    mime_type: application/json
    retrieved_at: "${nowIso}"
---

# Stiftelsen Bryggen, Stiftelsen Bryggens Museum og fysisk stedfesting

## 1. Juridiske enheter (Brønnøysundregistrene)

- **${stiftelsen.navn}** (org.nr. \`${stiftelsen.organisasjonsnummer}\`, organisasjonsform: ${stiftelsen.organisasjonsform?.beskrivelse ?? 'Stiftelse'}): stiftet \`${stiftelsen.stiftelsesdato ?? 'ukjent'}\`, registrert i Enhetsregisteret \`${stiftelsen.registreringsdatoEnhetsregisteret ?? 'ukjent'}\`, ${stiftelsen.antallAnsatte ?? 'ukjent'} ansatte, næringskode \`${stiftelsen.naeringskode1?.kode ?? ''}\` (${stiftelsen.naeringskode1?.beskrivelse ?? ''}), forretningsadresse ${(stiftelsen.forretningsadresse?.adresse ?? []).join(', ')}, ${stiftelsen.forretningsadresse?.postnummer ?? ''} ${stiftelsen.forretningsadresse?.poststed ?? ''}. Formål/aktivitet: ${(stiftelsen.aktivitet ?? []).join(' ')}[^brreg-stiftelsen-bryggen].
- **${museum.navn}** (org.nr. \`${museum.organisasjonsnummer}\`, organisasjonsform: ${museum.organisasjonsform?.beskrivelse ?? 'Stiftelse'}): næringskode \`${museum.naeringskode1?.kode ?? ''}\` (${museum.naeringskode1?.beskrivelse ?? ''}), forretningsadresse ${(museum.forretningsadresse?.adresse ?? []).join(', ')}, ${museum.forretningsadresse?.postnummer ?? ''} ${museum.forretningsadresse?.poststed ?? ''}. Formål: forvalte og sikre museumsbygning for det arkeologiske middelaldermaterialet fra Bryggen[^brreg-bryggens-museum].

## 2. Adresse, matrikkel og LiDAR-høydedata (Kartverket)

- **Vegadresse og matrikkel:** ${adr.adressetekst}, ${adr.postnummer} ${adr.poststed} (${adr.kommunenavn}, kommunenummer \`${adr.kommunenummer}\`, gnr. \`${adr.gardsnummer}\` / bnr. \`${adr.bruksnummer}\`), koordinater \`${lat.toFixed(6)}° N, ${lon.toFixed(6)}° Ø\` (EPSG:4258)[^kartverket-adresse-bredsgarden].
- **Terreng- og bygningshøyde (LiDAR DTM1 vs. DOM1):** Terrenghøyde (DTM1) er **${dtmZ.toFixed(2)} moh.** (lavtliggende bryggefront mot Vågen)[^kartverket-hoyde-dtm], mens overflatehøyde (DOM1) på bygningen er **${domZ.toFixed(2)} moh.**[^kartverket-hoyde-dom], som gir en beregnet tak-/mønehøyde over terreng (\`DOM − DTM\`) på ca. **${roofHeight} meter**.

[^brreg-stiftelsen-bryggen]: Enhetsregisteret: STIFTELSEN BRYGGEN (org.nr. 971481803)
[^brreg-bryggens-museum]: Enhetsregisteret: STIFTELSEN BRYGGENS MUSEUM (org.nr. 958945574)
[^kartverket-adresse-bredsgarden]: Kartverket Adresser: Bredsgården 6, 5003 Bergen
[^kartverket-hoyde-dtm]: Kartverket Høydedata (DTM1 terrenghøyde): Bredsgården 6, Bergen
[^kartverket-hoyde-dom]: Kartverket Høydedata (DOM1 overflatehøyde): Bredsgården 6, Bergen
`;

  await fs.mkdir(REFS_DIR, { recursive: true });
  await fs.writeFile(path.join(REFS_DIR, 'stiftelsen-bryggen-enhet-og-sted.md'), md, 'utf8');
  return { file: 'stiftelsen-bryggen-enhet-og-sted.md', dtmZ, domZ, roofHeight };
}

async function syncAll() {
  const now = new Date();
  const stale = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);
  const nowIso = now.toISOString();
  const staleIso = stale.toISOString();
  const r1 = await syncKulturminneloven(nowIso, staleIso);
  const r2 = await syncEntityAndSite(nowIso, staleIso);
  return { synced: [r1, r2] };
}

async function handleToolCall(name) {
  if (name === 'sync_bryggen_references') {
    return JSON.stringify(await syncAll(), null, 2);
  }
  throw new Error(`Unknown tool: ${name}`);
}

if (process.argv.includes('--sync')) {
  const result = await syncAll();
  console.log(JSON.stringify(result, null, 2));
  process.exit(0);
}

let useContentLengthFraming = false, rawBuffer = Buffer.alloc(0);
const sendRpc = (obj) => {
  const json = JSON.stringify(obj);
  process.stdout.write(useContentLengthFraming ? `Content-Length: ${Buffer.byteLength(json, 'utf8')}\r\n\r\n${json}` : `${json}\n`);
};
const dispatchRpc = async (msg) => {
  if (!msg || typeof msg !== 'object' || msg.id == null) return;
  const { id, method, params } = msg;
  try {
    if (method === 'initialize') return sendRpc({ jsonrpc: '2.0', id, result: { protocolVersion: String(params?.protocolVersion || '2024-11-05'), capabilities: { tools: {} }, serverInfo: SERVER_INFO } });
    if (method === 'ping') return sendRpc({ jsonrpc: '2.0', id, result: {} });
    if (method === 'tools/list') return sendRpc({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
    if (method === 'tools/call') return sendRpc({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: await handleToolCall(String(params?.name || ''), params?.arguments || {}) }] } });
    sendRpc({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
  } catch (err) {
    sendRpc({ jsonrpc: '2.0', id, error: { code: -32603, message: err?.message || String(err) } });
  }
};
process.stdin.on('data', (chunk) => {
  rawBuffer = Buffer.concat([rawBuffer, Buffer.from(chunk)]);
  while (rawBuffer.length > 0) {
    if (/^Content-Length:/i.test(rawBuffer.subarray(0, 64).toString('utf8'))) {
      useContentLengthFraming = true;
      const hdrEnd = rawBuffer.indexOf('\r\n\r\n');
      if (hdrEnd === -1) break;
      const lenMatch = rawBuffer.subarray(0, hdrEnd).toString('utf8').match(/Content-Length:\s*(\d+)/i);
      if (!lenMatch) { rawBuffer = rawBuffer.subarray(hdrEnd + 4); continue; }
      const total = hdrEnd + 4 + parseInt(lenMatch[1], 10);
      if (rawBuffer.length < total) break;
      const body = rawBuffer.subarray(hdrEnd + 4, total).toString('utf8');
      rawBuffer = rawBuffer.subarray(total);
      try { void dispatchRpc(JSON.parse(body)); } catch {}
    } else {
      const nl = rawBuffer.indexOf('\n');
      if (nl === -1) break;
      const line = rawBuffer.subarray(0, nl).toString('utf8').trim();
      rawBuffer = rawBuffer.subarray(nl + 1);
      if (line) { try { void dispatchRpc(JSON.parse(line)); } catch {} }
    }
  }
});
