#!/usr/bin/env node
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const REPO_ROOT = path.resolve(import.meta.dirname, '../../../..');
const CACHE_DIR = path.join(REPO_ROOT, '.cache', 'open-data');
const REFS_DIR = path.join(REPO_ROOT, 'workspace', 'bundle', 'references');

const LOVDATA_ARCHIVE_URL = 'https://api.lovdata.no/v1/publicData/get/gjeldende-lover.tar.bz2';
const BRREG_URL = 'https://data.brreg.no/enhetsregisteret/api/enheter/971481803';
const ADRESSE_URL = 'https://ws.geonorge.no/adresser/v1/sok?adressenavn=Bredsg%C3%A5rden&nummer=1&kommunenummer=4601&treffPerSide=1';

function stripHtml(html) {
  return html
    .replace(/<tr[^>]*>/gi, '\n| ')
    .replace(/<\/t[hd]>\s*<t[hd][^>]*>/gi, ' | ')
    .replace(/<\/tr>/gi, ' |')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<\/h[1-6]>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function ensureLovdataArchive() {
  await fs.mkdir(CACHE_DIR, { recursive: true });
  const archivePath = path.join(CACHE_DIR, 'gjeldende-lover.tar.bz2');
  const extractDir = path.join(CACHE_DIR, 'gjeldende-lover');
  if (!existsSync(archivePath)) {
    const res = await fetch(LOVDATA_ARCHIVE_URL);
    if (!res.ok) throw new Error(`Lovdata download failed: HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(archivePath, buf);
  }
  if (!existsSync(extractDir)) {
    await fs.mkdir(extractDir, { recursive: true });
    await execFileAsync('tar', ['-xf', archivePath, '-C', extractDir]);
  }
  return extractDir;
}

async function syncKulturminneloven() {
  const extractDir = await ensureLovdataArchive();
  const nlDir = path.join(extractDir, 'nl');
  const searchDir = existsSync(nlDir) ? nlDir : extractDir;
  const files = await fs.readdir(searchDir);
  let matchedFile = null;
  let matchedXml = null;
  let docTitle = null;

  for (const f of files) {
    if (!f.endsWith('.xml')) continue;
    const content = await fs.readFile(path.join(searchDir, f), 'utf8');
    const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
    if (titleMatch && /kulturminner/i.test(titleMatch[1]) && /lov om kulturminner/i.test(titleMatch[1])) {
      matchedFile = existsSync(nlDir) ? `nl/${f}` : f;
      matchedXml = content;
      docTitle = titleMatch[1].trim();
      break;
    }
  }
  if (!matchedFile || !matchedXml) {
    throw new Error('Could not locate Lov om kulturminner by <title> in Lovdata archive');
  }

  // Extract articles/sections matching key provisions (§ 1, § 2, § 3, § 4, § 15, § 15a, § 19, § 20, § 27)
  const targetSections = ['§ 1', '§ 2', '§ 3', '§ 4', '§ 8', '§ 15', '§ 15 a', '§ 19', '§ 20', '§ 27'];
  const articleRegex = /<article\b[^>]*class="legalArticle"[^>]*>[\s\S]*?<\/article>/gi;
  const articles = matchedXml.match(articleRegex) || [];
  if (articles.length === 0) {
    throw new Error(`0 <article class="legalArticle"> nodes matched in ${matchedFile}`);
  }

  const selected = [];
  let totalChars = 0;
  const MAX_CHARS = 7500;

  for (const art of articles) {
    const headingMatch = art.match(/<span[^>]*class="legalArticleValue"[^>]*>([\s\S]*?)<\/span>/i)
      || art.match(/<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>/i);
    const headingText = headingMatch ? stripHtml(headingMatch[1]).replace(/\s+/g, ' ').trim() : '';
    const isTarget = targetSections.some((sec) => {
      const escaped = sec.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`^${escaped}(?![-\\d])`, 'i').test(headingText);
    });
    if (!isTarget) continue;

    const clean = stripHtml(art);
    if (!clean) continue;
    if (totalChars + clean.length + 4 > MAX_CHARS) break;
    selected.push(`### ${headingText}\n\n${clean}`);
    totalChars += clean.length + 4;
  }

  if (selected.length === 0) {
    throw new Error(`0 target sections matched in ${matchedFile}`);
  }

  const now = new Date().toISOString();
  const staleAfter = new Date(Date.now() + 180 * 86400 * 1000).toISOString();
  const resourceUrl = `${LOVDATA_ARCHIVE_URL}#${matchedFile}`;

  const md = `---
type: Reference
title: "${docTitle.replace(/"/g, '\\"')}"
description: "Sentrale bestemmelser i lov om kulturminner (kulturminneloven) fra Lovdatas åpne datasett (NLOD 2.0)."
tags:
  - kulturminneloven
  - lovdata
  - kulturminnevern
  - fredning
status: stable
x-okstudio-license: "NLOD 2.0"
generated:
  by: "bryggen-open-data-sync/1.0"
  at: "${now}"
verified:
  - by: "bryggen-open-data-sync/1.0"
    at: "${now}"
stale_after: "${staleAfter}"
sources:
  - id: lovdata-kulturminneloven
    resource: "${resourceUrl}"
    title: "${docTitle.replace(/"/g, '\\"')} (Lovdata NLOD 2.0)"
    mime_type: "application/xml"
    retrieved_at: "${now}"
---

# ${docTitle}

Kilde: Lovdata åpne data (NLOD 2.0), arkivfil \`${matchedFile}\`[^lovdata-kulturminneloven].

## Authoritative Content

${selected.join('\n\n')}

[^lovdata-kulturminneloven]: ${docTitle} (Lovdata NLOD 2.0)
`;

  await fs.mkdir(REFS_DIR, { recursive: true });
  await fs.writeFile(path.join(REFS_DIR, 'kulturminneloven.md'), md, 'utf8');
  return { file: 'kulturminneloven.md', matchedFile, sections: selected.length, chars: md.length };
}

async function syncStiftelsenBryggenSite() {
  const brregRes = await fetch(BRREG_URL);
  if (!brregRes.ok) throw new Error(`Brreg fetch failed: HTTP ${brregRes.status}`);
  const brreg = await brregRes.json();

  const adrRes = await fetch(ADRESSE_URL);
  if (!adrRes.ok) throw new Error(`Geonorge Adresse fetch failed: HTTP ${adrRes.status}`);
  const adrJson = await adrRes.json();
  const adr = adrJson?.adresser?.[0];
  if (!adr?.representasjonspunkt) throw new Error('No Bredsgården 1 address returned from Geonorge');

  const { lat, lon } = adr.representasjonspunkt;
  const dtmUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=${lat}&ost=${lon}`;
  const domUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=${lat}&ost=${lon}`;

  const [dtmRes, domRes] = await Promise.all([fetch(dtmUrl), fetch(domUrl)]);
  if (!dtmRes.ok) throw new Error(`Hoydedata DTM1 failed: HTTP ${dtmRes.status}`);
  if (!domRes.ok) throw new Error(`Hoydedata DOM1 failed: HTTP ${domRes.status}`);

  const dtmJson = await dtmRes.json();
  const domJson = await domRes.json();
  const dtmPt = dtmJson?.punkter?.[0];
  const domPt = domJson?.punkter?.[0];

  if (typeof dtmPt?.z !== 'number' || typeof domPt?.z !== 'number') {
    throw new Error('Missing numeric z elevation in DTM1 or DOM1 response');
  }
  if (Math.abs(domPt.z - dtmPt.z) < 0.01) {
    throw new Error(`DOM1 (${domPt.z}) and DTM1 (${dtmPt.z}) did not differ!`);
  }
  const roofHeight = (domPt.z - dtmPt.z).toFixed(2);

  const now = new Date().toISOString();
  const staleAfter = new Date(Date.now() + 90 * 86400 * 1000).toISOString();

  const md = `---
type: Reference
title: "Stiftelsen Bryggen — Enhetsregisteret og stedsdata (Bredsgården, Bergen)"
description: "Offisielle enhetsdata fra Brønnøysundregistrene samt adresse- og høydedata (DTM1/DOM1) fra Kartverket for Stiftelsen Bryggen og Bredsgården på Bryggen i Bergen."
tags:
  - stiftelsen-bryggen
  - brreg
  - kartverket
  - bergen
status: stable
x-okstudio-license: "NLOD 2.0 / CC BY 4.0 (Kartverket)"
generated:
  by: "bryggen-open-data-sync/1.0"
  at: "${now}"
verified:
  - by: "bryggen-open-data-sync/1.0"
    at: "${now}"
stale_after: "${staleAfter}"
sources:
  - id: brreg-stiftelsen-bryggen
    resource: "${BRREG_URL}"
    title: "Brønnøysundregistrene — Enhetsregisteret: Stiftelsen Bryggen (org.nr. 971 481 803)"
    mime_type: "application/json"
    retrieved_at: "${now}"
  - id: kartverket-adresse-bredsgarden
    resource: "${ADRESSE_URL}"
    title: "Kartverket Geonorge Adresse-API — Bredsgården 1, Bergen (gnr. 167 / bnr. 1627)"
    mime_type: "application/json"
    retrieved_at: "${now}"
  - id: kartverket-hoydedata-dtm1
    resource: "${dtmUrl}"
    title: "Kartverket Høydedata API (DTM1 terrengmodell) — Bredsgården 1, Bergen"
    mime_type: "application/json"
    retrieved_at: "${now}"
  - id: kartverket-hoydedata-dom1
    resource: "${domUrl}"
    title: "Kartverket Høydedata API (DOM1 overflatemodell) — Bredsgården 1, Bergen"
    mime_type: "application/json"
    retrieved_at: "${now}"
---

# Stiftelsen Bryggen — Enhetsregisteret og stedsdata

## Enhetsregisteret (Brønnøysundregistrene)

- **Navn:** ${brreg.navn}[^brreg-stiftelsen-bryggen]
- **Organisasjonsnummer:** ${brreg.organisasjonsnummer}[^brreg-stiftelsen-bryggen]
- **Organisasjonsform:** ${brreg.organisasjonsform?.beskrivelse || 'Stiftelse'} (${brreg.organisasjonsform?.kode || 'STI'})[^brreg-stiftelsen-bryggen]
- **Stiftelsesdato:** ${brreg.stiftelsesdato} (registrert i Enhetsregisteret ${brreg.registreringsdatoEnhetsregisteret})[^brreg-stiftelsen-bryggen]
- **Aktivitet / formål:** ${(brreg.aktivitet || []).join(' ')}[^brreg-stiftelsen-bryggen]
- **Næringskode:** ${brreg.naeringskode1?.kode} — ${brreg.naeringskode1?.beskrivelse}[^brreg-stiftelsen-bryggen]
- **Antall ansatte:** ${brreg.antallAnsatte} (registrert ${brreg.registreringsdatoAntallAnsatteEnhetsregisteret})[^brreg-stiftelsen-bryggen]
- **Forretningsadresse:** ${(brreg.forretningsadresse?.adresse || []).join(', ')}, ${brreg.forretningsadresse?.postnummer} ${brreg.forretningsadresse?.poststed} (kommunenummer ${brreg.forretningsadresse?.kommunenummer})[^brreg-stiftelsen-bryggen]
- **Postadresse:** ${(brreg.postadresse?.adresse || []).join(', ')}, ${brreg.postadresse?.postnummer} ${brreg.postadresse?.poststed}[^brreg-stiftelsen-bryggen]
- **Siste innsendte årsregnskap:** ${brreg.sisteInnsendteAarsregnskap}[^brreg-stiftelsen-bryggen]

## Steds-, matrikkel- og høydedata (Kartverket Geonorge)

- **Adresse:** ${adr.adressetekst}, ${adr.postnummer} ${adr.poststed} (Bergen kommune, ${adr.kommunenummer})[^kartverket-adresse-bredsgarden]
- **Matrikkel:** Gårdsnummer ${adr.gardsnummer}, bruksnummer ${adr.bruksnummer}[^kartverket-adresse-bredsgarden]
- **Koordinater (EPSG:4258):** ${lat.toFixed(6)}° N, ${lon.toFixed(6)}° Ø[^kartverket-adresse-bredsgarden]
- **Terrenghøyde (DTM1):** ${dtmPt.z.toFixed(2)} moh. (terrengtype: ${dtmPt.terreng || 'ukjent'}, datakilde: ${dtmPt.datakilde})[^kartverket-hoydedata-dtm1]
- **Overflatehøyde (DOM1):** ${domPt.z.toFixed(2)} moh. (datakilde: ${domPt.datakilde})[^kartverket-hoydedata-dom1]
- **Beregnet bygnings-/takhøyde (DOM1 − DTM1):** ca. ${roofHeight} m over terreng ved Bredsgården 1[^kartverket-hoydedata-dtm1][^kartverket-hoydedata-dom1]

[^brreg-stiftelsen-bryggen]: Brønnøysundregistrene — Enhetsregisteret: Stiftelsen Bryggen (org.nr. 971 481 803)
[^kartverket-adresse-bredsgarden]: Kartverket Geonorge Adresse-API — Bredsgården 1, Bergen (gnr. 167 / bnr. 1627)
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata API (DTM1 terrengmodell) — Bredsgården 1, Bergen
[^kartverket-hoydedata-dom1]: Kartverket Høydedata API (DOM1 overflatemodell) — Bredsgården 1, Bergen
`;

  await fs.mkdir(REFS_DIR, { recursive: true });
  await fs.writeFile(path.join(REFS_DIR, 'stiftelsen-bryggen-site.md'), md, 'utf8');
  return { file: 'stiftelsen-bryggen-site.md', dtm: dtmPt.z, dom: domPt.z, roofHeight };
}

async function syncAll() {
  const r1 = await syncKulturminneloven();
  const r2 = await syncStiftelsenBryggenSite();
  console.error(JSON.stringify({ ok: true, results: [r1, r2] }, null, 2));
}

if (process.argv.includes('--sync')) {
  await syncAll();
  process.exit(0);
}

const SERVER_INFO = { name: 'bryggen-open-data', version: '1.0.0' };
const TOOLS = [
  {
    name: 'sync_bryggen_open_data',
    description: 'Sync Lovdata Kulturminneloven + Brreg Stiftelsen Bryggen + Kartverket Geonorge DTM/DOM into workspace/bundle/references/.',
    inputSchema: { type: 'object', properties: {} }
  }
];

async function handleToolCall(name) {
  if (name === 'sync_bryggen_open_data') {
    const r1 = await syncKulturminneloven();
    const r2 = await syncStiftelsenBryggenSite();
    return JSON.stringify({ ok: true, results: [r1, r2] }, null, 2);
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
