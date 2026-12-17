import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const REPO_ROOT = path.resolve(import.meta.dirname, '../../../..');
const REFS_DIR = path.join(REPO_ROOT, 'workspace', 'bundle', 'references');
const CACHE_DIR = path.join(REPO_ROOT, '.cache', 'open-data');

const LOVDATA_ARCHIVE_URL = 'https://api.lovdata.no/v1/publicData/get/gjeldende-lover.tar.bz2';
const BRREG_URL = 'https://data.brreg.no/enhetsregisteret/api/enheter/971481803';
const ADRESSE_URL = 'https://ws.geonorge.no/adresser/v1/sok?adressenavn=Bryggen&kommunenummer=4601&treffPerSide=5';

function stripXmlTags(html) {
  let s = html
    .replace(/<tr\b[^>]*>/gi, '\n| ')
    .replace(/<\/t[hd]>\s*<t[hd]\b[^>]*>/gi, ' | ')
    .replace(/<\/tr>/gi, ' |\n')
    .replace(/<(?:p|div|li|h[1-6]|br)\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
  return s
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .filter(Boolean)
    .join('\n\n');
}

function truncateAtParagraphBoundary(paragraphs, maxChars) {
  const out = [];
  let len = 0;
  for (const p of paragraphs) {
    if (len + p.length + 2 > maxChars && out.length > 0) break;
    out.push(p);
    len += p.length + 2;
  }
  while (out.length > 0 && !out[out.length - 1].includes('\n') && /^#{1,6}\s/.test(out[out.length - 1])) {
    out.pop();
  }
  return out.join('\n\n');
}

async function syncLovdataKulturminneloven() {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.mkdirSync(REFS_DIR, { recursive: true });

  const archivePath = path.join(CACHE_DIR, 'gjeldende-lover.tar.bz2');
  const extractDir = path.join(CACHE_DIR, 'gjeldende-lover');

  if (!fs.existsSync(archivePath) || fs.statSync(archivePath).size < 100000) {
    const res = await fetch(LOVDATA_ARCHIVE_URL);
    if (!res.ok) throw new Error(`Lovdata download failed: HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(archivePath, buf);
  }

  if (!fs.existsSync(extractDir) || fs.readdirSync(extractDir).length === 0) {
    fs.mkdirSync(extractDir, { recursive: true });
    execFileSync('tar', ['-xf', archivePath, '-C', extractDir], { stdio: 'pipe' });
  }

  // Locate Kulturminneloven strictly by <title> metadata inside the archive
  let matchedEntry = null;
  let matchedTitle = null;
  let matchedXml = null;

  const walk = (dir, relBase = '') => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (matchedEntry) return;
      const full = path.join(dir, ent.name);
      const rel = relBase ? `${relBase}/${ent.name}` : ent.name;
      if (ent.isDirectory()) {
        walk(full, rel);
      } else if (ent.name.endsWith('.xml')) {
        const head = fs.readFileSync(full, 'utf8').slice(0, 4000);
        const titleMatch = head.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
        const titleText = titleMatch ? stripXmlTags(titleMatch[1]).replace(/\s+/g, ' ').trim() : '';
        if (/lov om kulturminner/i.test(titleText)) {
          matchedEntry = rel;
          matchedTitle = titleText;
          matchedXml = fs.readFileSync(full, 'utf8');
        }
      }
    }
  };
  walk(extractDir);

  if (!matchedEntry || !matchedXml) {
    throw new Error('Could not locate "Lov om kulturminner" by <title> metadata in gjeldende-lover.tar.bz2');
  }

  // Extract <article> nodes for key sections (§ 1, § 2, § 3, § 4, § 8, § 15, § 15a, § 19, § 20, § 21, § 22)
  const articleRegex = /<article\b[^>]*>[\s\S]*?<\/article>/gi;
  const articles = matchedXml.match(articleRegex) || [];
  if (articles.length === 0) {
    throw new Error(`No <article> elements found in ${matchedEntry}`);
  }

  const targetSectionPattern = /§\s*(?:1|2|3|4|8|15|15a|19|20|21|22)(?![-\d])/;
  const selectedParagraphs = [];
  for (const art of articles) {
    const headerMatch = art.match(/<h[2-6][^>]*>([\s\S]*?)<\/h[2-6]>/i);
    const headerText = headerMatch ? stripXmlTags(headerMatch[1]).replace(/\s+/g, ' ').trim() : '';
    if (targetSectionPattern.test(headerText)) {
      const bodyText = stripXmlTags(art);
      selectedParagraphs.push(`### ${headerText}\n\n${bodyText.replace(headerText, '').trim()}`);
    }
  }

  if (selectedParagraphs.length === 0) {
    throw new Error(`0 target sections matched in ${matchedEntry}`);
  }

  const distilledBody = truncateAtParagraphBoundary(selectedParagraphs, 8500);
  const nowIso = new Date().toISOString();
  const staleIso = new Date(Date.now() + 90 * 86400 * 1000).toISOString();

  const md = `---
type: Reference
title: "${matchedTitle.replace(/"/g, '\\"')}"
description: "Sentrale bestemmelser i lov om kulturminner (kulturminneloven) fra Lovdata åpne data: formål, fredning av automatisk fredete kulturminner, vedtaksfredning av bygninger og kulturmiljøer, sikringssone og dispensasjon."
tags: [kulturminneloven, lovdata, fredning, kulturminne, norge]
status: stable
x-okstudio-license: "NLOD 2.0 (Lovdata Public Data)"
generated:
  by: bryggen-open-data-sync/1.0
  at: "${nowIso}"
verified:
  - by: bryggen-open-data-sync/1.0
    at: "${nowIso}"
stale_after: "${staleIso}"
sources:
  - id: lovdata-kulturminneloven
    resource: "${LOVDATA_ARCHIVE_URL}#${matchedEntry}"
    title: "${matchedTitle.replace(/"/g, '\\"')} (Lovdata Open Data)"
    mime_type: application/xml
    retrieved_at: "${nowIso}"
---

# ${matchedTitle}

> **Kildegrunnlag:** Utdrag fra gjeldende lovtekst hentet direkte fra Lovdata åpne data (\`${matchedEntry}\`)[^lovdata-kulturminneloven].

## Utvalgte sentrale paragrafer

${distilledBody}

[^lovdata-kulturminneloven]: ${matchedTitle} (Lovdata Open Data)
`;

  const outPath = path.join(REFS_DIR, 'kulturminneloven.md');
  fs.writeFileSync(outPath, md, 'utf8');
  return { outPath, matchedEntry, matchedTitle, sections: selectedParagraphs.length, bytes: Buffer.byteLength(md, 'utf8') };
}

async function syncStiftelsenBryggenOgSted() {
  fs.mkdirSync(REFS_DIR, { recursive: true });

  const brregRes = await fetch(BRREG_URL);
  if (!brregRes.ok) throw new Error(`Brreg HTTP ${brregRes.status}`);
  const brreg = await brregRes.json();

  const addrRes = await fetch(ADRESSE_URL);
  if (!addrRes.ok) throw new Error(`Kartverket Adresse HTTP ${addrRes.status}`);
  const addrData = await addrRes.json();
  const firstAddr = addrData?.adresser?.[0];
  if (!firstAddr?.representasjonspunkt) {
    throw new Error('No Bryggen address returned from Kartverket Adresse API');
  }

  const lat = firstAddr.representasjonspunkt.lat;
  const lon = firstAddr.representasjonspunkt.lon;

  const dtmUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=${lat}&ost=${lon}`;
  const domUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=${lat}&ost=${lon}`;

  const [dtmRes, domRes] = await Promise.all([fetch(dtmUrl), fetch(domUrl)]);
  if (!dtmRes.ok) throw new Error(`Høydedata dtm1 HTTP ${dtmRes.status}`);
  if (!domRes.ok) throw new Error(`Høydedata dom1 HTTP ${domRes.status}`);
  const dtmJson = await dtmRes.json();
  const domJson = await domRes.json();

  const dtmPoint = dtmJson?.punkter?.[0];
  const domPoint = domJson?.punkter?.[0];
  if (typeof dtmPoint?.z !== 'number' || typeof domPoint?.z !== 'number') {
    throw new Error('Missing z elevation values from Kartverket Høydedata');
  }
  if (dtmPoint.datakilde === domPoint.datakilde && dtmPoint.z === domPoint.z) {
    throw new Error('DSM (dom1) and DTM (dtm1) returned identical layer/value — verify endpoint');
  }
  const roofHeightM = (domPoint.z - dtmPoint.z).toFixed(1);

  const nowIso = new Date().toISOString();
  const staleIso = new Date(Date.now() + 90 * 86400 * 1000).toISOString();

  const md = `---
type: Reference
title: "Stiftelsen Bryggen og fysiske grunndata for Bryggen i Bergen"
description: "Offisielle registerdata fra Brønnøysundregistrene for Stiftelsen Bryggen samt adresse-, matrikkel- og høydedata (DTM/DOM) fra Kartverket for Bryggen i Bergen."
tags: [stiftelsen-bryggen, brreg, kartverket, hoydedata, bergen]
status: stable
x-okstudio-license: "NLOD 2.0 (Brønnøysundregistrene & Kartverket)"
generated:
  by: bryggen-open-data-sync/1.0
  at: "${nowIso}"
verified:
  - by: bryggen-open-data-sync/1.0
    at: "${nowIso}"
stale_after: "${staleIso}"
sources:
  - id: brreg-stiftelsen-bryggen
    resource: "${BRREG_URL}"
    title: "Enhetsregisteret — STIFTELSEN BRYGGEN (org.nr. 971 481 803)"
    mime_type: application/json
    retrieved_at: "${nowIso}"
  - id: kartverket-adresse-bryggen
    resource: "${ADRESSE_URL}"
    title: "Kartverket Adresse-API — Bryggen, Bergen (kommune 4601)"
    mime_type: application/json
    retrieved_at: "${nowIso}"
  - id: kartverket-hoydedata-dtm1
    resource: "${dtmUrl}"
    title: "Kartverket Høydedata (DTM1 terrengmodell) — Bryggen 11, Bergen"
    mime_type: application/json
    retrieved_at: "${nowIso}"
  - id: kartverket-hoydedata-dom1
    resource: "${domUrl}"
    title: "Kartverket Høydedata (DOM1 overflatemodell) — Bryggen 11, Bergen"
    mime_type: application/json
    retrieved_at: "${nowIso}"
---

# Stiftelsen Bryggen og fysiske grunndata for Bryggen i Bergen

## 1. Enhetsregisteret — Stiftelsen Bryggen

- **Navn:** ${brreg.navn}[^brreg-stiftelsen-bryggen]
- **Organisasjonsnummer:** ${brreg.organisasjonsnummer}[^brreg-stiftelsen-bryggen]
- **Organisasjonsform:** ${brreg.organisasjonsform?.beskrivelse || 'Stiftelse'} (${brreg.organisasjonsform?.kode || 'STI'})[^brreg-stiftelsen-bryggen]
- **Stiftelsesdato:** ${brreg.stiftelsesdato} (registrert i Enhetsregisteret ${brreg.registreringsdatoEnhetsregisteret})[^brreg-stiftelsen-bryggen]
- **Formål / aktivitet:** ${(brreg.aktivitet || []).join(' ')}[^brreg-stiftelsen-bryggen]
- **Næringskode:** ${brreg.naeringskode1?.kode} — ${brreg.naeringskode1?.beskrivelse}[^brreg-stiftelsen-bryggen]
- **Antall ansatte:** ${brreg.antallAnsatte} (registrert ${brreg.registreringsdatoAntallAnsatteEnhetsregisteret})[^brreg-stiftelsen-bryggen]
- **Forretningsadresse:** ${(brreg.forretningsadresse?.adresse || []).join(', ')}, ${brreg.forretningsadresse?.postnummer} ${brreg.forretningsadresse?.poststed} (kommune ${brreg.forretningsadresse?.kommunenummer})[^brreg-stiftelsen-bryggen]
- **Nettside:** ${brreg.hjemmeside}[^brreg-stiftelsen-bryggen]

## 2. Fysiske steds- og høydedata (Kartverket)

- **Eksempeladresse i trehusrekken:** ${firstAddr.adressetekst}, ${firstAddr.postnummer} ${firstAddr.poststed} (gårdsnummer ${firstAddr.gardsnummer}, bruksnummer ${firstAddr.bruksnummer}, kommune ${firstAddr.kommunenummer})[^kartverket-adresse-bryggen].
- **Koordinater (EPSG:4258):** ${lat.toFixed(6)}° N, ${lon.toFixed(6)}° Ø[^kartverket-adresse-bryggen].
- **Terrenghøyde (DTM1):** ${dtmPoint.z.toFixed(2)} moh. — viser den svært lave, kystnære plasseringen rett ved Vågen[^kartverket-hoydedata-dtm1].
- **Overflatehøyde (DOM1):** ${domPoint.z.toFixed(2)} moh.[^kartverket-hoydedata-dom1].
- **Beregnet overflatehøyde over terreng (DOM1 − DTM1):** ca. **${roofHeightM} meter** over bakkenivå ved målepunktet[^kartverket-hoydedata-dtm1][^kartverket-hoydedata-dom1].

[^brreg-stiftelsen-bryggen]: Enhetsregisteret — STIFTELSEN BRYGGEN (org.nr. 971 481 803)
[^kartverket-adresse-bryggen]: Kartverket Adresse-API — Bryggen, Bergen (kommune 4601)
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata (DTM1 terrengmodell) — Bryggen 11, Bergen
[^kartverket-hoydedata-dom1]: Kartverket Høydedata (DOM1 overflatemodell) — Bryggen 11, Bergen
`;

  const outPath = path.join(REFS_DIR, 'stiftelsen-bryggen-og-sted.md');
  fs.writeFileSync(outPath, md, 'utf8');
  return { outPath, dtm: dtmPoint.z, dom: domPoint.z, roofHeightM, bytes: Buffer.byteLength(md, 'utf8') };
}

async function syncAll() {
  const lov = await syncLovdataKulturminneloven();
  const sted = await syncStiftelsenBryggenOgSted();
  console.log(JSON.stringify({ ok: true, lov, sted }, null, 2));
}

if (process.argv.includes('--sync')) {
  syncAll().then(() => process.exit(0)).catch((err) => {
    console.error(err);
    process.exit(1);
  });
} else {
  const SERVER_INFO = { name: 'bryggen-open-data', version: '1.0.0' };
  const TOOLS = [
    {
      name: 'sync_bryggen_open_data',
      description: 'Hydrate Kulturminneloven (Lovdata) and Stiftelsen Bryggen / Kartverket site elevation records into workspace/bundle/references/.',
      inputSchema: { type: 'object', properties: {} },
    },
  ];
  const handleToolCall = async (name) => {
    if (name === 'sync_bryggen_open_data') {
      const lov = await syncLovdataKulturminneloven();
      const sted = await syncStiftelsenBryggenOgSted();
      return JSON.stringify({ ok: true, lov, sted }, null, 2);
    }
    throw new Error(`Unknown tool: ${name}`);
  };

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
