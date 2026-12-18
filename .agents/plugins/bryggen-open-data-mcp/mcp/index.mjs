import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const REPO_ROOT = path.resolve(import.meta.dirname, '../../../..');
const REFS_DIR = path.join(REPO_ROOT, 'workspace', 'bundle', 'references');
const CACHE_DIR = path.join(REPO_ROOT, '.cache', 'open-data');

const SERVER_INFO = { name: 'bryggen-open-data', version: '1.0.0' };
const TOOLS = [
  {
    name: 'sync_bryggen_open_data',
    description: 'Sync Lovdata Kulturminneloven, Riksantikvaren OGC API, Brreg Stiftelsen Bryggen, and Kartverket Address/DTM/DOM into workspace/bundle/references/.',
    inputSchema: { type: 'object', properties: {} }
  }
];

function nowIso() {
  return new Date().toISOString();
}

function staleAfterIso(days = 90) {
  return new Date(Date.now() + days * 86400_000).toISOString();
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function stripTags(html) {
  return decodeHtmlEntities(
    html
      .replace(/<tr[^>]*>/gi, '\n| ')
      .replace(/<\/t[hd]>\s*<t[hd][^>]*>/gi, ' | ')
      .replace(/<\/tr>/gi, ' |')
      .replace(/<\/(p|div|li|h[1-6]|article|section)>/gi, '\n')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]+>/g, '')
  )
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/json, application/geo+json;q=0.9' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return {
    data: await res.json(),
    lastModified: res.headers.get('last-modified') || undefined
  };
}

async function syncKulturminneloven() {
  await fs.mkdir(CACHE_DIR, { recursive: true });
  const archiveUrl = 'https://api.lovdata.no/v1/publicData/get/gjeldende-lover.tar.bz2';
  const archivePath = path.join(CACHE_DIR, 'gjeldende-lover.tar.bz2');
  const extractDir = path.join(CACHE_DIR, 'gjeldende-lover');

  let archiveLastMod;
  try {
    await fs.access(archivePath);
  } catch {
    const res = await fetch(archiveUrl);
    if (!res.ok) throw new Error(`Failed to fetch ${archiveUrl}: HTTP ${res.status}`);
    archiveLastMod = res.headers.get('last-modified') || undefined;
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(archivePath, buf);
  }

  await fs.mkdir(extractDir, { recursive: true });
  const existing = await fs.readdir(extractDir);
  if (existing.length === 0) {
    await execFileAsync('tar', ['-xf', archivePath, '-C', extractDir]);
  }

  // Locate Kulturminneloven strictly by <title> metadata (never guess filename date prefixes)
  const xmlFiles = [];
  async function walk(dir, relPrefix = '') {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const ent of entries) {
      const full = path.join(dir, ent.name);
      const rel = relPrefix ? `${relPrefix}/${ent.name}` : ent.name;
      if (ent.isDirectory()) {
        await walk(full, rel);
      } else if (ent.name.endsWith('.xml')) {
        xmlFiles.push({ full, rel });
      }
    }
  }
  await walk(extractDir);

  let matchedFile = null;
  let matchedXml = null;
  let docTitle = null;

  for (const { full, rel } of xmlFiles) {
    const content = await fs.readFile(full, 'utf8');
    const titleMatch = content.match(/<title[^>]*>([^<]+)<\/title>/i);
    if (titleMatch && /kulturminner/i.test(titleMatch[1])) {
      matchedFile = rel;
      matchedXml = content;
      docTitle = decodeHtmlEntities(titleMatch[1]).trim();
      break;
    }
  }

  if (!matchedFile || !matchedXml || !docTitle) {
    throw new Error('Could not locate Lov om kulturminner by <title> metadata in gjeldende-lover.tar.bz2');
  }

  // Extract key sections (article elements) for Bryggen heritage protection
  const targetSections = new Set(['1', '3', '4', '14a', '15', '15a', '16', '17', '19', '20', '27']);
  const articles = [...matchedXml.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/gi)];
  if (articles.length === 0) {
    throw new Error(`Zero <article> elements matched in ${matchedFile}`);
  }

  const extracted = [];
  let charBudget = 0;
  const MAX_CHARS = 7500;

  for (const m of articles) {
    const block = m[1];
    const headingMatch = block.match(/<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>/i);
    const headingText = headingMatch ? stripTags(headingMatch[1]) : '';
    const secMatch = headingText.match(/§\s*(\d+[a-z]?)(?![-\d])/i);
    if (!secMatch || !targetSections.has(secMatch[1].toLowerCase())) continue;

    const clean = stripTags(block);
    if (charBudget + clean.length + 10 > MAX_CHARS) continue;
    extracted.push(`### ${headingText}\n\n${clean}`);
    charBudget += clean.length + headingText.length + 10;
  }

  if (extracted.length === 0) {
    throw new Error(`Zero target sections matched in ${matchedFile}`);
  }

  const now = nowIso();
  const sourceUri = `${archiveUrl}#${matchedFile}`;
  const md = `---
type: Reference
title: "${docTitle.replace(/"/g, '\\"')}"
description: "Utdrag av sentrale bestemmelser i kulturminneloven (formål, automatisk fredning, vedtaksfredning, kulturmiljøer, sikringssone, dispensasjon, vedlikehold og straff) hentet fra Lovdata Åpne Data."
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
stale_after: "${staleAfterIso(90)}"
sources:
  - id: lovdata-kulturminneloven
    resource: "${sourceUri}"
    title: "${docTitle.replace(/"/g, '\\"')} (Lovdata Åpne Data)"
    mime_type: "application/xml"
    retrieved_at: "${now}"${archiveLastMod ? `\n    last_modified: "${new Date(archiveLastMod).toISOString()}"` : ''}
---

# ${docTitle}

Kilde: Lovdata Åpne Data (NLOD 2.0), arkivfil \`${matchedFile}\`[^lovdata-kulturminneloven].

## Authoritative Content

${extracted.join('\n\n')}

[^lovdata-kulturminneloven]: ${docTitle} (Lovdata Åpne Data)
`;

  await fs.writeFile(path.join(REFS_DIR, 'lovdata-kulturminneloven.md'), md, 'utf8');
  return { file: 'lovdata-kulturminneloven.md', matchedFile, sections: extracted.length, chars: md.length };
}

