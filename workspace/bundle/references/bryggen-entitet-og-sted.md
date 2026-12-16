---
type: Reference
title: Bryggen i Bergen — Forvaltningsenheter, matrikkel og terreng-/bygningshøyde
description: Åpne registerdata fra Brønnøysundregistrene og Kartverket for Stiftelsen Bryggen, Stiftelsen Bryggens Museum og Bryggens matrikkel- og LiDAR-høydedata.
tags: [bryggen, bergen, stiftelsen-bryggen, kartverket, matrikkel]
status: stable
generated: { by: bryggen-open-data-sync/1.0, at: 2026-12-15T15:46:04Z }
verified:
  - { by: bryggen-open-data-sync/1.0, at: 2026-12-15T15:46:04Z }
stale_after: 2027-02-13T15:46:04Z
sources:
  - id: brreg-stiftelsen-bryggen
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/971481803
    title: "Enhetsregisteret: Stiftelsen Bryggen (org.nr. 971481803)"
    mime_type: application/json
    retrieved_at: 2026-12-15T15:46:04Z
    x-okstudio-content-sha256: d2efb72d2e8add3b5a8b3243660d00baace2d7f60c13a3c0577ccc82505c2d0e
  - id: brreg-bryggens-museum
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/958945574
    title: "Enhetsregisteret: Stiftelsen Bryggens Museum (org.nr. 958945574)"
    mime_type: application/json
    retrieved_at: 2026-12-15T15:46:04Z
    x-okstudio-content-sha256: f7643aeb841e3a4d0780ed4f50df05ede78119706cd74bcfd5247b31bbd9eec8
  - id: kartverket-adresse-bryggen
    resource: https://ws.geonorge.no/adresser/v1/sok?sok=Bryggen%203&kommunenummer=4601&treffPerSide=1
    title: "Kartverket Vegadresse API: Bryggen 3, Bergen (gnr 167 / bnr 1595)"
    mime_type: application/json
    retrieved_at: 2026-12-15T15:46:04Z
    x-okstudio-content-sha256: 12d686af01878e9379bb2a7948a4a112a2e37d3ffbb23ad046f842ca2df1da2e
  - id: kartverket-wfs-bygningspunkt
    resource: https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typenames=app:Bygning&bbox=5.3230,60.3970,5.3256,60.3980,CRS:84&count=25
    title: "Kartverket Matrikkelen Bygningspunkt WFS: Bryggen utsnitt"
    mime_type: application/xml
    retrieved_at: 2026-12-15T15:46:04Z
    x-okstudio-content-sha256: 400e1520d762c96df88a047ed91025c15b47a060f416dcf8a5c914a44bc409d0
  - id: kartverket-hoydedata-dtm1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?nord=60.397408&ost=5.323046&koordsys=4258
    title: Kartverket Høydedata (DTM1 terrengmodell) ved Bryggen
    mime_type: application/json
    retrieved_at: 2026-12-15T15:46:04Z
    x-okstudio-content-sha256: 3baccccd932808930d795a39fb4e0626bd547177c34e70817ca133a1b848fb8a
  - id: kartverket-hoydedata-dom1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?nord=60.397408&ost=5.323046&koordsys=4258
    title: Kartverket Høydedata (DOM1 overflatemodell) ved Bryggen
    mime_type: application/json
    retrieved_at: 2026-12-15T15:46:04Z
    x-okstudio-content-sha256: 0f026b7d004598d06f6286b53bb9c4511b1322f3d1720b41512bc5df9d7ce76a
x-license: NLOD-2.0
---

# Bryggen i Bergen — Forvaltningsenheter og fysiske stedsdata

## 1. Stiftelsen Bryggen (Brønnøysundregistrene)
- **Navn:** STIFTELSEN BRYGGEN (org.nr. `971481803`, Stiftelse)[^brreg-stiftelsen-bryggen].
- **Stiftelsesdato:** 1962-11-27; registrert i Stiftelsesregisteret og Frivillighetsregisteret[^brreg-stiftelsen-bryggen].
- **Formål / aktivitet:** Bevare den del av Bryggen i Bergen som har antikvarisk verdi.[^brreg-stiftelsen-bryggen].
- **Næringskode:** 91.220 — Drift av historiske steder og monumenter[^brreg-stiftelsen-bryggen].
- **Antall ansatte:** 19[^brreg-stiftelsen-bryggen].
- **Forretningsadresse:** Bredsgården, 5003 BERGEN (kommunenummer `4601`)[^brreg-stiftelsen-bryggen].

## 2. Stiftelsen Bryggens Museum (Brønnøysundregistrene)
- **Navn:** STIFTELSEN BRYGGENS MUSEUM (org.nr. `958945574`, Stiftelse)[^brreg-bryggens-museum].
- **Stiftelsesdato:** 1968-03-18[^brreg-bryggens-museum].
- **Næringskode:** 91.212 — Drift av kulturhistoriske museer[^brreg-bryggens-museum].
- **Forretningsadresse:** Bryggen, Dreggsallmenningen 3, 5003 BERGEN[^brreg-bryggens-museum].

## 3. Matrikkel, bygningsmasse og LiDAR-høydedata (Kartverket)
- **Vegadresse (eksempel):** Bryggen 3, 5003 BERGEN (gnr 167 / bnr 1595, koordinat 60.39603° N, 5.32576° Ø)[^kartverket-adresse-bryggen].
- **Matrikkelen Bygningspunkt (WFS-utsnitt):** 25 registrerte bygningspunkter i utsnittet (`5.3230–5.3256° Ø, 60.3970–60.3980° N`), hvorav 24 er merket med `harKulturminne=true` (bygningstyper bl.a. 329, 322, 239, 311, 531, 539)[^kartverket-wfs-bygningspunkt].
- **Terreng- og takhøyde (LiDAR DTM1 vs. DOM1 ved `60.39741° N, 5.32305° Ø`):**
  - Bakkenivå (`dtm1`): **1.43 moh.** (terrengtype: `BymessigBebyggelse`)[^kartverket-hoydedata-dtm1].
  - Overflate-/takhøyde (`dom1`): **13.18 moh.**[^kartverket-hoydedata-dom1].
  - Beregnet bygningshøyde over bakken (`DOM1 − DTM1`): **ca. 11.75 m**[^kartverket-hoydedata-dtm1][^kartverket-hoydedata-dom1].

---

[^brreg-stiftelsen-bryggen]: Enhetsregisteret: Stiftelsen Bryggen (org.nr. 971481803)
[^brreg-bryggens-museum]: Enhetsregisteret: Stiftelsen Bryggens Museum (org.nr. 958945574)
[^kartverket-adresse-bryggen]: Kartverket Vegadresse API: Bryggen 3, Bergen (gnr 167 / bnr 1595)
[^kartverket-wfs-bygningspunkt]: Kartverket Matrikkelen Bygningspunkt WFS: Bryggen utsnitt
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata (DTM1 terrengmodell) ved Bryggen
[^kartverket-hoydedata-dom1]: Kartverket Høydedata (DOM1 overflatemodell) ved Bryggen
