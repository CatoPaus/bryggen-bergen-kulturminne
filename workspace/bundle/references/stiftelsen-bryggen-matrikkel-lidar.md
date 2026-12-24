---
type: Reference
title: Stiftelsen Bryggen — Enhetsregisteret, matrikkelbygninger og LiDAR høydedata (DTM1/DOM1)
description: Offisielle enhets- og underenhetsdata fra Brønnøysundregistrene samt matrikkel-, bygningspunkt- og luftbårne LiDAR terreng-/overflatehøyder (DTM1 og DOM1) fra Kartverket Geonorge for Stiftelsen Bryggen og Bredsgården.
tags: [stiftelsen-bryggen, brreg, kartverket, matrikkel, lidar, dtm1, dom1]
status: stable
generated: { by: bryggen-open-data-sync/1.0, at: 2026-12-22T13:02:10Z }
verified:
  - { by: bryggen-open-data-sync/1.0, at: 2026-12-22T13:02:10Z }
stale_after: 2027-03-22T13:02:10Z
sources:
  - id: brreg-enhet-971481803
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/971481803
    title: Brønnøysundregistrene Enhetsregisteret — STIFTELSEN BRYGGEN (org.nr. 971 481 803)
    mime_type: application/json
    retrieved_at: 2026-12-22T13:02:10Z
    x-okstudio-content-sha256: d2efb72d2e8add3b5a8b3243660d00baace2d7f60c13a3c0577ccc82505c2d0e
  - id: brreg-underenhet-974184052
    resource: https://data.brreg.no/enhetsregisteret/api/underenheter/974184052
    title: Brønnøysundregistrene Underenhet — STIFTELSEN BRYGGEN (org.nr. 974 184 052)
    mime_type: application/json
    retrieved_at: 2026-12-22T13:02:10Z
    x-okstudio-content-sha256: 529e244c7c194eaea86b8e6eca2cc5462f440577c111193613a843e2fa410d41
  - id: kartverket-adresse-bredsgarden-1
    resource: https://ws.geonorge.no/adresser/v1/sok?adressenavn=Bredsg%C3%A5rden&nummer=1&kommunenummer=4601&treffPerSide=1
    title: Kartverket Geonorge Adresse-API — Bredsgården 1, 5003 Bergen
    mime_type: application/json
    retrieved_at: 2026-12-22T13:02:10Z
    x-okstudio-content-sha256: f25f793b46920b19d2fb783f71ada5ba9ce3f446c931899ae497f670a411f536
  - id: kartverket-wfs-bygningspunkt-bredsgarden
    resource: https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Bygning&bbox=5.3228,60.3970,5.3245,60.3978,CRS:84&count=25
    title: Kartverket Matrikkelen - Bygningspunkt WFS (Bredsgården / Bugården utsnitt)
    mime_type: application/xml
    retrieved_at: 2026-12-22T13:02:10Z
    x-okstudio-content-sha256: acf7bb9b475533261a6e8e5a516116ddfbb23015d444840c96e8c3c60b46f5fe
  - id: kartverket-dtm1-bredsgarden
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=60.39725327160325&ost=5.323300322725996
    title: Kartverket Høydedata API (DTM1 terrengmodell) — Bredsgården 1
    mime_type: application/json
    retrieved_at: 2026-12-22T13:02:10Z
    x-okstudio-content-sha256: c4848a88aa2dad8ffba1f1749df7ab5b420889e912c5af4e97d5ee83a9ed0f53
  - id: kartverket-dom1-bredsgarden
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=60.39725327160325&ost=5.323300322725996
    title: Kartverket Høydedata API (DOM1 overflatemodell) — Bredsgården 1
    mime_type: application/json
    retrieved_at: 2026-12-22T13:02:10Z
    x-okstudio-content-sha256: 7d07972bc0e203bfa545e55cd38ad014a7344e2a1b560d2645677785258e5670
  - id: kartverket-dtm1-bygning-ba
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=60.397408&ost=5.323046
    title: Kartverket Høydedata API (DTM1 terrengmodell) — Sjøstove Bygning BA (bygningsnr. 139863674)
    mime_type: application/json
    retrieved_at: 2026-12-22T13:02:10Z
    x-okstudio-content-sha256: 3baccccd932808930d795a39fb4e0626bd547177c34e70817ca133a1b848fb8a
  - id: kartverket-dom1-bygning-ba
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=60.397408&ost=5.323046
    title: Kartverket Høydedata API (DOM1 overflatemodell) — Sjøstove Bygning BA (bygningsnr. 139863674)
    mime_type: application/json
    retrieved_at: 2026-12-22T13:02:10Z
    x-okstudio-content-sha256: 0f026b7d004598d06f6286b53bb9c4511b1322f3d1720b41512bc5df9d7ce76a
