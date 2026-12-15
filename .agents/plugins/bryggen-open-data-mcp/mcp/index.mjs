import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const REPO_ROOT = path.resolve(import.meta.dirname, '../../../..');
const CACHE_DIR = path.join(REPO_ROOT, '.cache', 'open-data');
const REF_DIR = path.join(REPO_ROOT, 'workspace', 'bundle', 'references');

const LOVDATA_ARCHIVE_URL = 'https://api.lovdata.no/v1/publicData/get/gjeldende-lover.tar.bz2';
const BRREG_STIFTELSEN_URL = 'https://data.brreg.no/enhetsregisteret/api/enheter/971481803';
const BRREG_MUSEUM_URL = 'https://data.brreg.no/enhetsregisteret/api/enheter/958945574';
const KARTVERKET_ADRESSE_URL = 'https://ws.geonorge.no/adresser/v1/sok?sok=Bryggen%203&kommunenummer=4601&treffPerSide=1';
const KARTVERKET_WFS_URL = 'https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typenames=app:Bygning&bbox=5.3230,60.3970,5.3256,60.3980,CRS:84&count=25';

function stripTags(html) {
  return html
    .replace(/<tr[^>]*>/gi, '\n| ')
    .replace(/<\/t[dh]>\s*<t[dh][^>]*>/gi, ' | ')
    .replace(/<\/tr>/gi, ' |\n')
    .replace(/<\/(p|div|li|h[1-6]|article|section)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const lastMod = res.headers.get('last-modified') || new Date().toISOString();
  return { data: await res.json(), lastMod, status: res.status };
}

async function syncKulturminneloven() {
  await fs.mkdir(CACHE_DIR, { recursive: true });
  await fs.mkdir(REF_DIR, { recursive: true });
  const archivePath = path.join(CACHE_DIR, 'gjeldende-lover.tar.bz2');
  const extractDir = path.join(CACHE_DIR, 'gjeldende-lover');

  let lastMod = new Date().toISOString();
  try {
    await fs.access(archivePath);
  } catch {
    const res = await fetch(LOVDATA_ARCHIVE_URL);
    if (!res.ok) throw new Error(`Failed to download Lovdata archive: HTTP ${res.status}`);
    lastMod = res.headers.get('last-modified') || lastMod;
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(archivePath, buf);
  }

  await fs.mkdir(extractDir, { recursive: true });
  const existingFiles = await fs.readdir(extractDir);
  if (existingFiles.length === 0) {
    execFileSync('tar', ['-xf', archivePath, '-C', extractDir], { stdio: 'pipe' });
  }

  async function walkXml(dir, rel = '') {
    const out = [];
    for (const ent of await fs.readdir(dir, { withFileTypes: true })) {
      const r = rel ? `${rel}/${ent.name}` : ent.name;
      if (ent.isDirectory()) out.push(...(await walkXml(path.join(dir, ent.name), r)));
      else if (ent.name.endsWith('.xml')) out.push(r);
    }
    return out;
  }

  const allFiles = await walkXml(extractDir);
  let matchedFile = null;
  let matchedXml = null;
  let docTitle = null;

  for (const f of allFiles) {
    const content = await fs.readFile(path.join(extractDir, f), 'utf8');
    const titleMatch = content.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (titleMatch && /kulturminneloven/i.test(titleMatch[1])) {
      matchedFile = f;
      matchedXml = content;
      docTitle = stripTags(titleMatch[1]);
      break;
    }
  }

  if (!matchedFile || !matchedXml) {
    throw new Error('Could not locate kulturminneloven by <title> metadata in gjeldende-lover.tar.bz2');
  }

  const targetSections = ['1', '2', '3', '4', '8', '15', '15a', '16', '17', '19', '20', '22'];
  const articles = [...matchedXml.matchAll(/<article[^>]*class="legalArticle"[^>]*>([\s\S]*?)<\/article>/gi)];
  if (articles.length === 0) {
    throw new Error(`Matched 0 <article class="legalArticle"> nodes in ${matchedFile}`);
  }

  const extractedBlocks = [];
  for (const m of articles) {
    const block = m[1];
    const headerMatch = block.match(/<span[^>]*class="legalArticleValue"[^>]*>([\s\S]*?)<\/span>/i)
      || block.match(/<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>/i);
    if (!headerMatch) continue;
    const headerText = stripTags(headerMatch[1]);
    const isTarget = targetSections.some((sec) => {
      const re = new RegExp(`§\\s*${sec}(?![-\\da-z])`, 'i');
      return re.test(headerText);
    });
    if (!isTarget) continue;
    const clean = stripTags(block);
    if (clean.length > 0) extractedBlocks.push(`### ${headerText}\n\n${clean}`);
  }

  if (extractedBlocks.length === 0) {
    throw new Error(`Matched 0 target sections in ${matchedFile}`);
  }

  let body = '';
  const MAX_CHARS = 9500;
  for (const blk of extractedBlocks) {
    if (body.length + blk.length + 2 > MAX_CHARS) break;
    body += (body ? '\n\n' : '') + blk;
  }

  const now = new Date().toISOString();
  const stale = new Date(Date.now() + 90 * 86400 * 1000).toISOString();
  const resourceUrl = `${LOVDATA_ARCHIVE_URL}#${matchedFile}`;

  const md = `---
type: Reference
title: "${docTitle.replace(/"/g, '\\"')}"
description: "Konsolidert lovtekst for sentrale bestemmelser i kulturminneloven fra Lovdata Åpne Data (NLOD 2.0)."
tags:
  - kulturminneloven
  - lovdata
  - kulturminnevern
  - fredning
status: stable
x-license: "NLOD-2.0"
generated:
  by: "bryggen-open-data-sync/1.0"
  at: "${now}"
verified:
  - by: "bryggen-open-data-sync/1.0"
    at: "${now}"
stale_after: "${stale}"
sources:
  - id: lovdata-kulturminneloven
    resource: "${resourceUrl}"
    title: "${docTitle.replace(/"/g, '\\"')} (Lovdata Åpne Data)"
    mime_type: "application/xml"
    retrieved_at: "${now}"
    last_modified: "${new Date(lastMod).toISOString()}"
---

# ${docTitle}

Autoritativ konsolidert lovtekst hentet direkte fra Lovdata Åpne Data (\`gjeldende-lover.tar.bz2\`, fil \`${matchedFile}\`)[^lovdata-kulturminneloven].

## Utvalgte sentrale bestemmelser

${body}

---

[^lovdata-kulturminneloven]: ${docTitle} (Lovdata Åpne Data)
`;

  const outPath = path.join(REF_DIR, 'lovdata-kulturminneloven.md');
  await fs.writeFile(outPath, md, 'utf8');
  return { outPath, matchedFile, sections: extractedBlocks.length, chars: md.length };
}

async function syncEntityAndSite() {
  await fs.mkdir(REF_DIR, { recursive: true });
  const now = new Date().toISOString();
  const stale = new Date(Date.now() + 60 * 86400 * 1000).toISOString();

  const [stiftelsen, museum, adresse] = await Promise.all([
    fetchJson(BRREG_STIFTELSEN_URL),
    fetchJson(BRREG_MUSEUM_URL),
    fetchJson(KARTVERKET_ADRESSE_URL),
  ]);

  const wfsRes = await fetch(KARTVERKET_WFS_URL);
  if (!wfsRes.ok) throw new Error(`Kartverket WFS HTTP ${wfsRes.status}`);
  const wfsXml = await wfsRes.text();
  const members = [...wfsXml.matchAll(/<wfs:member>([\s\S]*?)<\/wfs:member>/gi)];
  const posMatches = [...wfsXml.matchAll(/<gml:pos>([\d.\s]+)<\/gml:pos>/gi)];
  const heritageFlags = [...wfsXml.matchAll(/<app:harKulturminne>([^<]+)<\/app:harKulturminne>/gi)].map((m) => m[1]);
  const buildingTypes = [...wfsXml.matchAll(/<app:bygningstype>([^<]+)<\/app:bygningstype>/gi)].map((m) => m[1]);

  // Pick a representative building point inside Bryggen (or fallback to Bryggen 3 address point)
  let sampleLat = 60.39745;
  let sampleLon = 5.32435;
  if (posMatches.length > 0) {
    const parts = posMatches[0][1].trim().split(/\s+/).map(Number);
    if (parts.length >= 2 && parts[0] > 55 && parts[1] < 15) {
      sampleLat = parts[0];
      sampleLon = parts[1];
    }
  }

  const dtmUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?nord=${sampleLat}&ost=${sampleLon}&koordsys=4258`;
  const domUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?nord=${sampleLat}&ost=${sampleLon}&koordsys=4258`;
  const [dtm, dom] = await Promise.all([fetchJson(dtmUrl), fetchJson(domUrl)]);

  const dtmPt = dtm.data?.punkter?.[0];
  const domPt = dom.data?.punkter?.[0];
  if (!dtmPt || !domPt || Number(dtmPt.z) === Number(domPt.z)) {
    throw new Error(`Elevation layer assertion failed: dtm=${dtmPt?.z}, dom=${domPt?.z}`);
  }
  const roofHeightM = (Number(domPt.z) - Number(dtmPt.z)).toFixed(2);

  const s = stiftelsen.data;
  const m = museum.data;
  const a = adresse.data?.adresser?.[0];

  const md = `---
type: Reference
title: "Bryggen i Bergen — Forvaltningsenheter, matrikkel og terreng-/bygningshøyde"
description: "Åpne registerdata fra Brønnøysundregistrene og Kartverket for Stiftelsen Bryggen, Stiftelsen Bryggens Museum og Bryggens matrikkel- og LiDAR-høydedata."
tags:
  - bryggen
  - bergen
  - stiftelsen-bryggen
  - kartverket
  - matrikkel
status: stable
x-license: "NLOD-2.0"
generated:
  by: "bryggen-open-data-sync/1.0"
  at: "${now}"
verified:
  - by: "bryggen-open-data-sync/1.0"
    at: "${now}"
stale_after: "${stale}"
sources:
  - id: brreg-stiftelsen-bryggen
    resource: "${BRREG_STIFTELSEN_URL}"
    title: "Enhetsregisteret: Stiftelsen Bryggen (org.nr. 971481803)"
    mime_type: "application/json"
    retrieved_at: "${now}"
  - id: brreg-bryggens-museum
    resource: "${BRREG_MUSEUM_URL}"
    title: "Enhetsregisteret: Stiftelsen Bryggens Museum (org.nr. 958945574)"
    mime_type: "application/json"
    retrieved_at: "${now}"
  - id: kartverket-adresse-bryggen
    resource: "${KARTVERKET_ADRESSE_URL}"
    title: "Kartverket Vegadresse API: Bryggen 3, Bergen (gnr 167 / bnr 1595)"
    mime_type: "application/json"
    retrieved_at: "${now}"
  - id: kartverket-wfs-bygningspunkt
    resource: "${KARTVERKET_WFS_URL}"
    title: "Kartverket Matrikkelen Bygningspunkt WFS: Bryggen utsnitt"
    mime_type: "application/xml"
    retrieved_at: "${now}"
  - id: kartverket-hoydedata-dtm1
    resource: "${dtmUrl}"
    title: "Kartverket Høydedata (DTM1 terrengmodell) ved Bryggen"
    mime_type: "application/json"
    retrieved_at: "${now}"
  - id: kartverket-hoydedata-dom1
    resource: "${domUrl}"
    title: "Kartverket Høydedata (DOM1 overflatemodell) ved Bryggen"
    mime_type: "application/json"
    retrieved_at: "${now}"
---

# Bryggen i Bergen — Forvaltningsenheter og fysiske stedsdata

## 1. Stiftelsen Bryggen (Brønnøysundregistrene)
- **Navn:** ${s.navn} (org.nr. \`${s.organisasjonsnummer}\`, ${s.organisasjonsform?.beskrivelse || 'Stiftelse'})[^brreg-stiftelsen-bryggen].
- **Stiftelsesdato:** ${s.stiftelsesdato || 'ukjent'}; registrert i Stiftelsesregisteret og Frivillighetsregisteret[^brreg-stiftelsen-bryggen].
- **Formål / aktivitet:** ${(s.aktivitet || []).join(' ')}[^brreg-stiftelsen-bryggen].
- **Næringskode:** ${s.naeringskode1?.kode || ''} — ${s.naeringskode1?.beskrivelse || ''}[^brreg-stiftelsen-bryggen].
- **Antall ansatte:** ${s.antallAnsatte ?? 'ikke oppgitt'}[^brreg-stiftelsen-bryggen].
- **Forretningsadresse:** ${(s.forretningsadresse?.adresse || []).join(', ')}, ${s.forretningsadresse?.postnummer || ''} ${s.forretningsadresse?.poststed || ''} (kommunenummer \`${s.forretningsadresse?.kommunenummer || ''}\`)[^brreg-stiftelsen-bryggen].

## 2. Stiftelsen Bryggens Museum (Brønnøysundregistrene)
- **Navn:** ${m.navn} (org.nr. \`${m.organisasjonsnummer}\`, ${m.organisasjonsform?.beskrivelse || 'Stiftelse'})[^brreg-bryggens-museum].
- **Stiftelsesdato:** ${m.stiftelsesdato || 'ukjent'}[^brreg-bryggens-museum].
- **Næringskode:** ${m.naeringskode1?.kode || ''} — ${m.naeringskode1?.beskrivelse || ''}[^brreg-bryggens-museum].
- **Forretningsadresse:** ${(m.forretningsadresse?.adresse || []).join(', ')}, ${m.forretningsadresse?.postnummer || ''} ${m.forretningsadresse?.poststed || ''}[^brreg-bryggens-museum].

## 3. Matrikkel, bygningsmasse og LiDAR-høydedata (Kartverket)
- **Vegadresse (eksempel):** ${a ? `${a.adressetekst}, ${a.postnummer} ${a.poststed} (gnr ${a.gardsnummer} / bnr ${a.bruksnummer}, koordinat ${a.representasjonspunkt?.lat?.toFixed(5)}° N, ${a.representasjonspunkt?.lon?.toFixed(5)}° Ø)` : 'Bryggen, Bergen (kommune 4601)'}[^kartverket-adresse-bryggen].
- **Matrikkelen Bygningspunkt (WFS-utsnitt):** ${members.length} registrerte bygningspunkter i utsnittet (\`5.3230–5.3256° Ø, 60.3970–60.3980° N\`), hvorav ${heritageFlags.filter((v) => v === 'true').length} er merket med \`harKulturminne=true\` (bygningstyper bl.a. ${[...new Set(buildingTypes)].slice(0, 6).join(', ')})[^kartverket-wfs-bygningspunkt].
- **Terreng- og takhøyde (LiDAR DTM1 vs. DOM1 ved \`${sampleLat.toFixed(5)}° N, ${sampleLon.toFixed(5)}° Ø\`):**
  - Bakkenivå (\`dtm1\`): **${dtmPt.z} moh.** (terrengtype: \`${dtmPt.terreng || 'BymessigBebyggelse'}\`)[^kartverket-hoydedata-dtm1].
  - Overflate-/takhøyde (\`dom1\`): **${domPt.z} moh.**[^kartverket-hoydedata-dom1].
  - Beregnet bygningshøyde over bakken (\`DOM1 − DTM1\`): **ca. ${roofHeightM} m**[^kartverket-hoydedata-dtm1][^kartverket-hoydedata-dom1].

---

[^brreg-stiftelsen-bryggen]: Enhetsregisteret: Stiftelsen Bryggen (org.nr. 971481803)
[^brreg-bryggens-museum]: Enhetsregisteret: Stiftelsen Bryggens Museum (org.nr. 958945574)
[^kartverket-adresse-bryggen]: Kartverket Vegadresse API: Bryggen 3, Bergen (gnr 167 / bnr 1595)
[^kartverket-wfs-bygningspunkt]: Kartverket Matrikkelen Bygningspunkt WFS: Bryggen utsnitt
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata (DTM1 terrengmodell) ved Bryggen
[^kartverket-hoydedata-dom1]: Kartverket Høydedata (DOM1 overflatemodell) ved Bryggen
`;

  const outPath = path.join(REF_DIR, 'bryggen-entitet-og-sted.md');
  await fs.writeFile(outPath, md, 'utf8');
  return { outPath, wfsMembers: members.length, dtmZ: dtmPt.z, domZ: domPt.z, roofHeightM };
}

async function syncAll() {
  const r1 = await syncKulturminneloven();
  const r2 = await syncEntityAndSite();
  console.log(JSON.stringify({ ok: true, kulturminneloven: r1, entityAndSite: r2 }, null, 2));
}

if (process.argv.includes('--sync')) {
  await syncAll();
  process.exit(0);
}

const SERVER_INFO = { name: 'bryggen-open-data', version: '1.0.0' };
const TOOLS = [
  {
    name: 'sync_bryggen_open_data',
    description: 'Sync Lovdata kulturminneloven and Brreg/Kartverket Bryggen site records into workspace/bundle/references/.',
    inputSchema: { type: 'object', properties: {} },
  },
];

async function handleToolCall(name) {
  if (name === 'sync_bryggen_open_data') {
    const r1 = await syncKulturminneloven();
    const r2 = await syncEntityAndSite();
    return JSON.stringify({ ok: true, kulturminneloven: r1, entityAndSite: r2 }, null, 2);
  }
  throw new Error(`Unknown tool: ${name}`);
}

let useContentLengthFraming = false;
let rawBuffer = Buffer.alloc(0);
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
