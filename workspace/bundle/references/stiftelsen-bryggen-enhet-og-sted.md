---
type: Reference
title: Stiftelsen Bryggen, Stiftelsen Bryggens Museum og fysisk stedfesting (Bredsgården 6, Bergen)
description: Offisielle nøkkeldata fra Brønnøysundregistrene og Kartverket (adresse, matrikkel og LiDAR DTM/DOM-høydedata) for Bryggen i Bergen.
tags: [stiftelsen-bryggen, brreg, kartverket, bergen]
status: stable
generated: { by: bryggen-open-data-sync/1.0, at: 2026-12-14T11:21:56Z }
verified:
  - { by: bryggen-open-data-sync/1.0, at: 2026-12-14T11:21:56Z }
stale_after: 2027-03-14T11:21:56Z
sources:
  - id: brreg-stiftelsen-bryggen
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/971481803
    title: "Enhetsregisteret: STIFTELSEN BRYGGEN (org.nr. 971481803)"
    mime_type: application/json
    retrieved_at: 2026-12-14T11:21:56Z
    x-content-sha256: d2efb72d2e8add3b5a8b3243660d00baace2d7f60c13a3c0577ccc82505c2d0e
  - id: brreg-bryggens-museum
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/958945574
    title: "Enhetsregisteret: STIFTELSEN BRYGGENS MUSEUM (org.nr. 958945574)"
    mime_type: application/json
    retrieved_at: 2026-12-14T11:21:56Z
    x-content-sha256: f7643aeb841e3a4d0780ed4f50df05ede78119706cd74bcfd5247b31bbd9eec8
  - id: kartverket-adresse-bredsgarden
    resource: https://ws.geonorge.no/adresser/v1/sok?sok=Bredsg%C3%A5rden%206%20Bergen
    title: "Kartverket Adresser: Bredsgården 6, 5003 Bergen"
    mime_type: application/json
    retrieved_at: 2026-12-14T11:21:56Z
    x-content-sha256: 84d0f41fc415a5cbefb9c40dbec0712bba46bd8c4793999974bfad56b7761d42
  - id: kartverket-hoyde-dtm
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?nord=60.3976137338625&ost=5.32365926429345&koordsys=4326
    title: "Kartverket Høydedata (DTM1 terrenghøyde): Bredsgården 6, Bergen"
    mime_type: application/json
    retrieved_at: 2026-12-14T11:21:56Z
    x-content-sha256: ce14254ed10fbe4532e65abdf5c89980fb3e15d471a62eacd63a30045090553e
  - id: kartverket-hoyde-dom
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?nord=60.3976137338625&ost=5.32365926429345&koordsys=4326
    title: "Kartverket Høydedata (DOM1 overflatehøyde): Bredsgården 6, Bergen"
    mime_type: application/json
    retrieved_at: 2026-12-14T11:21:56Z
    x-content-sha256: 8e4ece3416f6766f95c067dad9ec982708445bcf81d78b75ff886ca4d2010c93
x-license: NLOD-2.0
---

# Stiftelsen Bryggen, Stiftelsen Bryggens Museum og fysisk stedfesting

## 1. Juridiske enheter (Brønnøysundregistrene)

- **STIFTELSEN BRYGGEN** (org.nr. `971481803`, organisasjonsform: Stiftelse): stiftet `1962-11-27`, registrert i Enhetsregisteret `1995-03-12`, 19 ansatte, næringskode `91.220` (Drift av historiske steder og monumenter), forretningsadresse Bredsgården, 5003 BERGEN. Formål/aktivitet: Bevare den del av Bryggen i Bergen som har antikvarisk verdi.[^brreg-stiftelsen-bryggen].
- **STIFTELSEN BRYGGENS MUSEUM** (org.nr. `958945574`, organisasjonsform: Stiftelse): næringskode `91.212` (Drift av kulturhistoriske museer), forretningsadresse Bryggen, Dreggsallmenningen 3, 5003 BERGEN. Formål: forvalte og sikre museumsbygning for det arkeologiske middelaldermaterialet fra Bryggen[^brreg-bryggens-museum].

## 2. Adresse, matrikkel og LiDAR-høydedata (Kartverket)

- **Vegadresse og matrikkel:** Bredsgården 6, 5003 BERGEN (BERGEN, kommunenummer `4601`, gnr. `167` / bnr. `1633`), koordinater `60.397614° N, 5.323659° Ø` (EPSG:4258)[^kartverket-adresse-bredsgarden].
- **Terreng- og bygningshøyde (LiDAR DTM1 vs. DOM1):** Terrenghøyde (DTM1) er **1.84 moh.** (lavtliggende bryggefront mot Vågen)[^kartverket-hoyde-dtm], mens overflatehøyde (DOM1) på bygningen er **11.91 moh.**[^kartverket-hoyde-dom], som gir en beregnet tak-/mønehøyde over terreng (`DOM − DTM`) på ca. **10.07 meter**.

[^brreg-stiftelsen-bryggen]: Enhetsregisteret: STIFTELSEN BRYGGEN (org.nr. 971481803)
[^brreg-bryggens-museum]: Enhetsregisteret: STIFTELSEN BRYGGENS MUSEUM (org.nr. 958945574)
[^kartverket-adresse-bredsgarden]: Kartverket Adresser: Bredsgården 6, 5003 Bergen
[^kartverket-hoyde-dtm]: Kartverket Høydedata (DTM1 terrenghøyde): Bredsgården 6, Bergen
[^kartverket-hoyde-dom]: Kartverket Høydedata (DOM1 overflatehøyde): Bredsgården 6, Bergen