async function syncRiksantikvarenBryggen() {
  const fredaUrl = 'https://api.ra.no/KulturminnerFredaBygninger/collections/fredabygninger/items?bbox=5.321,60.395,5.327,60.399&limit=100&f=json';
  const brannUrl = 'https://api.ra.no/brannvern/collections/brannsmitteomrader/items?bbox=5.321,60.395,5.327,60.399&limit=20&f=json';

  const [{ data: freda }, { data: brann }] = await Promise.all([fetchJson(fredaUrl), fetchJson(brannUrl)]);
  const features = Array.isArray(freda.features) ? freda.features : [];
  if (features.length === 0) throw new Error('Zero Riksantikvaren fredabygninger features returned for Bryggen bbox');

  const bryggenBygg = features.filter((f) => {
    const p = f.properties || {};
    const info = `${p.navn || ''} ${p.informasjon || ''}`;
    return /bryggen|bredsgården|bugården|engelgården|søster|jakobsfjorden|bellgården|svensgården|enhjørningsgården|finnegården/i.test(info) || p.vernedato?.startsWith('1927');
  });

  const sampleRows = (bryggenBygg.length > 0 ? bryggenBygg : features).slice(0, 12).map((f) => {
    const p = f.properties || {};
    const navn = (p.navn || 'Uten navn').replace(/\|/g, '/');
    const lokalId = p.lokalId || '-';
    const datering = p.kulturminneDateringEksakt || p.kulturminneDatering || '-';
    const etasjer = p.etasjetall != null ? String(p.etasjetall) : '-';
    const vernedato = p.vernedato ? String(p.vernedato).slice(0, 10) : '-';
    const vernetype = p.vernetype || '-';
    return `| ${navn} | ${lokalId} | ${datering} | ${etasjer} | ${vernedato} (${vernetype}) |`;
  });

  const brannFeatures = Array.isArray(brann.features) ? brann.features : [];
  const brannLines = brannFeatures.slice(0, 5).map((f) => {
    const p = f.properties || {};
    return `- **${p.navn || p.lokalId || 'Brannsmitteområde'}** (ID: \`${p.lokalId || f.id}\`, oppdatert: ${p.oppdateringsdato ? String(p.oppdateringsdato).slice(0, 10) : 'ukjent'})`;
  });

  const now = nowIso();
  const md = `---
type: Reference
title: "Riksantikvaren OGC API – Freda bygninger og brannsmitteområder ved Bryggen i Bergen"
description: "Strukturerte kulturminnedata fra Riksantikvarens åpne OGC API – Features for freda bygninger og brannsmitteområder innenfor Bryggen-området i Bergen."
tags:
  - riksantikvaren
  - freda-bygninger
  - brannvern
  - bryggen
  - askeladden
status: stable
x-okstudio-license: "NLOD 2.0"
generated:
  by: "bryggen-open-data-sync/1.0"
  at: "${now}"
verified:
  - by: "bryggen-open-data-sync/1.0"
    at: "${now}"
stale_after: "${staleAfterIso(60)}"
sources:
  - id: ra-freda-bygninger-bryggen
    resource: "${fredaUrl}"
    title: "Riksantikvaren OGC API – Freda bygninger (Bryggen bbox)"
    mime_type: "application/geo+json"
    retrieved_at: "${now}"
  - id: ra-brannvern-bryggen
    resource: "${brannUrl}"
    title: "Riksantikvaren OGC API – Brannsmitteområder (Bryggen bbox)"
    mime_type: "application/geo+json"
    retrieved_at: "${now}"
---

# Riksantikvaren – Freda bygninger og brannvern ved Bryggen i Bergen

## Oppsummering fra Riksantikvarens OGC API – Features
- **Totalt antall freda bygninger i Bryggen-utsnittet (\`bbox=5.321,60.395,5.327,60.399\`):** ${freda.numberMatched ?? features.length} registrerte bygninger/enkeltminner (${bryggenBygg.length} direkte knyttet til Bryggen-gårdene / 1927-fredningen)[^ra-freda-bygninger-bryggen].
- **Registrerte brannsmitteområder i utsnittet:** ${brann.numberMatched ?? brannFeatures.length}[^ra-brannvern-bryggen].

## Utvalg av freda bygninger ved Bryggen[^ra-freda-bygninger-bryggen]

| Bygning | Lokal-ID (Askeladden) | Eksakt datering | Etasjetall | Vernedato / vernetype |
| --- | --- | --- | --- | --- |
${sampleRows.join('\n')}

## Brannsmitteområder (Riksantikvaren)[^ra-brannvern-bryggen]

${brannLines.length > 0 ? brannLines.join('\n') : '- Ingen spesifikke brannsmitteområder returnert i dette utsnittet.'}

[^ra-freda-bygninger-bryggen]: Riksantikvaren OGC API – Freda bygninger (Bryggen bbox)
[^ra-brannvern-bryggen]: Riksantikvaren OGC API – Brannsmitteområder (Bryggen bbox)
`;

  await fs.writeFile(path.join(REFS_DIR, 'riksantikvaren-bryggen-freda-bygninger.md'), md, 'utf8');
  return { file: 'riksantikvaren-bryggen-freda-bygninger.md', matched: freda.numberMatched ?? features.length, brann: brannFeatures.length };
}

