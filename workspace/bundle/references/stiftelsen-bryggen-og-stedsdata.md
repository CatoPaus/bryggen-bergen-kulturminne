---
type: Reference
title: Stiftelsen Bryggen og fysiske matrikkel-/høydedata for Bryggen i Bergen
description: Offisielle enhetsdata for Stiftelsen Bryggen fra Brønnøysundregistrene kombinert med åpne matrikkel-, adresse- og LiDAR-høydedata fra Kartverket.
tags: [stiftelsen-bryggen, brreg, kartverket, matrikkel, bergen]
status: stable
generated: { by: bryggen-open-data-sync/1.0, at: 2026-12-13T14:41:07Z }
verified:
  - { by: bryggen-open-data-sync/1.0, at: 2026-12-13T14:41:07Z }
stale_after: 2027-03-13T14:41:07Z
sources:
  - id: brreg-stiftelsen-bryggen
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/971481803
    title: "Brønnøysundregistrene — Enhetsregisteret: Stiftelsen Bryggen (971 481 803)"
    mime_type: application/json
    retrieved_at: 2026-12-13T14:41:07Z
    x-content-sha256: d2efb72d2e8add3b5a8b3243660d00baace2d7f60c13a3c0577ccc82505c2d0e
  - id: kartverket-adresse-bryggen
    resource: https://ws.geonorge.no/adresser/v1/sok?sok=Bryggen&kommunenummer=4601&treffPerSide=5
    title: Kartverket Adresse-API — Bryggen, Bergen (4601)
    mime_type: application/json
    retrieved_at: 2026-12-13T14:41:07Z
    x-content-sha256: 5f9815f46ea0d91a634086761b7fcb2e550e1a5ad5e7d21f9e826807670614ae
  - id: kartverket-hoydedata-dtm
    resource: https://ws.geonorge.no/hoydedata/v1/punkt?nord=60.397655&ost=5.325798&koordsys=4258
    title: Kartverket Høydedata DTM1 — Terrenghøyde Bryggen, Bergen
    mime_type: application/json
    retrieved_at: 2026-12-13T14:41:07Z
    x-content-sha256: d38b0fb466356ae6c588c9b459498dc8663a638f5a4d7ea0c3b8119cd15974b4
  - id: kartverket-hoydedata-dom
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?nord=60.397655&ost=5.325798&koordsys=4258
    title: Kartverket Høydedata DOM1 — Overflatehøyde Bryggen, Bergen
    mime_type: application/json
    retrieved_at: 2026-12-13T14:41:07Z
    x-content-sha256: b4e6e1e74733a6655b962f17819a538d04b502b504c1284ae74a15172fc715ef
  - id: kartverket-matrikkelen-bygningspunkt
    resource: https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typenames=app:Bygning&count=15&bbox=5.32355,60.39527,5.32595,60.39767,CRS:84
    title: Kartverket Matrikkelen Bygningspunkt WFS — Bryggen, Bergen
    mime_type: application/xml
    retrieved_at: 2026-12-13T14:41:07Z
    x-content-sha256: 6ee225a07c439384596a82b839842b865e4a4aaf1909e05d73fffc71a2700d9e
x-license: NLOD 2.0 / CC BY 4.0
---

# Stiftelsen Bryggen og fysiske stedsdata for Bryggen i Bergen

## 1. Enhetsregisteret (Brønnøysundregistrene)

- **Navn:** STIFTELSEN BRYGGEN[^brreg-stiftelsen-bryggen]
- **Organisasjonsnummer:** 971481803[^brreg-stiftelsen-bryggen]
- **Organisasjonsform:** Stiftelse (STI)[^brreg-stiftelsen-bryggen]
- **Formål / aktivitet:** Bevare den del av Bryggen i Bergen som har antikvarisk verdi.[^brreg-stiftelsen-bryggen]
- **Antall ansatte:** 19[^brreg-stiftelsen-bryggen]
- **Forretningsadresse:** Bredsgården, 5003 BERGEN (kommune 4601 BERGEN)[^brreg-stiftelsen-bryggen]
- **Stiftelsesdato:** 1962-11-27[^brreg-stiftelsen-bryggen]
- **Næringskode:** 91.220 — Drift av historiske steder og monumenter[^brreg-stiftelsen-bryggen]

## 2. Fysiske steds-, matrikkel- og LiDAR-høydedata (Kartverket)

- **Eksempeladresse:** Bryggen 11, 5003 BERGEN (gnr. 167 / bnr. 1599, kommunenummer 4601)[^kartverket-adresse-bryggen]
- **Koordinater (ETRS89 / EPSG:4258):** 60.396466468400256 N, 5.324751540605512 Ø[^kartverket-adresse-bryggen]
- **Matrikkelen bygningspunkter i utsnitt rundt Bryggen:** 15 registrerte bygningspunkter i søkeboks (eksempel bygningsnr. 139322886 ved 60.397655 N, 5.325798 Ø)[^kartverket-matrikkelen-bygningspunkt]
- **Terrenghøyde (DTM1):** 12.95 moh. (terrengtype: BymessigBebyggelse)[^kartverket-hoydedata-dtm]
- **Overflatehøyde (DOM1) ved bygningspunkt:** 22.96 moh.[^kartverket-hoydedata-dom]
- **Beregnet bygnings-/takhøyde (DOM1 − DTM1):** 10.01 m[^kartverket-hoydedata-dtm][^kartverket-hoydedata-dom]

[^brreg-stiftelsen-bryggen]: Brønnøysundregistrene — Enhetsregisteret: Stiftelsen Bryggen (971 481 803)
[^kartverket-adresse-bryggen]: Kartverket Adresse-API — Bryggen, Bergen (4601)
[^kartverket-hoydedata-dtm]: Kartverket Høydedata DTM1 — Terrenghøyde Bryggen, Bergen
[^kartverket-hoydedata-dom]: Kartverket Høydedata DOM1 — Overflatehøyde Bryggen, Bergen
[^kartverket-matrikkelen-bygningspunkt]: Kartverket Matrikkelen Bygningspunkt WFS — Bryggen, Bergen
