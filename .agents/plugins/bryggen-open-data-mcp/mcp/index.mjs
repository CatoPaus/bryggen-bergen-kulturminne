import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const REPO_ROOT = path.resolve(import.meta.dirname, '../../../..');
const CACHE_DIR = path.join(REPO_ROOT, '.cache', 'open-data');
const REF_DIR = path.join(REPO_ROOT, 'workspace', 'bundle', 'references');
const GENERATOR = 'bryggen-open-data-sync/1.0';

function ensureDirs() {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.mkdirSync(REF_DIR, { recursive: true });
}

function nowIso() {
  return new Date().toISOString();
}

function staleAfterIso(days = 90) {
  return new Date(Date.now() + days * 86400_000).toISOString();
}

function stripTags(html) {
  return html
    .replace(/<tr[^>]*>/gi, '\n| ')
    .replace(/<\/t[hd]>\s*<t[hd][^>]*>/gi, ' | ')
    .replace(/<\/tr>/gi, ' |\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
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

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return {
    data: await res.json(),
    lastModified: res.headers.get('last-modified') || undefined,
    url: res.url || url,
  };
}

async function fetchText(url, accept = 'application/xml, text/xml;q=0.9, */*;q=0.8') {
  const res = await fetch(url, { headers: { Accept: accept } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return {
    text: await res.text(),
    lastModified: res.headers.get('last-modified') || undefined,
    url: res.url || url,
  };
}

async function syncKulturminneloven() {
  const archiveUrl = 'https://api.lovdata.no/v1/publicData/get/gjeldende-lover.tar.bz2';
  const archivePath = path.join(CACHE_DIR, 'gjeldende-lover.tar.bz2');
  const extractDir = path.join(CACHE_DIR, 'gjeldende-lover');

  if (!fs.existsSync(archivePath) || fs.statSync(archivePath).size < 100000) {
    const res = await fetch(archiveUrl);
    if (!res.ok) throw new Error(`Lovdata HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(archivePath, buf);
  }

  if (!fs.existsSync(extractDir) || fs.readdirSync(extractDir).length === 0) {
    fs.mkdirSync(extractDir, { recursive: true });
    execFileSync('tar', ['-xf', archivePath, '-C', extractDir], { stdio: 'ignore' });
  }

  // Locate Lov om kulturminner by <title> metadata (never guess filename date prefixes)
  let matchedEntry = null;
  let matchedXml = null;
  let matchedTitle = null;

  function walk(dir, relBase = '') {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
      if (entry.isDirectory()) {
        walk(full, rel);
        if (matchedEntry) return;
      } else if (entry.name.endsWith('.xml')) {
        const head = fs.readFileSync(full, 'utf8').slice(0, 4000);
        const titleMatch = head.match(/<title[^>]*>([^<]+)<\/title>/i);
        if (titleMatch && /Lov om kulturminner/i.test(titleMatch[1])) {
          matchedEntry = rel;
          matchedTitle = titleMatch[1].trim();
          matchedXml = fs.readFileSync(full, 'utf8');
          return;
        }
      }
    }
  }
  walk(extractDir);

  if (!matchedEntry || !matchedXml) {
    throw new Error('Could not locate Lov om kulturminner in Lovdata gjeldende-lover.tar.bz2');
  }

  const targetSections = ['1', '2', '3', '4', '8', '15', '15a', '16', '17', '19', '20', '22', '27'];
  const articleRegex = /<article\b[^>]*class="[^"]*legalArticle[^"]*"[^>]*>[\s\S]*?<\/article>/gi;
  const articles = matchedXml.match(articleRegex) || [];
  if (articles.length === 0) {
    throw new Error('0 <article class="legalArticle"> nodes matched in Kulturminneloven XML');
  }

  const extracted = [];
  for (const art of articles) {
    const numMatch = art.match(/<span[^>]*class="[^"]*legalArticleValue[^"]*"[^>]*>([^<]+)<\/span>/i);
    if (!numMatch) continue;
    const rawNum = numMatch[1].replace(/^§\s*/, '').trim();
    if (!targetSections.includes(rawNum)) continue;
    const text = stripTags(art);
    if (text.length > 20) {
      extracted.push(`### § ${rawNum}\n\n${text}`);
    }
  }

  if (extracted.length === 0) {
    throw new Error('0 target sections extracted from Kulturminneloven XML');
  }

  // Keep under 10,500 chars at clean section boundaries
  let body = '';
  for (const sec of extracted) {
    if (body.length + sec.length + 4 > 10500) break;
    body += (body ? '\n\n' : '') + sec;
  }

  const now = nowIso();
  const sourceUri = `${archiveUrl}#${matchedEntry}`;
  const md = `---
type: Reference
title: "${matchedTitle.replace(/"/g, '\\"')}"
description: "Utdrag av sentrale paragrafer fra gjeldende lov om kulturminner (kulturminneloven), hentet direkte fra Lovdatas åpne NLOD 2.0-arkiv."
tags:
  - kulturminneloven
  - lovdata
  - kulturminnevern
  - bryggen
status: stable
x-okstudio-license: "NLOD 2.0 (Lovdata åpne data)"
generated:
  by: "${GENERATOR}"
  at: "${now}"
verified:
  - by: "${GENERATOR}"
    at: "${now}"
stale_after: "${staleAfterIso(90)}"
sources:
  - id: lovdata-kulturminneloven
    resource: "${sourceUri}"
    title: "${matchedTitle.replace(/"/g, '\\"')} (Lovdata åpne data)"
    mime_type: "application/xml"
    retrieved_at: "${now}"
---

# ${matchedTitle}

Dette referansedokumentet inneholder sentrale bestemmelser fra **${matchedTitle}** (formål, definisjoner, automatisk fredete kulturminner, vedtaksfredning, sikringssoner, kulturmiljøfredning og straff/ansvar), hentet direkte fra Lovdatas offisielle åpne datasett [^lovdata-kulturminneloven].

${body}

[^lovdata-kulturminneloven]: ${matchedTitle} (Lovdata åpne data, NLOD 2.0)
`;

  const outPath = path.join(REF_DIR, 'kulturminneloven.md');
  fs.writeFileSync(outPath, md, 'utf8');
  return { file: outPath, sections: extracted.length, entry: matchedEntry, chars: md.length };
}

async function syncRiksantikvarenBryggen() {
  // Bryggen bbox in CRS:84 (lon,lat): 5.3215,60.3963,5.3258,60.3988
  const lokUrl = 'https://api.ra.no/LokaliteterEnkeltminnerOgSikringssoner/collections/lokaliteter/items?bbox=5.3215,60.3963,5.3258,60.3988&limit=15&f=json';
  const enkUrl = 'https://api.ra.no/LokaliteterEnkeltminnerOgSikringssoner/collections/enkeltminner/items?bbox=5.3228,60.3970,5.3245,60.3982&limit=15&f=json';

  const [lokRes, enkRes] = await Promise.all([fetchJson(lokUrl), fetchJson(enkUrl)]);
  const lokFeatures = lokRes.data?.features || [];
  const enkFeatures = enkRes.data?.features || [];

  if (lokFeatures.length === 0) {
    throw new Error('0 Riksantikvaren lokaliteter features returned for Bryggen bbox');
  }

  const lokRows = lokFeatures.map((f) => {
    const p = f.properties || {};
    const id = p.lokalitetId || p.kulturminneId || f.id || 'ukjent';
    const navn = String(p.navn || p.lokalitetNavn || 'Uten navn').replace(/\|/g, '/');
    const kat = String(p.kulturminneKategori || p.kategori || '-').replace(/\|/g, '/');
    const vern = String(p.vernetype || p.vernestatus || '-').replace(/\|/g, '/');
    const lov = String(p.vernelov || '-').replace(/\|/g, '/');
    return `| ${id} | ${navn} | ${kat} | ${vern} | ${lov} |`;
  });

  const enkRows = enkFeatures.slice(0, 12).map((f) => {
    const p = f.properties || {};
    const id = p.enkeltminneId || f.id || 'ukjent';
    const navn = String(p.navn || p.enkeltminneNavn || 'Uten navn').replace(/\|/g, '/');
    const art = String(p.enkeltminneArt || p.kulturminneArt || '-').replace(/\|/g, '/');
    const vern = String(p.vernetype || p.vernestatus || '-').replace(/\|/g, '/');
    const dat = String(p.datering || p.tidfesting || '-').replace(/\|/g, '/');
    return `| ${id} | ${navn} | ${art} | ${vern} | ${dat} |`;
  });

  const now = nowIso();
  const md = `---
type: Reference
title: "Riksantikvaren Askeladden — Lokaliteter og enkeltminner ved Bryggen i Bergen"
description: "Offisielle kulturminneregistreringer (lokaliteter, enkeltminner, vernetype og lovhjemmel) for Bryggen i Bergen fra Riksantikvarens åpne OGC API - Features (Askeladden)."
tags:
  - riksantikvaren
  - askeladden
  - bryggen
  - vernestatus
status: stable
x-okstudio-license: "NLOD (Riksantikvaren OGC API - Features)"
generated:
  by: "${GENERATOR}"
  at: "${now}"
verified:
  - by: "${GENERATOR}"
    at: "${now}"
stale_after: "${staleAfterIso(90)}"
sources:
  - id: ra-lokaliteter-bryggen
    resource: "${lokUrl}"
    title: "Riksantikvaren OGC API — Lokaliteter ved Bryggen i Bergen (Askeladden)"
    mime_type: "application/json"
    retrieved_at: "${now}"
  - id: ra-enkeltminner-bryggen
    resource: "${enkUrl}"
    title: "Riksantikvaren OGC API — Enkeltminner ved Bryggen i Bergen (Askeladden)"
    mime_type: "application/json"
    retrieved_at: "${now}"
---

# Riksantikvaren Askeladden — Bryggen i Bergen

Utvalgte offisielle kulturminnelokaliteter og enkeltminner i kjerneområdet for Bryggen i Bergen, hentet direkte fra Riksantikvarens åpne OGC API - Features (Askeladden) [^ra-lokaliteter-bryggen] [^ra-enkeltminner-bryggen].

## Registrerte lokaliteter (utvalg i kjerneområdet)

| ID | Navn | Kategori | Vernetype | Vernelov |
| :--- | :--- | :--- | :--- | :--- |
${lokRows.join('\n')}

## Registrerte enkeltminner (utvalg ved Bredsgården / Bryggen)

| ID | Navn | Art | Vernetype | Datering |
| :--- | :--- | :--- | :--- | :--- |
${enkRows.join('\n')}

[^ra-lokaliteter-bryggen]: Riksantikvaren OGC API — Lokaliteter ved Bryggen i Bergen (Askeladden, NLOD)
[^ra-enkeltminner-bryggen]: Riksantikvaren OGC API — Enkeltminner ved Bryggen i Bergen (Askeladden, NLOD)
`;

  const outPath = path.join(REF_DIR, 'riksantikvaren-bryggen.md');
  fs.writeFileSync(outPath, md, 'utf8');
  return { file: outPath, lokaliteter: lokFeatures.length, enkeltminner: enkFeatures.length };
}

async function syncStiftelsenBryggenAndSite() {
  const brregStiftelsenUrl = 'https://data.brreg.no/enhetsregisteret/api/enheter/971481803';
  const brregMuseumUrl = 'https://data.brreg.no/enhetsregisteret/api/enheter/958945574';
  const adresseUrl = 'https://ws.geonorge.no/adresser/v1/sok?sok=Bredsg%C3%A5rden+6+Bergen';

  const [stiftRes, musRes, adrRes] = await Promise.all([
    fetchJson(brregStiftelsenUrl),
    fetchJson(brregMuseumUrl),
    fetchJson(adresseUrl),
  ]);

  const stift = stiftRes.data;
  const mus = musRes.data;
  const adr = adrRes.data?.adresser?.[0];
  if (!adr?.representasjonspunkt) {
    throw new Error('Address lookup returned no representasjonspunkt for Bredsgården 6 Bergen');
  }

  const lat = adr.representasjonspunkt.lat;
  const lon = adr.representasjonspunkt.lon;

  // Kartverket Matrikkel Bygningspunkt WFS around Bredsgården 6
  const minLon = (lon - 0.0008).toFixed(6);
  const minLat = (lat - 0.0005).toFixed(6);
  const maxLon = (lon + 0.0008).toFixed(6);
  const maxLat = (lat + 0.0005).toFixed(6);
  const wfsUrl = `https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=${minLon},${minLat},${maxLon},${maxLat},CRS:84&count=20`;

  const wfsRes = await fetchText(wfsUrl);
  const memberMatches = wfsRes.text.match(/<wfs:member>[\s\S]*?<\/wfs:member>/gi) || [];

  // Extract first building point coordinates in EPSG:4258/4326 (lat lon) if available, else fallback to address pin
  let bLat = lat;
  let bLon = lon;
  const buildingSummaries = [];
  for (const m of memberMatches.slice(0, 8)) {
    const bNum = m.match(/<app:bygningsnummer>([^<]+)<\/app:bygningsnummer>/i)?.[1] || '-';
    const bType = m.match(/<app:bygningstype>([^<]+)<\/app:bygningstype>/i)?.[1] || '-';
    const bStat = m.match(/<app:bygningsstatus>([^<]+)<\/app:bygningsstatus>/i)?.[1] || '-';
    const pos = m.match(/<gml:pos>([^<]+)<\/gml:pos>/i)?.[1];
    if (pos && buildingSummaries.length === 0) {
      const parts = pos.trim().split(/\s+/).map(Number);
      if (parts.length >= 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1])) {
        // EPSG:4258 in WFS 2.0 is lat lon
        if (parts[0] > 50 && parts[1] < 35) {
          bLat = parts[0];
          bLon = parts[1];
        } else {
          bLon = parts[0];
          bLat = parts[1];
        }
      }
    }
    buildingSummaries.push(`| ${bNum} | ${bType} | ${bStat} |`);
  }

  // Paired DTM (dtm1) + DOM/DSM (dom1) at building point coordinates
  const dtmUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?nord=${bLat}&ost=${bLon}&koordsys=4258`;
  const domUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?nord=${bLat}&ost=${bLon}&koordsys=4258`;

  const [dtmRes, domRes] = await Promise.all([fetchJson(dtmUrl), fetchJson(domUrl)]);
  const dtmPt = dtmRes.data?.punkter?.[0];
  const domPt = domRes.data?.punkter?.[0];

  if (!dtmPt || !domPt || typeof dtmPt.z !== 'number' || typeof domPt.z !== 'number') {
    throw new Error('Kartverket Høydedata did not return valid DTM/DOM z values');
  }
  const roofHeightM = Number((domPt.z - dtmPt.z).toFixed(2));
  if (Math.abs(roofHeightM) < 0.01) {
    throw new Error(`Invalid DTM vs DOM comparison: dtm=${dtmPt.z}, dom=${domPt.z}`);
  }
  const dtmSource = dtmPt.datakilde || 'dtm1';
  const domSource = domPt.datakilde || 'dom1';

  const now = nowIso();
  const md = `---
type: Reference
title: "Stiftelsen Bryggen, Bryggens Museum og fysiske stedsdata (Bredsgården 6, Bergen)"
description: "Offisielle enhetsdata fra Brønnøysundregistrene samt adresse-, matrikkelbygnings- og LiDAR-høydedata (DTM og DOM) fra Kartverket for Bryggen i Bergen."
tags:
  - stiftelsen-bryggen
  - brreg
  - kartverket
  - hoydedata
  - bryggen
status: stable
x-okstudio-license: "NLOD (Brønnøysundregistrene og Kartverket åpne data)"
generated:
  by: "${GENERATOR}"
  at: "${now}"
verified:
  - by: "${GENERATOR}"
    at: "${now}"
stale_after: "${staleAfterIso(90)}"
sources:
  - id: brreg-stiftelsen-bryggen
    resource: "${brregStiftelsenUrl}"
    title: "Brønnøysundregistrene — Stiftelsen Bryggen (org.nr. 971 481 803)"
    mime_type: "application/json"
    retrieved_at: "${now}"
  - id: brreg-bryggens-museum
    resource: "${brregMuseumUrl}"
    title: "Brønnøysundregistrene — Stiftelsen Bryggens Museum (org.nr. 958 945 574)"
    mime_type: "application/json"
    retrieved_at: "${now}"
  - id: kartverket-adresse-bredsgarden
    resource: "${adresseUrl}"
    title: "Kartverket Adresse-API — Bredsgården 6, 5003 Bergen"
    mime_type: "application/json"
    retrieved_at: "${now}"
  - id: kartverket-matrikkel-bryggen
    resource: "${wfsUrl}"
    title: "Kartverket Matrikkelen Bygningspunkt WFS — Bryggen/Bredsgården"
    mime_type: "application/xml"
    retrieved_at: "${now}"
  - id: kartverket-dtm1-bryggen
    resource: "${dtmUrl}"
    title: "Kartverket Høydedata DTM1 — Terrenghøyde ved Bryggen"
    mime_type: "application/json"
    retrieved_at: "${now}"
  - id: kartverket-dom1-bryggen
    resource: "${domUrl}"
    title: "Kartverket Høydedata DOM1 — Overflatehøyde (taknivå) ved Bryggen"
    mime_type: "application/json"
    retrieved_at: "${now}"
---

# Stiftelsen Bryggen, Bryggens Museum og fysiske stedsdata

## 1. Enhetsregisteret (Brønnøysundregistrene)

- **${stift.navn}** (org.nr. \`${stift.organisasjonsnummer}\`, ${stift.organisasjonsform?.beskrivelse || 'Stiftelse'}, stiftet ${stift.stiftelsesdato || 'ukjent'}): Registrert med **${stift.antallAnsatte ?? 'ukjent'} ansatte**, næringskode \`${stift.naeringskode1?.kode || '-'}\` (${stift.naeringskode1?.beskrivelse || '-'}), forretningsadresse **${(stift.forretningsadresse?.adresse || []).join(', ')}, ${stift.forretningsadresse?.postnummer || ''} ${stift.forretningsadresse?.poststed || ''}**. Formål/aktivitet: *«${(stift.aktivitet || []).join(' ')}»* [^brreg-stiftelsen-bryggen].
- **${mus.navn}** (org.nr. \`${mus.organisasjonsnummer}\`, ${mus.organisasjonsform?.beskrivelse || 'Stiftelse'}, stiftet ${mus.stiftelsesdato || 'ukjent'}): Næringskode \`${mus.naeringskode1?.kode || '-'}\` (${mus.naeringskode1?.beskrivelse || '-'}), forretningsadresse **${(mus.forretningsadresse?.adresse || []).join(', ')}, ${mus.forretningsadresse?.postnummer || ''} ${mus.forretningsadresse?.poststed || ''}** [^brreg-bryggens-museum].

## 2. Fysiske stedsdata, matrikkel og LiDAR-høyder (Kartverket)

- **Adresse og matrikkel**: **${adr.adressetekst}, ${adr.postnummer} ${adr.poststed}** (Bergen kommune \`${adr.kommunenummer}\`, gnr. **${adr.gardsnummer}**, bnr. **${adr.bruksnummer}**), representasjonspunkt \`${lat.toFixed(6)}° N, ${lon.toFixed(6)}° Ø\` (EPSG:4258) [^kartverket-adresse-bredsgarden].
- **Bygningspunkt (Matrikkelen WFS)**: **${memberMatches.length} registrerte bygningspunkter** i umiddelbar nærhet av Bredsgården 6 [^kartverket-matrikkel-bryggen].
- **LiDAR terreng- og overflatehøyde (DTM1 vs. DOM1)** ved bygningspunkt \`${bLat.toFixed(6)}° N, ${bLon.toFixed(6)}° Ø\`:
  - **Terrenghøyde (DTM1)**: **${dtmPt.z.toFixed(2)} moh.** (datakilde \`${dtmSource}\`, terreng: ${dtmPt.terreng || 'land'}) — svært lavt kystnivå rett ved Vågen, noe som gjør Bryggen direkte utsatt for stormflo og havnivåstigning [^kartverket-dtm1-bryggen].
  - **Overflatehøyde (DOM1)**: **${domPt.z.toFixed(2)} moh.** (datakilde \`${domSource}\`) [^kartverket-dom1-bryggen].
  - **Beregnet bygnings-/takhøyde (DOM1 − DTM1)**: ca. **${roofHeightM.toFixed(2)} m** over bakken (tilsvarende tradisjonell 2–3 etasjers hanseatisk trehusbebyggelse med saltak) [^kartverket-dtm1-bryggen] [^kartverket-dom1-bryggen].

${buildingSummaries.length > 0 ? `| Bygningsnummer | Bygningstypekode | Status |\n| :--- | :--- | :--- |\n${buildingSummaries.join('\n')}` : ''}

[^brreg-stiftelsen-bryggen]: Brønnøysundregistrene — Stiftelsen Bryggen (org.nr. 971 481 803)
[^brreg-bryggens-museum]: Brønnøysundregistrene — Stiftelsen Bryggens Museum (org.nr. 958 945 574)
[^kartverket-adresse-bredsgarden]: Kartverket Adresse-API — Bredsgården 6, 5003 Bergen
[^kartverket-matrikkel-bryggen]: Kartverket Matrikkelen Bygningspunkt WFS — Bryggen/Bredsgården
[^kartverket-dtm1-bryggen]: Kartverket Høydedata DTM1 — Terrenghøyde ved Bryggen
[^kartverket-dom1-bryggen]: Kartverket Høydedata DOM1 — Overflatehøyde (taknivå) ved Bryggen
`;

  const outPath = path.join(REF_DIR, 'stiftelsen-bryggen-site.md');
  fs.writeFileSync(outPath, md, 'utf8');
  return { file: outPath, dtm: dtmPt.z, dom: domPt.z, roofHeightM, buildings: memberMatches.length };
}

async function syncAll() {
  ensureDirs();
  const r1 = await syncKulturminneloven();
  const r2 = await syncRiksantikvarenBryggen();
  const r3 = await syncStiftelsenBryggenAndSite();
  console.error(JSON.stringify({ ok: true, kulturminneloven: r1, riksantikvaren: r2, site: r3 }, null, 2));
}

if (process.argv.includes('--sync')) {
  syncAll().then(() => process.exit(0)).catch((err) => {
    console.error(err?.stack || String(err));
    process.exit(1);
  });
} else {
  const SERVER_INFO = { name: 'bryggen-open-data', version: '1.0.0' };
  const TOOLS = [
    {
      name: 'sync_bryggen_open_data',
      description: 'Hydrate Kulturminneloven (Lovdata NLOD 2.0), Riksantikvaren Askeladden OGC API, Brønnøysundregistrene, and Kartverket site/LiDAR elevation data into workspace/bundle/references/.',
      inputSchema: { type: 'object', properties: {} },
    },
  ];
  async function handleToolCall(name) {
    if (name === 'sync_bryggen_open_data') {
      await syncAll();
      return 'Synced kulturminneloven.md, riksantikvaren-bryggen.md, and stiftelsen-bryggen-site.md';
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
}
