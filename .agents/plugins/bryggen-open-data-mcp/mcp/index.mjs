#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const REPO_ROOT = path.resolve(import.meta.dirname, '../../../..');
const CACHE_DIR = path.join(REPO_ROOT, '.cache', 'open-data');
const REFS_DIR = path.join(REPO_ROOT, 'workspace', 'bundle', 'references');

const SERVER_INFO = { name: 'bryggen-open-data', version: '1.0.0' };
const TOOLS = [
  {
    name: 'sync_bryggen_references',
    description: 'Sync Kulturminneloven (Lovdata NLOD 2.0) and Stiftelsen Bryggen + Kartverket site data into workspace/bundle/references/*.md.',
    inputSchema: { type: 'object', properties: {} },
  },
];

function stripXml(s) {
  return String(s || '')
    .replace(/<tr[^>]*>/gi, '\n| ')
    .replace(/<\/t[hd]>\s*<t[hd][^>]*>/gi, ' | ')
    .replace(/<\/tr>/gi, ' |')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|h[1-6]|li|article|section)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function syncKulturminneloven(nowIso, staleIso) {
  await fs.mkdir(CACHE_DIR, { recursive: true });
  const archiveUrl = 'https://api.lovdata.no/v1/publicData/get/gjeldende-lover.tar.bz2';
  const archivePath = path.join(CACHE_DIR, 'gjeldende-lover.tar.bz2');
  const extractDir = path.join(CACHE_DIR, 'gjeldende-lover');

  try {
    await fs.access(archivePath);
  } catch {
    const res = await fetch(archiveUrl);
    if (!res.ok) throw new Error(`Lovdata download failed: HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(archivePath, buf);
  }

  await fs.mkdir(extractDir, { recursive: true });
  const existing = await fs.readdir(extractDir);
  if (existing.length === 0) {
    await execFileAsync('tar', ['-xf', archivePath, '-C', extractDir]);
  }

  // Locate Kulturminneloven by <title> metadata (never guess filename)
  const walkXml = async (dir, prefix = '') => {
    const out = [];
    for (const ent of await fs.readdir(dir, { withFileTypes: true })) {
      const rel = prefix ? `${prefix}/${ent.name}` : ent.name;
      if (ent.isDirectory()) out.push(...await walkXml(path.join(dir, ent.name), rel));
      else if (ent.name.endsWith('.xml')) out.push(rel);
    }
    return out;
  };
  const files = await walkXml(extractDir);
  let matchedFile = null;
  let matchedXml = '';
  let docTitle = '';
  for (const f of files) {
    const content = await fs.readFile(path.join(extractDir, f), 'utf8');
    const titleMatch = content.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (titleMatch && /lov om kulturminner/i.test(titleMatch[1])) {
      matchedFile = f;
      matchedXml = content;
      docTitle = stripXml(titleMatch[1]);
      break;
    }
  }
  if (!matchedFile) throw new Error('Kulturminneloven not found in Lovdata archive by <title> metadata');

  // Extract key paragraphs (§ 1, § 2, § 3, § 4, § 8, § 15, § 15a, § 19, § 20, § 28)
  const articleRegex = /<article[^>]*class="legalArticle"[^>]*>([\s\S]*?)<\/article>/gi;
  const targetSections = new Set(['1', '2', '3', '4', '8', '15', '15a', '19', '20', '28']);
  const extracted = [];
  let m;
  while ((m = articleRegex.exec(matchedXml)) !== null) {
    const block = m[1];
    const numMatch = block.match(/§\s*(\d+[a-z]?)\b/i);
    if (numMatch && targetSections.has(numMatch[1].toLowerCase())) {
      extracted.push(stripXml(block));
    }
  }
  if (extracted.length === 0) {
    throw new Error('Zero legalArticle sections matched in Kulturminneloven XML');
  }

  let body = extracted.join('\n\n---\n\n');
  if (body.length > 9500) {
    const parts = [];
    let len = 0;
    for (const sec of extracted) {
      if (len + sec.length + 10 > 9500) break;
      parts.push(sec);
      len += sec.length + 10;
    }
    body = parts.join('\n\n---\n\n');
  }

  const sourceUri = `${archiveUrl}#${matchedFile}`;
  const md = `---
type: Reference
title: "${docTitle.replace(/"/g, '\\"')}"
description: "Sentrale bestemmelser fra kulturminneloven (formål, automatisk fredning, vedtaksfredning, kulturmiljøer og forvaltning) hentet fra Lovdatas åpne datasett."
tags: [kulturminneloven, lovdata, fredning, kulturminner, verdensarv]
status: stable
x-license: "NLOD 2.0"
generated:
  by: "bryggen-open-data-sync/1.0"
  at: "${nowIso}"
verified:
  - by: "bryggen-open-data-sync/1.0"
    at: "${nowIso}"
stale_after: "${staleIso}"
sources:
  - id: lovdata-kulturminneloven
    resource: "${sourceUri}"
    title: "${docTitle.replace(/"/g, '\\"')} (Lovdata Open Data)"
    mime_type: "application/xml"
    retrieved_at: "${nowIso}"
---

# ${docTitle}

Kilde: Lovdata Open Data (NLOD 2.0)[^lovdata-kulturminneloven].

## Authoritative Content

${body}

[^lovdata-kulturminneloven]: ${docTitle} (Lovdata Open Data)
`;
  await fs.writeFile(path.join(REFS_DIR, 'lovdata-kulturminneloven.md'), md, 'utf8');
  return { file: 'lovdata-kulturminneloven.md', sections: extracted.length, matchedFile };
}

async function syncStiftelsenBryggenAndSite(nowIso, staleIso) {
  const brregUrl = 'https://data.brreg.no/enhetsregisteret/api/enheter/971481803';
  const brregRes = await fetch(brregUrl);
  if (!brregRes.ok) throw new Error(`Brreg fetch failed: HTTP ${brregRes.status}`);
  const org = await brregRes.json();

  const addrUrl = 'https://ws.geonorge.no/adresser/v1/sok?sok=Bryggen&kommunenummer=4601&treffPerSide=5';
  const addrRes = await fetch(addrUrl);
  if (!addrRes.ok) throw new Error(`Kartverket address fetch failed: HTTP ${addrRes.status}`);
  const addrJson = await addrRes.json();
  const addr = addrJson.adresser?.[0];
  if (!addr) throw new Error('No Kartverket address returned for Bryggen, Bergen');

  const lat = addr.representasjonspunkt.lat;
  const lon = addr.representasjonspunkt.lon;

  // Query Kartverket Matrikkelen Bygningspunkt WFS around Bryggen
  const d = 0.0012;
  const wfsUrl = `https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typenames=app:Bygning&count=15&bbox=${(lon - d).toFixed(5)},${(lat - d).toFixed(5)},${(lon + d).toFixed(5)},${(lat + d).toFixed(5)},CRS:84`;
  let wfsCount = 0;
  let sampleLat = lat;
  let sampleLon = lon;
  let sampleBygningNr = null;
  let wfsOk = false;
  try {
    const wfsRes = await fetch(wfsUrl);
    if (wfsRes.ok) {
      const xml = await wfsRes.text();
      const members = xml.match(/<wfs:member>[\s\S]*?<\/wfs:member>/g) || [];
      wfsCount = members.length;
      wfsOk = wfsCount > 0;
      for (const mem of members) {
        const pos = mem.match(/<gml:pos[^>]*>([\d.]+)\s+([\d.]+)<\/gml:pos>/);
        const bnr = mem.match(/<app:bygningsnummer>(\d+)<\/app:bygningsnummer>/);
        if (pos) {
          sampleLat = parseFloat(pos[1]);
          sampleLon = parseFloat(pos[2]);
          sampleBygningNr = bnr ? bnr[1] : null;
          break;
        }
      }
    }
  } catch {
    wfsOk = false;
  }

  // Paired DTM (terrain) + DOM (surface) at building point
  const dtmUrl = `https://ws.geonorge.no/hoydedata/v1/punkt?nord=${sampleLat}&ost=${sampleLon}&koordsys=4258`;
  const domUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?nord=${sampleLat}&ost=${sampleLon}&koordsys=4258`;
  const [dtmRes, domRes] = await Promise.all([fetch(dtmUrl), fetch(domUrl)]);
  if (!dtmRes.ok || !domRes.ok) throw new Error(`Kartverket Hoydedata failed: DTM=${dtmRes.status}, DOM=${domRes.status}`);
  const dtmJson = await dtmRes.json();
  const domJson = await domRes.json();
  const dtmZ = dtmJson.punkter?.[0]?.z;
  const dtmTerrain = dtmJson.punkter?.[0]?.terreng || 'Ukjent';
  const domZ = domJson.punkter?.[0]?.z;
  const roofHeight = typeof dtmZ === 'number' && typeof domZ === 'number' ? +(domZ - dtmZ).toFixed(2) : null;

  const sources = [
    { id: 'brreg-stiftelsen-bryggen', resource: brregUrl, title: 'Brønnøysundregistrene — Enhetsregisteret: Stiftelsen Bryggen (971 481 803)', mime_type: 'application/json' },
    { id: 'kartverket-adresse-bryggen', resource: addrUrl, title: 'Kartverket Adresse-API — Bryggen, Bergen (4601)', mime_type: 'application/json' },
    { id: 'kartverket-hoydedata-dtm', resource: dtmUrl, title: 'Kartverket Høydedata DTM1 — Terrenghøyde Bryggen, Bergen', mime_type: 'application/json' },
    { id: 'kartverket-hoydedata-dom', resource: domUrl, title: 'Kartverket Høydedata DOM1 — Overflatehøyde Bryggen, Bergen', mime_type: 'application/json' },
  ];
  if (wfsOk) {
    sources.push({ id: 'kartverket-matrikkelen-bygningspunkt', resource: wfsUrl, title: 'Kartverket Matrikkelen Bygningspunkt WFS — Bryggen, Bergen', mime_type: 'application/xml' });
  }

  const sourcesYaml = sources.map((s) => `  - id: ${s.id}
    resource: "${s.resource}"
    title: "${s.title}"
    mime_type: "${s.mime_type}"
    retrieved_at: "${nowIso}"`).join('\n');

  const footnotes = sources.map((s) => `[^${s.id}]: ${s.title}`).join('\n');

  const md = `---
type: Reference
title: "Stiftelsen Bryggen og fysiske matrikkel-/høydedata for Bryggen i Bergen"
description: "Offisielle enhetsdata for Stiftelsen Bryggen fra Brønnøysundregistrene kombinert med åpne matrikkel-, adresse- og LiDAR-høydedata fra Kartverket."
tags: [stiftelsen-bryggen, brreg, kartverket, matrikkel, bergen]
status: stable
x-license: "NLOD 2.0 / CC BY 4.0"
generated:
  by: "bryggen-open-data-sync/1.0"
  at: "${nowIso}"
verified:
  - by: "bryggen-open-data-sync/1.0"
    at: "${nowIso}"
stale_after: "${staleIso}"
sources:
${sourcesYaml}
---

# Stiftelsen Bryggen og fysiske stedsdata for Bryggen i Bergen

## 1. Enhetsregisteret (Brønnøysundregistrene)

- **Navn:** ${org.navn}[^brreg-stiftelsen-bryggen]
- **Organisasjonsnummer:** ${org.organisasjonsnummer}[^brreg-stiftelsen-bryggen]
- **Organisasjonsform:** ${org.organisasjonsform?.beskrivelse || 'Stiftelse'} (${org.organisasjonsform?.kode || 'STI'})[^brreg-stiftelsen-bryggen]
- **Formål / aktivitet:** ${(org.aktivitet || []).join(' ')}[^brreg-stiftelsen-bryggen]
- **Antall ansatte:** ${org.antallAnsatte ?? 'Ikke oppgitt'}[^brreg-stiftelsen-bryggen]
- **Forretningsadresse:** ${(org.forretningsadresse?.adresse || []).join(', ')}, ${org.forretningsadresse?.postnummer || ''} ${org.forretningsadresse?.poststed || ''} (kommune ${org.forretningsadresse?.kommunenummer || '4601'} ${org.forretningsadresse?.kommune || 'BERGEN'})[^brreg-stiftelsen-bryggen]
- **Stiftelsesdato:** ${org.stiftelsesdato || 'Ikke oppgitt'}[^brreg-stiftelsen-bryggen]
- **Næringskode:** ${org.naeringskode1?.kode || ''} — ${org.naeringskode1?.beskrivelse || ''}[^brreg-stiftelsen-bryggen]

## 2. Fysiske steds-, matrikkel- og LiDAR-høydedata (Kartverket)

- **Eksempeladresse:** ${addr.adressetekst}, ${addr.postnummer} ${addr.poststed} (gnr. ${addr.gardsnummer} / bnr. ${addr.bruksnummer}, kommunenummer ${addr.kommunenummer})[^kartverket-adresse-bryggen]
- **Koordinater (ETRS89 / EPSG:4258):** ${lat} N, ${lon} Ø[^kartverket-adresse-bryggen]
- **Matrikkelen bygningspunkter i utsnitt rundt Bryggen:** ${wfsOk ? `${wfsCount} registrerte bygningspunkter i søkeboks (eksempel bygningsnr. ${sampleBygningNr ?? 'N/A'} ved ${sampleLat} N, ${sampleLon} Ø)[^kartverket-matrikkelen-bygningspunkt]` : 'Ikke tilgjengelig i dette søket'}
- **Terrenghøyde (DTM1):** ${dtmZ} moh. (terrengtype: ${dtmTerrain})[^kartverket-hoydedata-dtm]
- **Overflatehøyde (DOM1) ved bygningspunkt:** ${domZ} moh.[^kartverket-hoydedata-dom]
- **Beregnet bygnings-/takhøyde (DOM1 − DTM1):** ${roofHeight !== null ? `${roofHeight} m` : 'Ikke beregnet'}[^kartverket-hoydedata-dtm][^kartverket-hoydedata-dom]

${footnotes}
`;
  await fs.writeFile(path.join(REFS_DIR, 'stiftelsen-bryggen-og-stedsdata.md'), md, 'utf8');
  return { file: 'stiftelsen-bryggen-og-stedsdata.md', dtmZ, domZ, roofHeight, wfsCount };
}

async function syncAll() {
  await fs.mkdir(REFS_DIR, { recursive: true });
  const now = new Date();
  const nowIso = now.toISOString();
  const staleIso = new Date(now.getTime() + 90 * 24 * 3600 * 1000).toISOString();
  const r1 = await syncKulturminneloven(nowIso, staleIso);
  const r2 = await syncStiftelsenBryggenAndSite(nowIso, staleIso);
  console.error(JSON.stringify({ synced: [r1, r2] }, null, 2));
  return { synced: [r1, r2] };
}

async function handleToolCall(name) {
  if (name === 'sync_bryggen_references') {
    const res = await syncAll();
    return JSON.stringify(res, null, 2);
  }
  throw new Error(`Unknown tool: ${name}`);
}

if (process.argv.includes('--sync')) {
  await syncAll();
  process.exit(0);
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
