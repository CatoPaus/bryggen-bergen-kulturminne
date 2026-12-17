---
type: Reference
title: Stiftelsen Bryggen, Bryggens Museum og fysiske stedsdata (Bredsgården 6, Bergen)
description: Offisielle enhetsdata fra Brønnøysundregistrene samt adresse-, matrikkelbygnings- og LiDAR-høydedata (DTM og DOM) fra Kartverket for Bryggen i Bergen.
tags: [stiftelsen-bryggen, brreg, kartverket, hoydedata, bryggen]
status: stable
generated: { by: bryggen-open-data-sync/1.0, at: 2026-12-17T11:01:11Z }
verified:
  - { by: bryggen-open-data-sync/1.0, at: 2026-12-17T11:01:11Z }
stale_after: 2027-03-17T11:01:11Z
sources:
  - id: brreg-stiftelsen-bryggen
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/971481803
    title: Brønnøysundregistrene — Stiftelsen Bryggen (org.nr. 971 481 803)
    mime_type: application/json
    retrieved_at: 2026-12-17T11:01:11Z
    x-okstudio-content-sha256: d2efb72d2e8add3b5a8b3243660d00baace2d7f60c13a3c0577ccc82505c2d0e
  - id: brreg-bryggens-museum
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/958945574
    title: Brønnøysundregistrene — Stiftelsen Bryggens Museum (org.nr. 958 945 574)
    mime_type: application/json
    retrieved_at: 2026-12-17T11:01:11Z
    x-okstudio-content-sha256: f7643aeb841e3a4d0780ed4f50df05ede78119706cd74bcfd5247b31bbd9eec8
  - id: kartverket-adresse-bredsgarden
    resource: https://ws.geonorge.no/adresser/v1/sok?sok=Bredsg%C3%A5rden+6+Bergen
    title: Kartverket Adresse-API — Bredsgården 6, 5003 Bergen
    mime_type: application/json
    retrieved_at: 2026-12-17T11:01:11Z
    x-okstudio-content-sha256: 29ac3f4cba0ae1c9bbd80d8d1720f3ef2288a691f9e6369dfbac1d9a3fcb8d2d
  - id: kartverket-matrikkel-bryggen
    resource: https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=5.322859,60.397114,5.324459,60.398114,CRS:84&count=20
    title: Kartverket Matrikkelen Bygningspunkt WFS — Bryggen/Bredsgården
    mime_type: application/xml
    retrieved_at: 2026-12-17T11:01:11Z
    x-okstudio-content-sha256: c00e9997b7e6a2085932baa038b6ac03c06958d8793f7d10c8b404c1465b3769
  - id: kartverket-dtm1-bryggen
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?nord=60.397876&ost=5.324374&koordsys=4258
    title: Kartverket Høydedata DTM1 — Terrenghøyde ved Bryggen
    mime_type: application/json
    retrieved_at: 2026-12-17T11:01:11Z
    x-okstudio-content-sha256: bd20f1ae6d1e00da17fb4313b8a30bfb5198b9d228840bb6599e14173073dfb4
  - id: kartverket-dom1-bryggen
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?nord=60.397876&ost=5.324374&koordsys=4258
    title: Kartverket Høydedata DOM1 — Overflatehøyde (taknivå) ved Bryggen
    mime_type: application/json
    retrieved_at: 2026-12-17T11:01:11Z
    x-okstudio-content-sha256: 2cf9e25b055be1c15b1307d51518c4e5a251d9b254d92949a785043a7ea9a89a
x-okstudio-license: NLOD (Brønnøysundregistrene og Kartverket åpne data)
---

# Stiftelsen Bryggen, Bryggens Museum og fysiske stedsdata

## 1. Enhetsregisteret (Brønnøysundregistrene)

- **STIFTELSEN BRYGGEN** (org.nr. `971481803`, Stiftelse, stiftet 1962-11-27): Registrert med **19 ansatte**, næringskode `91.220` (Drift av historiske steder og monumenter), forretningsadresse **Bredsgården, 5003 BERGEN**. Formål/aktivitet: *«Bevare den del av Bryggen i Bergen som har antikvarisk verdi.»* [^brreg-stiftelsen-bryggen].
- **STIFTELSEN BRYGGENS MUSEUM** (org.nr. `958945574`, Stiftelse, stiftet 1968-03-18): Næringskode `91.212` (Drift av kulturhistoriske museer), forretningsadresse **Bryggen, Dreggsallmenningen 3, 5003 BERGEN** [^brreg-bryggens-museum].

## 2. Fysiske stedsdata, matrikkel og LiDAR-høyder (Kartverket)

- **Adresse og matrikkel**: **Bredsgården 6, 5003 BERGEN** (Bergen kommune `4601`, gnr. **167**, bnr. **1633**), representasjonspunkt `60.397614° N, 5.323659° Ø` (EPSG:4258) [^kartverket-adresse-bredsgarden].
- **Bygningspunkt (Matrikkelen WFS)**: **20 registrerte bygningspunkter** i umiddelbar nærhet av Bredsgården 6 [^kartverket-matrikkel-bryggen].
- **LiDAR terreng- og overflatehøyde (DTM1 vs. DOM1)** ved bygningspunkt `60.397876° N, 5.324374° Ø`:
  - **Terrenghøyde (DTM1)**: **4.85 moh.** (datakilde `dtm1`, terreng: land) — svært lavt kystnivå rett ved Vågen, noe som gjør Bryggen direkte utsatt for stormflo og havnivåstigning [^kartverket-dtm1-bryggen].
  - **Overflatehøyde (DOM1)**: **14.17 moh.** (datakilde `dom1`) [^kartverket-dom1-bryggen].
  - **Beregnet bygnings-/takhøyde (DOM1 − DTM1)**: ca. **9.32 m** over bakken (tilsvarende tradisjonell 2–3 etasjers hanseatisk trehusbebyggelse med saltak) [^kartverket-dtm1-bryggen] [^kartverket-dom1-bryggen].

| Bygningsnummer | Bygningstypekode | Status |
| :--- | :--- | :--- |
| 139863577 | 239 | TB |
| 139863585 | 319 | TB |
| 139863453 | 239 | TB |
| 139323610 | 649 | TB |
| 139863372 | 239 | TB |
| 139863445 | 329 | TB |
| 139863437 | 319 | TB |
| 139863461 | 329 | TB |

[^brreg-stiftelsen-bryggen]: Brønnøysundregistrene — Stiftelsen Bryggen (org.nr. 971 481 803)
[^brreg-bryggens-museum]: Brønnøysundregistrene — Stiftelsen Bryggens Museum (org.nr. 958 945 574)
[^kartverket-adresse-bredsgarden]: Kartverket Adresse-API — Bredsgården 6, 5003 Bergen
[^kartverket-matrikkel-bryggen]: Kartverket Matrikkelen Bygningspunkt WFS — Bryggen/Bredsgården
[^kartverket-dtm1-bryggen]: Kartverket Høydedata DTM1 — Terrenghøyde ved Bryggen
[^kartverket-dom1-bryggen]: Kartverket Høydedata DOM1 — Overflatehøyde (taknivå) ved Bryggen