async function syncStiftelsenOgSted() {
  const brregStiftelsenUrl = 'https://data.brreg.no/enhetsregisteret/api/enheter/971481803';
  const brregMuseumUrl = 'https://data.brreg.no/enhetsregisteret/api/enheter/958945574';
  const adresseUrl = 'https://ws.geonorge.no/adresser/v1/sok?sok=Bryggen+5+Bergen&treffPerSide=1';
  // Building point for Bygning BA (Bredsgården/Bugården front building on Bryggen, from Riksantikvaren OGC API)
  const bLat = 60.3973717;
  const bLon = 5.3229854;
  const dtmUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=${bLat}&ost=${bLon}`;
  const domUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=${bLat}&ost=${bLon}`;

  const [
    { data: stiftelsen },
    { data: museum },
    { data: adresseData },
    { data: dtmData },
    { data: domData }
  ] = await Promise.all([
    fetchJson(brregStiftelsenUrl),
    fetchJson(brregMuseumUrl),
    fetchJson(adresseUrl),
    fetchJson(dtmUrl),
    fetchJson(domUrl)
  ]);

  const dtmPt = dtmData?.punkter?.[0];
  const domPt = domData?.punkter?.[0];
  if (!dtmPt || !domPt || typeof dtmPt.z !== 'number' || typeof domPt.z !== 'number') {
    throw new Error('Kartverket DTM/DOM elevation lookup did not return numeric z values');
  }
  if (dtmPt.z === domPt.z) {
    throw new Error(`Elevation layer assertion failed: dtm=${dtmPt.datakilde || 'dtm1'}(${dtmPt.z}) vs dom=${domPt.datakilde || 'dom1'}(${domPt.z})`);
  }
  const roofHeightM = (domPt.z - dtmPt.z).toFixed(2);
  const adr = adresseData?.adresser?.[0];

  const now = nowIso();
  const md = `---
type: Reference
title: "Stiftelsen Bryggen, Bryggens Museum og stedfesting/høydedata for Bryggen i Bergen"
description: "Offisielle enhetsdata fra Brønnøysundregistrene for Stiftelsen Bryggen og Stiftelsen Bryggens Museum, samt adresse- og LiDAR-høydedata (DTM/DOM) fra Kartverket for Bryggen i Bergen."
tags:
  - stiftelsen-bryggen
  - brreg
  - kartverket
  - hoydedata
  - bergen
status: stable
x-okstudio-license: "NLOD 2.0 / CC BY 4.0"
generated:
  by: "bryggen-open-data-sync/1.0"
  at: "${now}"
verified:
  - by: "bryggen-open-data-sync/1.0"
    at: "${now}"
stale_after: "${staleAfterIso(60)}"
sources:
  - id: brreg-stiftelsen-bryggen
    resource: "${brregStiftelsenUrl}"
    title: "Brønnøysundregistrene – Enhetsregisteret: Stiftelsen Bryggen (971481803)"
    mime_type: "application/json"
    retrieved_at: "${now}"
  - id: brreg-bryggens-museum
    resource: "${brregMuseumUrl}"
    title: "Brønnøysundregistrene – Enhetsregisteret: Stiftelsen Bryggens Museum (958945574)"
    mime_type: "application/json"
    retrieved_at: "${now}"
  - id: kartverket-adresse-bryggen
    resource: "${adresseUrl}"
    title: "Kartverket Adresse-API – Bryggen 5, Bergen"
    mime_type: "application/json"
    retrieved_at: "${now}"
  - id: kartverket-dtm1-bryggen
    resource: "${dtmUrl}"
    title: "Kartverket Høydedata API – DTM1 terrenghøyde ved Bryggen (Bygning BA)"
    mime_type: "application/json"
    retrieved_at: "${now}"
  - id: kartverket-dom1-bryggen
    resource: "${domUrl}"
    title: "Kartverket Høydedata API – DOM1 overflatehøyde ved Bryggen (Bygning BA)"
    mime_type: "application/json"
    retrieved_at: "${now}"
---

# Stiftelsen Bryggen, Bryggens Museum og fysisk stedfesting

## Stiftelsen Bryggen (Enhetsregisteret)[^brreg-stiftelsen-bryggen]
- **Navn:** ${stiftelsen.navn} (org.nr. \`${stiftelsen.organisasjonsnummer}\`, organisasjonsform: ${stiftelsen.organisasjonsform?.beskrivelse || 'Stiftelse'}).
- **Stiftelsesdato:** ${stiftelsen.stiftelsesdato || 'ukjent'}.
- **Formål/aktivitet:** ${(stiftelsen.aktivitet || []).join(' ')}.
- **Antall ansatte:** ${stiftelsen.antallAnsatte ?? 'ukjent'} (registrert ${stiftelsen.registreringsdatoAntallAnsatteEnhetsregisteret || 'ukjent'}).
- **Næringskode:** ${stiftelsen.naeringskode1?.kode || ''} – ${stiftelsen.naeringskode1?.beskrivelse || ''}.
- **Forretningsadresse:** ${(stiftelsen.forretningsadresse?.adresse || []).join(', ')}, ${stiftelsen.forretningsadresse?.postnummer || ''} ${stiftelsen.forretningsadresse?.poststed || ''} (kommunenummer ${stiftelsen.forretningsadresse?.kommunenummer || ''}).

## Stiftelsen Bryggens Museum (Enhetsregisteret)[^brreg-bryggens-museum]
- **Navn:** ${museum.navn} (org.nr. \`${museum.organisasjonsnummer}\`, stiftet ${museum.stiftelsesdato || 'ukjent'}).
- **Næringskode:** ${museum.naeringskode1?.kode || ''} – ${museum.naeringskode1?.beskrivelse || ''}.
- **Forretningsadresse:** ${(museum.forretningsadresse?.adresse || []).join(', ')}, ${museum.forretningsadresse?.postnummer || ''} ${museum.forretningsadresse?.poststed || ''}.

## Stedfesting og LiDAR-høydedata (Kartverket)
- **Referanseadresse:** ${adr?.adressetekst || 'Bryggen 5'}, ${adr?.postnummer || '5003'} ${adr?.poststed || 'BERGEN'} (gnr. ${adr?.gardsnummer ?? '-'}, bnr. ${adr?.bruksnummer ?? '-'}, koordinater \`${adr?.representasjonspunkt?.lat?.toFixed(6) ?? '-'}, ${adr?.representasjonspunkt?.lon?.toFixed(6) ?? '-'}\` EPSG:4258)[^kartverket-adresse-bryggen].
- **Terrenghøyde (DTM1) ved fredet frontbygning (Bygning BA, \`60.397372, 5.322985\`):** \`${dtmPt.z.toFixed(2)} moh.\` (datakilde: \`${dtmPt.datakilde || 'dtm1'}\`${dtmPt.terreng ? `, terreng: \`${dtmPt.terreng}\`` : ''})[^kartverket-dtm1-bryggen].
- **Overflatehøyde (DOM1) ved samme bygningspunkt:** \`${domPt.z.toFixed(2)} moh.\` (datakilde: \`${domPt.datakilde || 'dom1'}\`) -> beregnet takhøyde over bakken (**DOM − DTM**): **\`~${roofHeightM} m\`**[^kartverket-dom1-bryggen].

[^brreg-stiftelsen-bryggen]: Brønnøysundregistrene – Enhetsregisteret: Stiftelsen Bryggen (971481803)
[^brreg-bryggens-museum]: Brønnøysundregistrene – Enhetsregisteret: Stiftelsen Bryggens Museum (958945574)
[^kartverket-adresse-bryggen]: Kartverket Adresse-API – Bryggen 5, Bergen
[^kartverket-dtm1-bryggen]: Kartverket Høydedata API – DTM1 terrenghøyde ved Bryggen (Bygning BA)
[^kartverket-dom1-bryggen]: Kartverket Høydedata API – DOM1 overflatehøyde ved Bryggen (Bygning BA)
`;

  await fs.writeFile(path.join(REFS_DIR, 'stiftelsen-bryggen-og-sted.md'), md, 'utf8');
  return { file: 'stiftelsen-bryggen-og-sted.md', dtm: dtmPt.z, dom: domPt.z, roofHeightM };
}

