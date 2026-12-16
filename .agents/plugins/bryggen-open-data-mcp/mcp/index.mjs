import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const REPO_ROOT = path.resolve(import.meta.dirname, '../../../..');
const CACHE_DIR = path.join(REPO_ROOT, '.cache', 'open-data');
const REF_DIR = path.join(REPO_ROOT, 'workspace', 'bundle', 'references');
const LOVDATA_ARCHIVE_URL = 'https://api.lovdata.no/v1/publicData/get/gjeldende-lover.tar.bz2';
const PRODUCER = 'bryggen-open-data-sync/1.0';

function ensureDirs() {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.mkdirSync(REF_DIR, { recursive: true });
}

function nowRfc3339() {
  return new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
}

function staleAfter(days = 180) {
  return new Date(Date.now() + days * 86400_000).toISOString().replace(/\.\d{3}Z$/, 'Z');
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  const data = await res.json();
  const lastMod = res.headers.get('last-modified');
  return {
    data,
    lastModified: lastMod ? new Date(lastMod).toISOString().replace(/\.\d{3}Z$/, 'Z') : undefined,
  };
}

async function ensureLovdataArchive() {
  ensureDirs();
  const archivePath = path.join(CACHE_DIR, 'gjeldende-lover.tar.bz2');
  const extractDir = path.join(CACHE_DIR, 'gjeldende-lover');
  if (!fs.existsSync(archivePath)) {
    const res = await fetch(LOVDATA_ARCHIVE_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status} downloading ${LOVDATA_ARCHIVE_URL}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(archivePath, buf);
  }
  if (!fs.existsSync(extractDir) || fs.readdirSync(extractDir).length === 0) {
    fs.mkdirSync(extractDir, { recursive: true });
    execFileSync('tar', ['-xf', archivePath, '-C', extractDir], { stdio: 'pipe' });
  }
  return extractDir;
}

function walkXmlFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkXmlFiles(full, out);
    else if (entry.name.endsWith('.xml')) out.push(full);
  }
  return out;
}

function stripTags(html) {
  return html
    .replace(/<tr[^>]*>/gi, '\n| ')
    .replace(/<\/t[dh]>\s*<t[dh][^>]*>/gi, ' | ')
    .replace(/<\/tr>/gi, ' |')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6]|article|section)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function findLawByTitle(extractDir, titleRegex) {
  const files = walkXmlFiles(extractDir);
  for (const file of files) {
    const head = fs.readFileSync(file, 'utf8').slice(0, 4000);
    const m = head.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (m && titleRegex.test(m[1])) {
      const fullXml = fs.readFileSync(file, 'utf8');
      const title = stripTags(m[1]).replace(/\s+/g, ' ').trim();
      const relPath = path.relative(extractDir, file).replace(/\\/g, '/');
      return { file, relPath, title, xml: fullXml };
    }
  }
  throw new Error(`No law matching ${titleRegex} found in ${extractDir}`);
}

function extractArticles(xml, sectionRegexList, maxChars = 6500) {
  const articleMatches = [...xml.matchAll(/<article\b[^>]*class="legalArticle"[^>]*>([\s\S]*?)<\/article>/gi)];
  const pool = articleMatches.length > 0 ? articleMatches : [...xml.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/gi)];
  if (pool.length === 0) throw new Error('Zero <article> elements found in Lovdata XML');

  const selected = [];
  let total = 0;
  for (const m of pool) {
    const raw = m[1];
    const headerMatch = raw.match(/<h[2-6][^>]*>([\s\S]*?)<\/h[2-6]>/i);
    const headerText = headerMatch ? stripTags(headerMatch[1]).replace(/\s+/g, ' ').trim() : '';
    if (!sectionRegexList.some((re) => re.test(headerText))) continue;
    const text = stripTags(raw);
    if (!text) continue;
    if (total + text.length + 4 > maxChars && selected.length > 0) break;
    selected.push(`### ${headerText || 'Bestemmelse'}\n\n${text}`);
    total += text.length + 4;
  }
  if (selected.length === 0) {
    throw new Error(`Zero matching sections for patterns: ${sectionRegexList.map(String).join(', ')}`);
  }
  return selected.join('\n\n');
}

