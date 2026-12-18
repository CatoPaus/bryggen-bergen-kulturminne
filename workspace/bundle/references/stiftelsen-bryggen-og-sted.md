---
type: Reference
title: Stiftelsen Bryggen, Bryggens Museum og stedfesting/høydedata for Bryggen i Bergen
description: Offisielle enhetsdata fra Brønnøysundregistrene for Stiftelsen Bryggen og Stiftelsen Bryggens Museum, samt adresse- og LiDAR-høydedata (DTM/DOM) fra Kartverket for Bryggen i Bergen.
tags: [stiftelsen-bryggen, brreg, kartverket, hoydedata, bergen]
status: stable
generated: { by: bryggen-open-data-sync/1.0, at: 2026-12-18T06:44:56Z }
verified:
  - { by: bryggen-open-data-sync/1.0, at: 2026-12-18T06:44:56Z }
stale_after: 2027-02-16T06:44:56Z
sources:
  - id: brreg-stiftelsen-bryggen
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/971481803
    title: "Brønnøysundregistrene – Enhetsregisteret: Stiftelsen Bryggen (971481803)"
    mime_type: application/json
    retrieved_at: 2026-12-18T06:44:56Z
    x-okstudio-content-sha256: d2efb72d2e8add3b5a8b3243660d00baace2d7f60c13a3c0577ccc82505c2d0e
  - id: brreg-bryggens-museum
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/958945574
    title: "Brønnøysundregistrene – Enhetsregisteret: Stiftelsen Bryggens Museum (958945574)"
    mime_type: application/json
    retrieved_at: 2026-12-18T06:44:56Z
    x-okstudio-content-sha256: f7643aeb841e3a4d0780ed4f50df05ede78119706cd74bcfd5247b31bbd9eec8
  - id: kartverket-adresse-bryggen
    resource: https://ws.geonorge.no/adresser/v1/sok?sok=Bryggen+5+Bergen&treffPerSide=1
    title: Kartverket Adresse-API – Bryggen 5, Bergen
    mime_type: application/json
    retrieved_at: 2026-12-18T06:44:56Z
    x-okstudio-content-sha256: 4cf4ae9521d019750fe1cf0da8c888c4cd5c690a9f3b0a67a74bdda38101c651
  - id: kartverket-dtm1-bryggen
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=60.3973717&ost=5.3229854
    title: Kartverket Høydedata API – DTM1 terrenghøyde ved Bryggen (Bygning BA)
    mime_type: application/json
    retrieved_at: 2026-12-18T06:44:56Z
    x-okstudio-content-sha256: 28008ad10ab390e9dc711f41fefe18da66b15132e6412db8186a86b600ef2d03
  - id: kartverket-dom1-bryggen
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=60.3973717&ost=5.3229854
    title: Kartverket Høydedata API – DOM1 overflatehøyde ved Bryggen (Bygning BA)
    mime_type: application/json
    retrieved_at: 2026-12-18T06:44:56Z
    x-okstudio-content-sha256: 38c3b5b3b4e072bc47159c7eb28ec06ec0361e96e33b2f7ad28750e45de5d5d4
x-okstudio-license: NLOD 2.0 / CC BY 4.0
---

# Stiftelsen Bryggen, Bryggens Museum og fysisk stedfesting

## Stiftelsen Bryggen (Enhetsregisteret)[^brreg-stiftelsen-bryggen]
- **Navn:** STIFTELSEN BRYGGEN (org.nr. `971481803`, organisasjonsform: Stiftelse).
- **Stiftelsesdato:** 1962-11-27.
- **Formål/aktivitet:** Bevare den del av Bryggen i Bergen som har antikvarisk verdi..
- **Antall ansatte:** 19 (registrert 2026-10-13).
- **Næringskode:** 91.220 – Drift av historiske steder og monumenter.
- **Forretningsadresse:** Bredsgården, 5003 BERGEN (kommunenummer 4601).

## Stiftelsen Bryggens Museum (Enhetsregisteret)[^brreg-bryggens-museum]
- **Navn:** STIFTELSEN BRYGGENS MUSEUM (org.nr. `958945574`, stiftet 1968-03-18).
- **Næringskode:** 91.212 – Drift av kulturhistoriske museer.
- **Forretningsadresse:** Bryggen, Dreggsallmenningen 3, 5003 BERGEN.

## Stedfesting og LiDAR-høydedata (Kartverket)
- **Referanseadresse:** Bryggen 5, 5003 BERGEN (gnr. 167, bnr. 1595, koordinater `60.396120, 5.325535` EPSG:4258)[^kartverket-adresse-bryggen].
- **Terrenghøyde (DTM1) ved fredet frontbygning (Bygning BA, `60.397372, 5.322985`):** `1.29 moh.` (datakilde: `dtm1`)[^kartverket-dtm1-bryggen].
- **Overflatehøyde (DOM1) ved samme bygningspunkt:** `13.68 moh.` (datakilde: `dom1`) -> beregnet takhøyde over bakken (**DOM − DTM**): **`~12.39 m`**[^kartverket-dom1-bryggen].

[^brreg-stiftelsen-bryggen]: Brønnøysundregistrene – Enhetsregisteret: Stiftelsen Bryggen (971481803)
[^brreg-bryggens-museum]: Brønnøysundregistrene – Enhetsregisteret: Stiftelsen Bryggens Museum (958945574)
[^kartverket-adresse-bryggen]: Kartverket Adresse-API – Bryggen 5, Bergen
[^kartverket-dtm1-bryggen]: Kartverket Høydedata API – DTM1 terrenghøyde ved Bryggen (Bygning BA)
[^kartverket-dom1-bryggen]: Kartverket Høydedata API – DOM1 overflatehøyde ved Bryggen (Bygning BA)