async function syncAll() {
  await fs.mkdir(REFS_DIR, { recursive: true });
  const results = [];
  results.push(await syncKulturminneloven());
  results.push(await syncRiksantikvarenBryggen());
  results.push(await syncStiftelsenOgSted());
  console.error('[bryggen-open-data] Sync complete:', JSON.stringify(results));
  return results;
}

async function handleToolCall(name) {
  if (name === 'sync_bryggen_open_data') {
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
  process.stdout.write(
    useContentLengthFraming
      ? `Content-Length: ${Buffer.byteLength(json, 'utf8')}\r\n\r\n${json}`
      : `${json}\n`
  );
};
const dispatchRpc = async (msg) => {
  if (!msg || typeof msg !== 'object' || msg.id == null) return;
  const { id, method, params } = msg;
  try {
    if (method === 'initialize') {
      return sendRpc({
        jsonrpc: '2.0',
        id,
        result: { protocolVersion: String(params?.protocolVersion || '2024-11-05'), capabilities: { tools: {} }, serverInfo: SERVER_INFO }
      });
    }
    if (method === 'ping') return sendRpc({ jsonrpc: '2.0', id, result: {} });
    if (method === 'tools/list') return sendRpc({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
    if (method === 'tools/call') {
      return sendRpc({
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: await handleToolCall(String(params?.name || ''), params?.arguments || {}) }] }
      });
    }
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
      if (!lenMatch) {
        rawBuffer = rawBuffer.subarray(hdrEnd + 4);
        continue;
      }
      const total = hdrEnd + 4 + parseInt(lenMatch[1], 10);
      if (rawBuffer.length < total) break;
      const body = rawBuffer.subarray(hdrEnd + 4, total).toString('utf8');
      rawBuffer = rawBuffer.subarray(total);
      try {
        void dispatchRpc(JSON.parse(body));
      } catch {}
    } else {
      const nl = rawBuffer.indexOf('\n');
      if (nl === -1) break;
      const line = rawBuffer.subarray(0, nl).toString('utf8').trim();
      rawBuffer = rawBuffer.subarray(nl + 1);
      if (line) {
        try {
          void dispatchRpc(JSON.parse(line));
        } catch {}
      }
    }
  }
});
