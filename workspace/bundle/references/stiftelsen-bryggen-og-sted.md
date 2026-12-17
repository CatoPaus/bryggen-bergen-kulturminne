---
type: Reference
title: Stiftelsen Bryggen og fysiske grunndata for Bryggen i Bergen
description: Offisielle registerdata fra Brønnøysundregistrene for Stiftelsen Bryggen samt adresse-, matrikkel- og høydedata (DTM/DOM) fra Kartverket for Bryggen i Bergen.
tags: [stiftelsen-bryggen, brreg, kartverket, hoydedata, bergen]
status: stable
generated: { by: bryggen-open-data-sync/1.0, at: 2026-12-17T06:59:00Z }
verified:
  - { by: bryggen-open-data-sync/1.0, at: 2026-12-17T06:59:00Z }
stale_after: 2027-03-17T06:59:00Z
sources:
  - id: brreg-stiftelsen-bryggen
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/971481803
    title: Enhetsregisteret — STIFTELSEN BRYGGEN (org.nr. 971 481 803)
    mime_type: application/json
    retrieved_at: 2026-12-17T06:59:00Z
    x-okstudio-content-sha256: d2efb72d2e8add3b5a8b3243660d00baace2d7f60c13a3c0577ccc82505c2d0e
  - id: kartverket-adresse-bryggen
    resource: https://ws.geonorge.no/adresser/v1/sok?adressenavn=Bryggen&kommunenummer=4601&treffPerSide=5
    title: Kartverket Adresse-API — Bryggen, Bergen (kommune 4601)
    mime_type: application/json
    retrieved_at: 2026-12-17T06:59:00Z
    x-okstudio-content-sha256: 92c80c4b2a5c7e4d8f92fc1a54b8d4a7c0bdcfcbbce77a31a750e330c79bf90b
  - id: kartverket-hoydedata-dtm1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=60.396466468400256&ost=5.324751540605512
    title: Kartverket Høydedata (DTM1 terrengmodell) — Bryggen 11, Bergen
    mime_type: application/json
    retrieved_at: 2026-12-17T06:59:00Z
    x-okstudio-content-sha256: 02a4621821a9187947b2bb374889fbc45baa0cdd775762a5ad222c979f03df09
  - id: kartverket-hoydedata-dom1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=60.396466468400256&ost=5.324751540605512
    title: Kartverket Høydedata (DOM1 overflatemodell) — Bryggen 11, Bergen
    mime_type: application/json
    retrieved_at: 2026-12-17T06:59:00Z
    x-okstudio-content-sha256: 19a3a05dc8b64f386c17c0b0056cc2509ea1e0edb6a3bdf9b0ede1289b94880c
x-okstudio-license: NLOD 2.0 (Brønnøysundregistrene & Kartverket)
---

# Stiftelsen Bryggen og fysiske grunndata for Bryggen i Bergen

## 1. Enhetsregisteret — Stiftelsen Bryggen

- **Navn:** STIFTELSEN BRYGGEN[^brreg-stiftelsen-bryggen]
- **Organisasjonsnummer:** 971481803[^brreg-stiftelsen-bryggen]
- **Organisasjonsform:** Stiftelse (STI)[^brreg-stiftelsen-bryggen]
- **Stiftelsesdato:** 1962-11-27 (registrert i Enhetsregisteret 1995-03-12)[^brreg-stiftelsen-bryggen]
- **Formål / aktivitet:** Bevare den del av Bryggen i Bergen som har antikvarisk verdi.[^brreg-stiftelsen-bryggen]
- **Næringskode:** 91.220 — Drift av historiske steder og monumenter[^brreg-stiftelsen-bryggen]
- **Antall ansatte:** 19 (registrert 2026-10-13)[^brreg-stiftelsen-bryggen]
- **Forretningsadresse:** Bredsgården, 5003 BERGEN (kommune 4601)[^brreg-stiftelsen-bryggen]
- **Nettside:** www.stiftelsenbryggen.no[^brreg-stiftelsen-bryggen]

## 2. Fysiske steds- og høydedata (Kartverket)

- **Eksempeladresse i trehusrekken:** Bryggen 11, 5003 BERGEN (gårdsnummer 167, bruksnummer 1599, kommune 4601)[^kartverket-adresse-bryggen].
- **Koordinater (EPSG:4258):** 60.396466° N, 5.324752° Ø[^kartverket-adresse-bryggen].
- **Terrenghøyde (DTM1):** 2.41 moh. — viser den svært lave, kystnære plasseringen rett ved Vågen[^kartverket-hoydedata-dtm1].
- **Overflatehøyde (DOM1):** 25.20 moh.[^kartverket-hoydedata-dom1].
- **Beregnet overflatehøyde over terreng (DOM1 − DTM1):** ca. **22.8 meter** over bakkenivå ved målepunktet[^kartverket-hoydedata-dtm1][^kartverket-hoydedata-dom1].

[^brreg-stiftelsen-bryggen]: Enhetsregisteret — STIFTELSEN BRYGGEN (org.nr. 971 481 803)
[^kartverket-adresse-bryggen]: Kartverket Adresse-API — Bryggen, Bergen (kommune 4601)
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata (DTM1 terrengmodell) — Bryggen 11, Bergen
[^kartverket-hoydedata-dom1]: Kartverket Høydedata (DOM1 overflatemodell) — Bryggen 11, Bergen
