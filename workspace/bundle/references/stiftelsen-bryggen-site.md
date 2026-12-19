---
type: Reference
title: Stiftelsen Bryggen — Enhetsregisteret og stedsdata (Bredsgården, Bergen)
description: Offisielle enhetsdata fra Brønnøysundregistrene samt adresse- og høydedata (DTM1/DOM1) fra Kartverket for Stiftelsen Bryggen og Bredsgården på Bryggen i Bergen.
tags: [stiftelsen-bryggen, brreg, kartverket, bergen]
status: stable
generated: { by: bryggen-open-data-sync/1.0, at: 2026-12-19T12:50:59Z }
verified:
  - { by: bryggen-open-data-sync/1.0, at: 2026-12-19T12:50:59Z }
stale_after: 2027-03-19T12:50:59Z
sources:
  - id: brreg-stiftelsen-bryggen
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/971481803
    title: "Brønnøysundregistrene — Enhetsregisteret: Stiftelsen Bryggen (org.nr. 971 481 803)"
    mime_type: application/json
    retrieved_at: 2026-12-19T12:50:59Z
    x-okstudio-content-sha256: d2efb72d2e8add3b5a8b3243660d00baace2d7f60c13a3c0577ccc82505c2d0e
  - id: kartverket-adresse-bredsgarden
    resource: https://ws.geonorge.no/adresser/v1/sok?adressenavn=Bredsg%C3%A5rden&nummer=1&kommunenummer=4601&treffPerSide=1
    title: Kartverket Geonorge Adresse-API — Bredsgården 1, Bergen (gnr. 167 / bnr. 1627)
    mime_type: application/json
    retrieved_at: 2026-12-19T12:50:59Z
    x-okstudio-content-sha256: f25f793b46920b19d2fb783f71ada5ba9ce3f446c931899ae497f670a411f536
  - id: kartverket-hoydedata-dtm1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=60.39725327160325&ost=5.323300322725996
    title: Kartverket Høydedata API (DTM1 terrengmodell) — Bredsgården 1, Bergen
    mime_type: application/json
    retrieved_at: 2026-12-19T12:50:59Z
    x-okstudio-content-sha256: c4848a88aa2dad8ffba1f1749df7ab5b420889e912c5af4e97d5ee83a9ed0f53
  - id: kartverket-hoydedata-dom1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=60.39725327160325&ost=5.323300322725996
    title: Kartverket Høydedata API (DOM1 overflatemodell) — Bredsgården 1, Bergen
    mime_type: application/json
    retrieved_at: 2026-12-19T12:50:59Z
    x-okstudio-content-sha256: 7d07972bc0e203bfa545e55cd38ad014a7344e2a1b560d2645677785258e5670
x-okstudio-license: NLOD 2.0 / CC BY 4.0 (Kartverket)
---

# Stiftelsen Bryggen — Enhetsregisteret og stedsdata

## Enhetsregisteret (Brønnøysundregistrene)

- **Navn:** STIFTELSEN BRYGGEN[^brreg-stiftelsen-bryggen]
- **Organisasjonsnummer:** 971481803[^brreg-stiftelsen-bryggen]
- **Organisasjonsform:** Stiftelse (STI)[^brreg-stiftelsen-bryggen]
- **Stiftelsesdato:** 1962-11-27 (registrert i Enhetsregisteret 1995-03-12)[^brreg-stiftelsen-bryggen]
- **Aktivitet / formål:** Bevare den del av Bryggen i Bergen som har antikvarisk verdi.[^brreg-stiftelsen-bryggen]
- **Næringskode:** 91.220 — Drift av historiske steder og monumenter[^brreg-stiftelsen-bryggen]
- **Antall ansatte:** 19 (registrert 2026-10-13)[^brreg-stiftelsen-bryggen]
- **Forretningsadresse:** Bredsgården, 5003 BERGEN (kommunenummer 4601)[^brreg-stiftelsen-bryggen]
- **Postadresse:** Bredsgården 6, 5003 BERGEN[^brreg-stiftelsen-bryggen]
- **Siste innsendte årsregnskap:** 2025[^brreg-stiftelsen-bryggen]

## Steds-, matrikkel- og høydedata (Kartverket Geonorge)

- **Adresse:** Bredsgården 1, 5003 BERGEN (Bergen kommune, 4601)[^kartverket-adresse-bredsgarden]
- **Matrikkel:** Gårdsnummer 167, bruksnummer 1627[^kartverket-adresse-bredsgarden]
- **Koordinater (EPSG:4258):** 60.397253° N, 5.323300° Ø[^kartverket-adresse-bredsgarden]
- **Terrenghøyde (DTM1):** 1.14 moh. (terrengtype: ukjent, datakilde: undefined)[^kartverket-hoydedata-dtm1]
- **Overflatehøyde (DOM1):** 11.03 moh. (datakilde: undefined)[^kartverket-hoydedata-dom1]
- **Beregnet bygnings-/takhøyde (DOM1 − DTM1):** ca. 9.89 m over terreng ved Bredsgården 1[^kartverket-hoydedata-dtm1][^kartverket-hoydedata-dom1]

[^brreg-stiftelsen-bryggen]: Brønnøysundregistrene — Enhetsregisteret: Stiftelsen Bryggen (org.nr. 971 481 803)
[^kartverket-adresse-bredsgarden]: Kartverket Geonorge Adresse-API — Bredsgården 1, Bergen (gnr. 167 / bnr. 1627)
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata API (DTM1 terrengmodell) — Bredsgården 1, Bergen
[^kartverket-hoydedata-dom1]: Kartverket Høydedata API (DOM1 overflatemodell) — Bredsgården 1, Bergen