async function syncAll() {
  ensureDirs();
  const retrievedAt = nowRfc3339();
  const stale = staleAfter(180);

  // 1. Lovdata: Kulturminneloven & Plan- og bygningsloven
  const extractDir = await ensureLovdataArchive();

  const kml = findLawByTitle(extractDir, /kulturminner/i);
  const kmlBody = extractArticles(kml.xml, [
    /§\s*1(?![-\d])/,
    /§\s*2(?![-\d])/,
    /§\s*3(?![-\d])/,
    /§\s*4(?![-\d])/,
    /§\s*6(?![-\d])/,
    /§\s*15(?![-\d])/,
    /§\s*15a(?![-\d])/i,
    /§\s*19(?![-\d])/,
    /§\s*20(?![-\d])/,
    /§\s*27(?![-\d])/,
  ], 7500);

  const kmlDoc = `---
type: Reference
title: "${kml.title}"
description: "Utdrag av sentrale bestemmelser i lov om kulturminner (kulturminneloven) fra Lovdata åpne data."
tags: [kulturminneloven, lovdata, fredning, verdensarv, bryggen]
status: stable
x-okstudio-license: "NLOD 2.0"
generated:
  by: "${PRODUCER}"
  at: "${retrievedAt}"
verified:
  - by: "${PRODUCER}"
    at: "${retrievedAt}"
stale_after: "${stale}"
sources:
  - id: lovdata-kulturminneloven
    resource: "${LOVDATA_ARCHIVE_URL}#${kml.relPath}"
    title: "${kml.title} (Lovdata åpne data)"
    mime_type: "application/xml"
    retrieved_at: "${retrievedAt}"
---

# ${kml.title}

> Kilde: Lovdata åpne data (\`gjeldende-lover.tar.bz2#${kml.relPath}\`, NLOD 2.0)[^lovdata-kulturminneloven].

${kmlBody}

[^lovdata-kulturminneloven]: ${kml.title} (Lovdata åpne data)
`;
  fs.writeFileSync(path.join(REF_DIR, 'kulturminneloven.md'), kmlDoc, 'utf8');

  const pbl = findLawByTitle(extractDir, /planlegging og byggesaksbehandling/i);
  const pblBody = extractArticles(pbl.xml, [
    /§\s*11-8(?![-\d])/,
    /§\s*12-6(?![-\d])/,
    /§\s*31-2(?![-\d])/,
    /§\s*31-4(?![-\d])/,
  ], 6500);

  const pblDoc = `---
type: Reference
title: "${pbl.title} (kulturminne- og hensynssonebestemmelser)"
description: "Utdrag av hensynssone- og bevaringsbestemmelser i plan- og bygningsloven fra Lovdata åpne data."
tags: [plan-og-bygningsloven, lovdata, hensynssone, kulturminnevern, bryggen]
status: stable
x-okstudio-license: "NLOD 2.0"
generated:
  by: "${PRODUCER}"
  at: "${retrievedAt}"
verified:
  - by: "${PRODUCER}"
    at: "${retrievedAt}"
stale_after: "${stale}"
sources:
  - id: lovdata-plan-og-bygningsloven
    resource: "${LOVDATA_ARCHIVE_URL}#${pbl.relPath}"
    title: "${pbl.title} (Lovdata åpne data)"
    mime_type: "application/xml"
    retrieved_at: "${retrievedAt}"
---

# ${pbl.title} — Utvalgte kulturminnebestemmelser

> Kilde: Lovdata åpne data (\`gjeldende-lover.tar.bz2#${pbl.relPath}\`, NLOD 2.0)[^lovdata-plan-og-bygningsloven].

${pblBody}

[^lovdata-plan-og-bygningsloven]: ${pbl.title} (Lovdata åpne data)
`;
  fs.writeFileSync(path.join(REF_DIR, 'plan-og-bygningsloven-kulturminne.md'), pblDoc, 'utf8');

  // 2. Axis 2: Stiftelsen Bryggen + Stiftelsen Bryggens Museum + Kartverket Adresser + DTM1/DOM1
  const sbUrl = 'https://data.brreg.no/enhetsregisteret/api/enheter/971481803';
  const bmUrl = 'https://data.brreg.no/enhetsregisteret/api/enheter/958945574';
  const addrUrl = 'https://ws.geonorge.no/adresser/v1/sok?sok=Bredsg%C3%A5rden%206%20Bergen&treffPerSide=1';

  const [sbRes, bmRes, addrRes] = await Promise.all([
    fetchJson(sbUrl),
    fetchJson(bmUrl),
    fetchJson(addrUrl),
  ]);

  const sb = sbRes.data;
  const bm = bmRes.data;
  const addr = addrRes.data?.adresser?.[0];
  if (!addr?.representasjonspunkt) throw new Error('Address lookup for Bredsgården 6 returned no coordinates');

  const lat = addr.representasjonspunkt.lat;
  const lon = addr.representasjonspunkt.lon;
  const dtmUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=${lat}&ost=${lon}`;
  const domUrl = `https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=${lat}&ost=${lon}`;

  const [dtmRes, domRes] = await Promise.all([fetchJson(dtmUrl), fetchJson(domUrl)]);
  const dtmZ = dtmRes.data?.punkter?.[0]?.z;
  const domZ = domRes.data?.punkter?.[0]?.z;
  if (typeof dtmZ !== 'number' || typeof domZ !== 'number') {
    throw new Error(`Invalid elevation response: dtm=${dtmZ}, dom=${domZ}`);
  }
  if (dtmZ === domZ) {
    throw new Error(`Expected DOM (${domZ}) to differ from DTM (${dtmZ}) at building coordinate`);
  }
  const roofHeightM = (domZ - dtmZ).toFixed(2);

  const siteDoc = `---
type: Reference
title: "Stiftelsen Bryggen, Stiftelsen Bryggens Museum og stedfesting (Bredsgården 6, Bergen)"
description: "Offisielle enhets-, adresse- og høydedata (DTM1/DOM1) for Stiftelsen Bryggen og Bryggen i Bergen."
tags: [stiftelsen-bryggen, bryggen, brreg, kartverket, hoydedata]
status: stable
x-okstudio-license: "NLOD 2.0 / CC BY 4.0"
generated:
  by: "${PRODUCER}"
  at: "${retrievedAt}"
verified:
  - by: "${PRODUCER}"
    at: "${retrievedAt}"
stale_after: "${stale}"
sources:
  - id: brreg-stiftelsen-bryggen
    resource: "${sbUrl}"
    title: "Enhetsregisteret: STIFTELSEN BRYGGEN (org.nr. 971481803)"
    mime_type: "application/json"
    retrieved_at: "${retrievedAt}"
  - id: brreg-bryggens-museum
    resource: "${bmUrl}"
    title: "Enhetsregisteret: STIFTELSEN BRYGGENS MUSEUM (org.nr. 958945574)"
    mime_type: "application/json"
    retrieved_at: "${retrievedAt}"
  - id: kartverket-adresse-bredsgarden6
    resource: "${addrUrl}"
    title: "Kartverket Adresser: Bredsgården 6, 5003 Bergen"
    mime_type: "application/json"
    retrieved_at: "${retrievedAt}"
  - id: kartverket-hoydedata-dtm1
    resource: "${dtmUrl}"
    title: "Kartverket Høydedata DTM1 (terrenghøyde): Bredsgården 6"
    mime_type: "application/json"
    retrieved_at: "${retrievedAt}"
  - id: kartverket-hoydedata-dom1
    resource: "${domUrl}"
    title: "Kartverket Høydedata DOM1 (overflatehøyde): Bredsgården 6"
    mime_type: "application/json"
    retrieved_at: "${retrievedAt}"
---

# Stiftelsen Bryggen og stedfesting (Bryggen i Bergen)

## 1. Enhetsregisteret (Brønnøysundregistrene)

- **${sb.navn}** (org.nr. \`${sb.organisasjonsnummer}\`, organisasjonsform: ${sb.organisasjonsform?.beskrivelse ?? 'Stiftelse'}): stiftet **${sb.stiftelsesdato}**, registrert med **${sb.antallAnsatte ?? 'ukjent'} ansatte**, næringskode \`${sb.naeringskode1?.kode ?? ''}\` (${sb.naeringskode1?.beskrivelse ?? ''}), forretningsadresse ${(sb.forretningsadresse?.adresse ?? []).join(', ')}, ${sb.forretningsadresse?.postnummer ?? ''} ${sb.forretningsadresse?.poststed ?? ''} (kommune ${sb.forretningsadresse?.kommunenummer ?? ''})[^brreg-stiftelsen-bryggen].
  - Aktivitet: ${(sb.aktivitet ?? []).join(' ')}[^brreg-stiftelsen-bryggen].
- **${bm.navn}** (org.nr. \`${bm.organisasjonsnummer}\`, organisasjonsform: ${bm.organisasjonsform?.beskrivelse ?? 'Stiftelse'}): stiftet **${bm.stiftelsesdato}**, næringskode \`${bm.naeringskode1?.kode ?? ''}\` (${bm.naeringskode1?.beskrivelse ?? ''}), forretningsadresse ${(bm.forretningsadresse?.adresse ?? []).join(', ')}, ${bm.forretningsadresse?.postnummer ?? ''} ${bm.forretningsadresse?.poststed ?? ''}[^brreg-bryggens-museum].

## 2. Stedfesting og høydedata (Kartverket / Geonorge)

- **Adresse og matrikkel:** ${addr.adressetekst}, ${addr.postnummer} ${addr.poststed} (Bergen kommune \`${addr.kommunenummer}\`, gårdsnummer \`${addr.gardsnummer}\`, bruksnummer \`${addr.bruksnummer}\`, koordinater \`${lat.toFixed(6)} N, ${lon.toFixed(6)} Ø\` i EPSG:4258)[^kartverket-adresse-bredsgarden6].
- **Terrenghøyde (DTM1):** \`${dtmZ.toFixed(2)} m\` over havet (lavtliggende bryggenivå langs Vågen, sårbart for stormflo og havnivåstigning)[^kartverket-hoydedata-dtm1].
- **Overflatehøyde (DOM1) og estimert bygningshøyde:** \`${domZ.toFixed(2)} m\` over havet, som gir en estimert tak-/bygningshøyde (\`DOM1 - DTM1\`) på ca. **${roofHeightM} m** over terreng ved Bredsgården 6 (karakteristisk 2–3-etasjes tregård med bratt saltak)[^kartverket-hoydedata-dom1].

[^brreg-stiftelsen-bryggen]: Enhetsregisteret: STIFTELSEN BRYGGEN (org.nr. 971481803)
[^brreg-bryggens-museum]: Enhetsregisteret: STIFTELSEN BRYGGENS MUSEUM (org.nr. 958945574)
[^kartverket-adresse-bredsgarden6]: Kartverket Adresser: Bredsgården 6, 5003 Bergen
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata DTM1 (terrenghøyde): Bredsgården 6
[^kartverket-hoydedata-dom1]: Kartverket Høydedata DOM1 (overflatehøyde): Bredsgården 6
`;
  fs.writeFileSync(path.join(REF_DIR, 'stiftelsen-bryggen-og-sted.md'), siteDoc, 'utf8');

  console.error(`[bryggen-open-data-sync] Hydrated 3 OKF v0.3 reference files into ${REF_DIR}`);
  console.error(`  - kulturminneloven.md (${kmlDoc.length} chars)`);
  console.error(`  - plan-og-bygningsloven-kulturminne.md (${pblDoc.length} chars)`);
  console.error(`  - stiftelsen-bryggen-og-sted.md (${siteDoc.length} chars, DTM1=${dtmZ.toFixed(2)}m, DOM1=${domZ.toFixed(2)}m, diff=${roofHeightM}m)`);
}

if (process.argv.includes('--sync')) {
  await syncAll();
  process.exit(0);
}

const SERVER_INFO = { name: 'bryggen-open-data-mcp', version: '1.0.0' };
const TOOLS = [
  {
    name: 'sync_bryggen_open_data',
    description: 'Sync Lovdata (kulturminneloven, plan- og bygningsloven), Brønnøysundregistrene (Stiftelsen Bryggen), and Kartverket Geonorge (Adresser + DTM1/DOM1) into workspace/bundle/references/.',
    inputSchema: { type: 'object', properties: {} },
  },
];

async function handleToolCall(name) {
  if (name === 'sync_bryggen_open_data') {
    await syncAll();
    return 'Synced 3 OKF v0.3 reference files into workspace/bundle/references/.';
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
