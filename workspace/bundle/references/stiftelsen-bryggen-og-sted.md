---
type: Reference
title: Stiftelsen Bryggen, Stiftelsen Bryggens Museum og stedfesting (Bredsgården 6, Bergen)
description: Offisielle enhets-, adresse- og høydedata (DTM1/DOM1) for Stiftelsen Bryggen og Bryggen i Bergen.
tags: [stiftelsen-bryggen, bryggen, brreg, kartverket, hoydedata]
status: stable
generated: { by: bryggen-open-data-sync/1.0, at: 2026-12-16T09:39:24Z }
verified:
  - { by: bryggen-open-data-sync/1.0, at: 2026-12-16T09:39:24Z }
stale_after: 2027-06-14T09:39:24Z
sources:
  - id: brreg-stiftelsen-bryggen
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/971481803
    title: "Enhetsregisteret: STIFTELSEN BRYGGEN (org.nr. 971481803)"
    mime_type: application/json
    retrieved_at: 2026-12-16T09:39:24Z
    x-okstudio-content-sha256: d2efb72d2e8add3b5a8b3243660d00baace2d7f60c13a3c0577ccc82505c2d0e
  - id: brreg-bryggens-museum
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/958945574
    title: "Enhetsregisteret: STIFTELSEN BRYGGENS MUSEUM (org.nr. 958945574)"
    mime_type: application/json
    retrieved_at: 2026-12-16T09:39:24Z
    x-okstudio-content-sha256: f7643aeb841e3a4d0780ed4f50df05ede78119706cd74bcfd5247b31bbd9eec8
  - id: kartverket-adresse-bredsgarden6
    resource: https://ws.geonorge.no/adresser/v1/sok?sok=Bredsg%C3%A5rden%206%20Bergen&treffPerSide=1
    title: "Kartverket Adresser: Bredsgården 6, 5003 Bergen"
    mime_type: application/json
    retrieved_at: 2026-12-16T09:39:24Z
    x-okstudio-content-sha256: ab81f3de5340eb063a54c470f31eef907eb70781c0a6b9783d13f6eb490c9949
  - id: kartverket-hoydedata-dtm1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?koordsys=4258&nord=60.3976137338625&ost=5.32365926429345
    title: "Kartverket Høydedata DTM1 (terrenghøyde): Bredsgården 6"
    mime_type: application/json
    retrieved_at: 2026-12-16T09:39:24Z
    x-okstudio-content-sha256: 7ed9bf60b069627f187b77aae317c59a2660004ae2c4cebbfbe68c418e69195c
  - id: kartverket-hoydedata-dom1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?koordsys=4258&nord=60.3976137338625&ost=5.32365926429345
    title: "Kartverket Høydedata DOM1 (overflatehøyde): Bredsgården 6"
    mime_type: application/json
    retrieved_at: 2026-12-16T09:39:24Z
    x-okstudio-content-sha256: 65d4d229474fc3b6e52b1a162204e08386d61fac487681dc9ee363d399204907
x-okstudio-license: NLOD 2.0 / CC BY 4.0
---

# Stiftelsen Bryggen og stedfesting (Bryggen i Bergen)

## 1. Enhetsregisteret (Brønnøysundregistrene)

- **STIFTELSEN BRYGGEN** (org.nr. `971481803`, organisasjonsform: Stiftelse): stiftet **1962-11-27**, registrert med **19 ansatte**, næringskode `91.220` (Drift av historiske steder og monumenter), forretningsadresse Bredsgården, 5003 BERGEN (kommune 4601)[^brreg-stiftelsen-bryggen].
  - Aktivitet: Bevare den del av Bryggen i Bergen som har antikvarisk verdi.[^brreg-stiftelsen-bryggen].
- **STIFTELSEN BRYGGENS MUSEUM** (org.nr. `958945574`, organisasjonsform: Stiftelse): stiftet **1968-03-18**, næringskode `91.212` (Drift av kulturhistoriske museer), forretningsadresse Bryggen, Dreggsallmenningen 3, 5003 BERGEN[^brreg-bryggens-museum].

## 2. Stedfesting og høydedata (Kartverket / Geonorge)

- **Adresse og matrikkel:** Bredsgården 6, 5003 BERGEN (Bergen kommune `4601`, gårdsnummer `167`, bruksnummer `1633`, koordinater `60.397614 N, 5.323659 Ø` i EPSG:4258)[^kartverket-adresse-bredsgarden6].
- **Terrenghøyde (DTM1):** `1.84 m` over havet (lavtliggende bryggenivå langs Vågen, sårbart for stormflo og havnivåstigning)[^kartverket-hoydedata-dtm1].
- **Overflatehøyde (DOM1) og estimert bygningshøyde:** `11.91 m` over havet, som gir en estimert tak-/bygningshøyde (`DOM1 - DTM1`) på ca. **10.07 m** over terreng ved Bredsgården 6 (karakteristisk 2–3-etasjes tregård med bratt saltak)[^kartverket-hoydedata-dom1].

[^brreg-stiftelsen-bryggen]: Enhetsregisteret: STIFTELSEN BRYGGEN (org.nr. 971481803)
[^brreg-bryggens-museum]: Enhetsregisteret: STIFTELSEN BRYGGENS MUSEUM (org.nr. 958945574)
[^kartverket-adresse-bredsgarden6]: Kartverket Adresser: Bredsgården 6, 5003 Bergen
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata DTM1 (terrenghøyde): Bredsgården 6
[^kartverket-hoydedata-dom1]: Kartverket Høydedata DOM1 (overflatehøyde): Bredsgården 6