x-okstudio-license: NLOD 2.0 / CC BY 4.0 (Brønnøysundregistrene & Kartverket)
---

# Stiftelsen Bryggen — Enhetsregisteret, matrikkelbygninger og LiDAR høydedata

## 1. Juridisk enhet og driftsenhet (Brønnøysundregistrene)

- **Hovedenhet:** **STIFTELSEN BRYGGEN** — org.nr. `971481803`, organisasjonsform `STI` (Stiftelse), institusjonell sektorkode `7000` (Ideelle organisasjoner)[^brreg-enhet-971481803].
- **Stiftelsesdato og registrering:** Stiftet `1962-11-27` (etter storbrannen i 1955), registrert i Enhetsregisteret `1995-03-12`, grunnkapital `200000 NOK` (fullt innbetalt), siste innsendte årsregnskap `2025`[^brreg-enhet-971481803].
- **Vedtektsfestet aktivitet og næringskode:** *«Bevare den del av Bryggen i Bergen som har antikvarisk verdi.»* — næringskode `91.220` (Drift av historiske steder og monumenter), frivillig MVA-registrert som *Utleier av bygg eller anlegg*, registrert i Stiftelsesregisteret og Frivillighetsregisteret[^brreg-enhet-971481803].
- **Underenhet (driftssted):** **STIFTELSEN BRYGGEN** — org.nr. `974184052` (`BEDR`), oppstartsdato `1988-01-01`, **19 ansatte** (oppdatert `2026-10-12`), beliggenhetsadresse `Bredsgården, 5003 BERGEN` (kommunenr. `4601`)[^brreg-underenhet-974184052].

## 2. Matrikkel, bygningspunkt og LiDAR terreng-/takprofil (Kartverket Geonorge)

- **Matrikkeladresse Bredsgården 1:** Gårdsnummer `167`, bruksnummer `1627`, kommunenummer `4601` (BERGEN), postnummer `5003 BERGEN`[^kartverket-adresse-bredsgarden-1].
- **Matrikkel bygningspunktsøk (`5.3228–5.3245° Ø, 60.3970–60.3978° N`):** **25** registrerte matrikkelbygninger i utsnittet, hvorav **25** er flagget med `harKulturminne=true` og **24** med `harSefrakminne=true`[^kartverket-wfs-bygningspunkt-bredsgarden].
- **Paret LiDAR DTM1 / DOM1 ved Bredsgården 1 (`60.397253° N, 5.323300° Ø`):** Terrenghøyde `DTM1 = 1.14 moh.`[^kartverket-dtm1-bredsgarden], overflatehøyde `DOM1 = 11.03 moh.`[^kartverket-dom1-bredsgarden] → beregnet bygningshøyde over terreng **`9.89 m`**.
- **Paret LiDAR DTM1 / DOM1 ved front-sjøstove `Bygning BA` (`bygningsnr. 139863674`, `60.397408° N, 5.323046° Ø`):** Terrenghøyde `DTM1 = 1.43 moh.` (lavt kaifrontnivå direkte over vannmettede middelalderske kulturlag)[^kartverket-dtm1-bygning-ba], overflate-/mønehøyde `DOM1 = 13.18 moh.`[^kartverket-dom1-bygning-ba] → beregnet tak-/mønehøyde over terreng **`11.75 m`**.

[^brreg-enhet-971481803]: Brønnøysundregistrene Enhetsregisteret — STIFTELSEN BRYGGEN (org.nr. 971 481 803)
[^brreg-underenhet-974184052]: Brønnøysundregistrene Underenhet — STIFTELSEN BRYGGEN (org.nr. 974 184 052)
[^kartverket-adresse-bredsgarden-1]: Kartverket Geonorge Adresse-API — Bredsgården 1, 5003 Bergen
[^kartverket-wfs-bygningspunkt-bredsgarden]: Kartverket Matrikkelen - Bygningspunkt WFS (Bredsgården / Bugården utsnitt)
[^kartverket-dtm1-bredsgarden]: Kartverket Høydedata API (DTM1 terrengmodell) — Bredsgården 1
[^kartverket-dom1-bredsgarden]: Kartverket Høydedata API (DOM1 overflatemodell) — Bredsgården 1
[^kartverket-dtm1-bygning-ba]: Kartverket Høydedata API (DTM1 terrengmodell) — Sjøstove Bygning BA (bygningsnr. 139863674)
[^kartverket-dom1-bygning-ba]: Kartverket Høydedata API (DOM1 overflatemodell) — Sjøstove Bygning BA (bygningsnr. 139863674)
