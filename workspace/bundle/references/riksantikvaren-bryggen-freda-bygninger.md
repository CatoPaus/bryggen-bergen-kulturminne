---
type: Reference
title: Riksantikvaren OGC API – Freda bygninger og brannsmitteområder ved Bryggen i Bergen
description: Strukturerte kulturminnedata fra Riksantikvarens åpne OGC API – Features for freda bygninger og brannsmitteområder innenfor Bryggen-området i Bergen.
tags: [riksantikvaren, freda-bygninger, brannvern, bryggen, askeladden]
status: stable
generated: { by: bryggen-open-data-sync/1.0, at: 2026-12-18T06:44:55Z }
verified:
  - { by: bryggen-open-data-sync/1.0, at: 2026-12-18T06:44:55Z }
stale_after: 2027-02-16T06:44:55Z
sources:
  - id: ra-freda-bygninger-bryggen
    resource: https://api.ra.no/KulturminnerFredaBygninger/collections/fredabygninger/items?bbox=5.321,60.395,5.327,60.399&limit=100&f=json
    title: Riksantikvaren OGC API – Freda bygninger (Bryggen bbox)
    mime_type: application/geo+json
    retrieved_at: 2026-12-18T06:44:55Z
    x-okstudio-content-sha256: e8d52c90cc8070c8adf64bffd05419e2137a743726553797fedf07980c218c61
  - id: ra-brannvern-bryggen
    resource: https://api.ra.no/brannvern/collections/brannsmitteomrader/items?bbox=5.321,60.395,5.327,60.399&limit=20&f=json
    title: Riksantikvaren OGC API – Brannsmitteområder (Bryggen bbox)
    mime_type: application/geo+json
    retrieved_at: 2026-12-18T06:44:55Z
    x-okstudio-content-sha256: 3ce59a3d19edb2e858e8f472183a8a327790d67bcbbfcf56784bd104659a6c06
x-okstudio-license: NLOD 2.0
---

# Riksantikvaren – Freda bygninger og brannvern ved Bryggen i Bergen

## Oppsummering fra Riksantikvarens OGC API – Features
- **Totalt antall freda bygninger i Bryggen-utsnittet (`bbox=5.321,60.395,5.327,60.399`):** 69 registrerte bygninger/enkeltminner (65 direkte knyttet til Bryggen-gårdene / 1927-fredningen)[^ra-freda-bygninger-bryggen].
- **Registrerte brannsmitteområder i utsnittet:** 0[^ra-brannvern-bryggen].

## Utvalg av freda bygninger ved Bryggen[^ra-freda-bygninger-bryggen]

| Bygning | Lokal-ID (Askeladden) | Eksakt datering | Etasjetall | Vernedato / vernetype |
| --- | --- | --- | --- | --- |
| Bygning BA | 87126-1 | 1706 | 3.5 | 1927-04-23 (VED) |
| Bygning 7C | 87121-3 | kort etter 1702 | 1.5 | 1927-04-23 (VED) |
| Bygning BB | 87126-2 | kort etter 1702 | 3.5 | 1927-04-23 (VED) |
| Bygning 3A | 87134-1 | kort etter 1702 | 3.5 | 1927-04-23 (VED) |
| Bygning 3B | 87134-2 | kort etter 1702 | 3.5 | 1927-04-23 (VED) |
| Bygning 3C | 87134-3 | kort etter 1702 | 3.5 | 1927-04-23 (VED) |
| Bygning 3D | 87134-4 | kort etter 1702 | 3.5 | 1927-04-23 (VED) |
| Bygning 3E | 87134-5 | kort etter 1702 | 2.5 | 1927-04-23 (VED) |
| Bygning 6F | 87138-3 | kort etter 1702 | 3.5 | 1927-04-23 (VED) |
| Bygning 8E | 87138-5 | kort etter 1702 | 3.5 | 1927-04-23 (VED) |
| Bygning 4D | 87166-4 | kort etter 1702 | 2.5 | 1927-04-23 (VED) |
| Bygning 4I | 87166-8 | 1708 | 2.5 | 1927-04-23 (VED) |

## Brannsmitteområder (Riksantikvaren)[^ra-brannvern-bryggen]

- Ingen spesifikke brannsmitteområder returnert i dette utsnittet.

[^ra-freda-bygninger-bryggen]: Riksantikvaren OGC API – Freda bygninger (Bryggen bbox)
[^ra-brannvern-bryggen]: Riksantikvaren OGC API – Brannsmitteområder (Bryggen bbox)
