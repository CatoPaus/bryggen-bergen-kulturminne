---
type: Regulatory Guide
title: "Bryggen i Bergen: Rettslig vern, UNESCO-verdensarvforvaltning, urban hydrogeologi, helhetlig brannsikring og prosessuell restaurering"
description: Kildeforankret retts- og fagutredning om samspillet mellom kulturminneloven, plan- og bygningsloven, UNESCO-forvaltning, anaerob kulturlagsbevaring, brannsikring og tradisjonshåndverk på Bryggen i Bergen.
tags: [bryggen, kulturminneloven, verdensarv, grunnvann, brannsikring, restaurering]
status: stable
generated: { by: icm-stage1/gemini-4-carbon, at: 2026-12-22T13:17:26Z }
verified:
  - { by: icm-co-architect/gemini-4, at: 2026-12-22T13:22:44Z }
  - { by: human:Cato-Paus-Skrede, at: 2026-12-22T13:52:01Z }
stale_after: 2027-06-20T00:00:00Z
sources:
  - id: lovdata-kulturminneloven
    resource: https://api.lovdata.no/v1/publicData/get/gjeldende-lover.tar.bz2#nl/nl-19780609-050.xml
    title: Lov om kulturminner [kulturminneloven] (Lovdata NLOD 2.0)
    mime_type: application/xml
    retrieved_at: 2026-12-22T13:17:26Z
  - id: lovdata-plan-og-bygningsloven
    resource: https://api.lovdata.no/v1/publicData/get/gjeldende-lover.tar.bz2#nl/nl-20080627-071.xml
    title: Lov om planlegging og byggesaksbehandling (plan- og bygningsloven) — utvalgte verne- og byggesaksbestemmelser (Lovdata NLOD 2.0)
    mime_type: application/xml
    retrieved_at: 2026-12-22T13:17:26Z
  - id: geonorge-wfs-fredabygninger-bryggen
    resource: https://wfs.geonorge.no/skwms1/wfs.fredabygninger?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:KulturminneBygning&bbox=5.3215,60.3965,5.3260,60.3988,CRS:84&count=80
    title: "Geonorge / Riksantikvaren WFS — Kulturminner: Freda bygninger (Bryggen utsnitt)"
    mime_type: application/xml
    retrieved_at: 2026-12-22T13:17:26Z
  - id: geonorge-wfs-kulturminner-lokaliteter-bryggen
    resource: https://wfs.geonorge.no/skwms1/wfs.kulturminner?service=WFS&version=2.0.0&request=GetFeature&typeNames=app:Lokalitet&bbox=5.3215,60.3965,5.3260,60.3988,CRS:84&count=30
    title: "Geonorge / Riksantikvaren WFS — Kulturminner: Lokaliteter, Enkeltminner og Sikringssoner (Bryggen utsnitt)"
    mime_type: application/xml
    retrieved_at: 2026-12-22T13:17:26Z
  - id: ngu-granada-sonderboring-bryggen
    resource: https://geo.ngu.no/api/features/grunnvannborehull/collections/sonderboring/items?f=json&bbox=5.3210,60.3962,5.3265,60.3990&limit=40
    title: NGU GRANADA OGC API - Features — Sonderboringer ved Bryggen i Bergen
    mime_type: application/json
    retrieved_at: 2026-12-22T13:17:26Z
  - id: ngu-granada-faktaark-52864
    resource: https://geo.ngu.no/api/faktaark/granada2/visBronn.php?nummer=52864&format=json
    title: NGU GRANADA Faktaark JSON — Borehull nr. 52864 (MB 1 ved Bryggen, Bergen)
    mime_type: application/json
    retrieved_at: 2026-12-22T13:17:26Z
  - id: ngu-granada-energibronn-bergen-sentrum
    resource: https://geo.ngu.no/api/features/grunnvannborehull/collections/energibronn/items?f=json&bbox=5.3150,60.3920,5.3350,60.4030&limit=25
    title: NGU GRANADA OGC API - Features — Energibrønner i Bergen sentrum / Vågen-området
    mime_type: application/json
    retrieved_at: 2026-12-22T13:17:26Z
  - id: brreg-enhet-971481803
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/971481803
    title: Brønnøysundregistrene Enhetsregisteret — STIFTELSEN BRYGGEN (org.nr. 971 481 803)
    mime_type: application/json
    retrieved_at: 2026-12-22T13:17:26Z
  - id: kartverket-adresse-bredsgarden-1
    resource: https://ws.geonorge.no/adresser/v1/sok?adressenavn=Bredsg%C3%A5rden&nummer=1&kommunenummer=4601&treffPerSide=1
    title: Kartverket Geonorge Adresse-API — Bredsgården 1, 5003 Bergen
    mime_type: application/json
    retrieved_at: 2026-12-22T13:17:26Z
  - id: nou-2025-3-regjeringen
    resource: https://www.regjeringen.no/no/dokumenter/nou-2025-3/id3092679/?ch=8
    title: "NOU 2025: 3 — regjeringen.no"
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
    last_modified: 2025-04-08T09:45:59Z
  - id: riksantikvaren-veileder-ansvarsforskriften
    resource: https://riksantikvaren.no/veileder/ansvarsforskriften/
    title: Veileder til ansvarsforskriften — Riksantikvaren
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
    last_modified: 2025-05-08T16:25:21Z
  - id: riksantikvaren-bryggen-verdensarv
    resource: https://riksantikvaren.no/arbeidsomrader/verdensarv/bryggen-i-bergen/
    title: Bryggen i Bergen — Riksantikvaren
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
    last_modified: 2025-03-25T08:20:55Z
  - id: riksantikvaren-klimatilpasning-bryggen
    resource: https://riksantikvaren.no/eksempelsamling/klimatilpassingstiltak-og-miljoovervaking-pa-bryggen-i-bergen/
    title: Klimatilpassingstiltak og miljøovervaking på Bryggen i Bergen — Riksantikvaren
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
    last_modified: 2025-11-28T13:42:14Z
  - id: riksantikvaren-insitu-kulturlag-2026
    resource: https://riksantikvaren.no/veileder/undersokelse-og-overvaking-av-kulturlag-for-in-situ-bevaring/
    title: Undersøkelse og overvåking av kulturlag for in situ-bevaring — Riksantikvaren
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
    last_modified: 2026-09-15T15:47:01Z
  - id: riksantikvaren-kulturlag-middelalderbyene
    resource: https://riksantikvaren.no/statistikk/miljoovervakning/kulturlag-i-de-fire-store-middelalderbyene/
    title: Kulturlag i de fire store middelalderbyene — Riksantikvaren
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
    last_modified: 2026-10-11T16:06:08Z
  - id: riksantikvaren-innspill-stiftelsen-bryggen-2026
    resource: https://riksantikvaren.no/content/uploads/2026/02/Stiftelsen-Bryggen.pdf
    title: Høringsuttalelse fra Stiftelsen Bryggen om formål, interesseområde og buffersone (27.01.2026) — Riksantikvaren
    mime_type: application/pdf
    retrieved_at: 2026-12-22T13:17:26Z
    last_modified: 2026-02-27T14:12:18Z
  - id: unesco-whc-bryggen-59
    resource: https://whc.unesco.org/en/list/59/
    title: Bryggen (Property 59) — UNESCO World Heritage Centre
    retrieved_at: 2026-12-22T13:17:26Z
  - id: unesco-decision-43com-8b47
    resource: https://whc.unesco.org/en/decisions/7410/
    title: Decision 43 COM 8B.47 (Bryggen, Norway) — UNESCO World Heritage Centre
    retrieved_at: 2026-12-22T13:17:26Z
  - id: miljodirektoratet-m1941-verdensarv-ku
    resource: https://www.miljodirektoratet.no/ansvarsomrader/overvaking-arealplanlegging/arealplanlegging/konsekvensutredninger/metode-for-utredning/verdensarv/
    title: M-1941 Konsekvensutredning for verdensarvområder — Miljødirektoratet
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
  - id: bergen-kommune-forvaltning-verdensarv
    resource: https://www.bergen.kommune.no/hvaskjer/tema/bryggenverdensarv-i-bergen/verdensarvstedet-bryggen/forvaltning-av-verdensarv
    title: Forvaltning av verdensarv (Bryggen) — Bergen kommune
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
  - id: bergen-kommune-buffersone-kort-fortalt
    resource: https://www.bergen.kommune.no/hvaskjer/tema/bryggenverdensarv-i-bergen/buffersone/buffersone-kort-fortalt
    title: Buffersone – kort fortalt (Verdensarv Bryggen) — Bergen kommune
    retrieved_at: 2026-12-22T13:17:26Z
  - id: bergen-kommune-buffersone-organisering
    resource: https://www.bergen.kommune.no/hvaskjer/tema/bryggenverdensarv-i-bergen/buffersone/organisering-og-framdrift
    title: Organisering og framdrift for buffersonearbeidet — Bergen kommune
    retrieved_at: 2026-12-22T13:17:26Z
  - id: bergen-kommune-kpa2027-fagnotat
    resource: https://www.bergen.kommune.no/api/rest/filer/V70752880
    title: "Fagnotat til offentlig ettersyn: Kommuneplanens arealdel KPA 2027 — Bergen kommune"
    mime_type: application/pdf
    retrieved_at: 2026-12-22T13:17:26Z
  - id: bergen-kommune-detaljregulering-middelalderbyen
    resource: https://www.bergen.kommune.no/api/rest/filer/V39414175
    title: Reguleringsbestemmelser med fellesbestemmelser for Middelalderbyen Bergen (setningsrisiko og grunnvann) — Bergen kommune
    mime_type: application/pdf
    retrieved_at: 2026-12-22T13:17:26Z
    last_modified: 2024-06-21T11:44:14Z
  - id: ngu-rapport-2005-080
    resource: https://www.ngu.no/publikasjon/hydrologisk-modellering-bryggen-bergen-midlertidig-rapport
    title: "NGU-rapport 2005.080: Hydrologisk modellering Bryggen, Bergen. Midlertidig rapport — NGU"
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
  - id: ngu-rapport-2008-069
    resource: https://www.ngu.no/publikasjon/statusrapport-grunnvannsovervaking-og-hydrogeologisk-modellering-ved-bryggen-i-bergen
    title: "NGU-rapport 2008.069: Statusrapport grunnvannsovervåking og hydrogeologisk modellering ved Bryggen i Bergen — NGU"
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
  - id: niku-grunnvannsprosjektet-bryggen
    resource: https://www.niku.no/prosjekter/grunnvannsprosjektet-pa-bryggen/
    title: Grunnvannsprosjektet på Bryggen — Norsk institutt for kulturminneforskning (NIKU)
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
    last_modified: 2023-02-17T14:11:14Z
  - id: niku-forvaltning-middelalderbyene
    resource: https://www.niku.no/tjenester/arkeologi/arkeologiske-undersokelser-i-middelalderbyene/
    title: Arkeologiske undersøkelser i middelalderbyene — Norsk institutt for kulturminneforskning (NIKU)
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
    last_modified: 2023-06-13T08:59:19Z
  - id: bergen-kommune-brannsikringsplan-trehus
    resource: https://www.bergen.kommune.no/hvaskjer/tema/tett-trehusbebyggelse/brannsikringsplan-for-de-tette-trehusomradene-i-bergen
    title: Brannsikringsplan for de tette trehusområdene i Bergen — Bergen kommune
    retrieved_at: 2026-12-22T13:17:26Z
  - id: bergen-kommune-sprinkler-slokkevann
    resource: https://www.bergen.kommune.no/innbyggerhjelpen/vann-vei-og-trafikk/vann-og-avlop/profesjonelle-va-aktorer/sprinkleranlegg-automatiske-slokkesystemer-og-slokkevann
    title: Sprinkleranlegg, automatiske slokkesystemer og slokkevann — Bergen kommune
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
  - id: bergen-havn-sprinkler-bryggen-2026
    resource: https://www.bergenhavn.no/nyheter/bergen-havn-bidrar-til-tryggere-verdensarv-pa-bryggen
    title: Bergen Havn bidrar til tryggere verdensarv på Bryggen — Bergen Havn
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
  - id: stiftelsen-bryggen-brannvern
    resource: https://stiftelsenbryggen.no/rest/brannvern/
    title: Brannvern — Stiftelsen Bryggen
    retrieved_at: 2026-12-22T13:17:26Z
  - id: stiftelsen-bryggen-grunnforhold
    resource: https://stiftelsenbryggen.no/yggen/grunnforhold/
    title: Grunnforhold — Stiftelsen Bryggen
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
  - id: stiftelsen-bryggen-prosessuell-restaurering
    resource: https://stiftelsenbryggen.no/yggen/prosessuell-restaurering/
    title: Prosessuell restaurering — Stiftelsen Bryggen
    retrieved_at: 2026-12-22T13:17:26Z
  - id: stiftelsen-bryggen-sikring
    resource: https://stiftelsenbryggen.no/yggen/sikring/
    title: Sikring (Bygning 1c mv.) — Stiftelsen Bryggen
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
  - id: stiftelsen-bryggen-fagpresentasjon
    resource: https://www.kyrkja.no/globalassets/bispedommer/bjorgvin/dokumenter/kyrkjebevaringskonferanse/stiftelsen%20bryggen%20bernt-h%C3%A5vard%20%C3%B8yen.pdf
    title: Stiftelsen Bryggen — Eierskap, Prosjekt Bryggen og tradisjonshåndverk
    mime_type: application/pdf
    retrieved_at: 2026-12-22T13:17:26Z
    last_modified: 2025-02-10T10:29:00Z
  - id: byggogbevar-bellegarden-bryggen
    resource: https://byggogbevar.no/enoek/erfaringer/bellegaarden-paa-bryggen-i-bergen/
    title: Bellegården på Bryggen i Bergen — Bygg og Bevar
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
  - id: standard-norge-nsen-17121
    resource: https://standard.no/fagomrader/konstruksjonsteknikk/bevaring-av-historiske-trekonstruksjoner/
    title: NS-EN 17121:2019 Bevaring av kulturminner – Historiske trekonstruksjoner
    mime_type: text/html
    retrieved_at: 2026-12-22T13:17:26Z
  - id: miljoloeftet-saksutgreiing-bryggen
    resource: https://miljoloftet.no/globalassets/prosjektsider/bybanen-til-asane/vedtatt-plan-2023/ds1/i.6-vurdering-av-revidert-planforslag-til-begrenset-horing-vlfk-datert-19.04.23.pdf
    title: Saksutgreiing om kulturminnemyndighet og UNESCO Advisory Mission — Miljøløftet
    mime_type: application/pdf
    retrieved_at: 2026-12-22T13:17:26Z
    last_modified: 2023-10-05T15:29:22Z
  - id: stiftelsen-bryggen-oppsluttende-verdier-2026
    resource: https://stiftelsenbryggen.no/sb/wp-content/uploads/Oppsluttende-verdier-for-Bryggen-oyb-versjon10-2026-11-27-.pdf
    title: Oppsluttende verdier for Bryggen (27.11.2026) — Stiftelsen Bryggen
    mime_type: application/pdf
    retrieved_at: 2026-12-22T13:19:51Z
    last_modified: 2026-11-27T11:53:58Z
  - id: stiftelsen-bryggen-funksjonsanalyse-2026
    resource: https://stiftelsenbryggen.no/sb/wp-content/uploads/Funksjonsanalyse-ny-Bryggen-oyb-2026-12-09.pdf
    title: Funksjonsanalyse Bryggen (09.12.2026) — Stiftelsen Bryggen
    mime_type: application/pdf
    retrieved_at: 2026-12-22T13:19:51Z
    last_modified: 2026-12-11T07:04:32Z
  - id: ngu-bgs-3d-modelling-bryggen
    resource: https://nora.nerc.ac.uk/id/eprint/17132/1/QI_Manuscript_rev2_0_BGS_PRE_PUB.pdf
    title: 3D modelling of geological and anthropogenic deposits at the World Heritage Site of Bryggen in Bergen, Norway — NGU / British Geological Survey (NORA)
    mime_type: application/pdf
    retrieved_at: 2026-12-22T13:19:51Z
    last_modified: 2012-07-25T17:38:15Z
  - id: bergen-kommune-innsyn-kpa2027
    resource: https://www.bergen.kommune.no/omkommunen/offentlig-innsyn/innsynplanogbyggesak/saksinnsyn/sak/PLAN-2024/17461
    title: Plan-ID 71740000 Kommuneplanens arealdel KPA 2027 — Bergen kommune Innsyn plan og byggesak
    mime_type: text/html
    retrieved_at: 2026-12-22T13:19:51Z
  - id: bergen-kommune-merknadsskjema-kpa2027
    resource: https://www.bergen.kommune.no/api/rest/filer/V70752929
    title: Merknadsskjema PLAN-2024/17461 Kommuneplanens arealdel KPA 2027 (fremdrift buffersone UNESCO) — Bergen kommune
    mime_type: application/pdf
    retrieved_at: 2026-12-22T13:19:51Z
  - id: vestland-fylke-verdsarv
    resource: https://www.vestlandfylke.no/kultur/kulturarv/verdsarv-i-vestland/
    title: Verdsarv i Vestland (Forvaltningsplan for verdsarvstaden Bryggen 2021–2025) — Vestland fylkeskommune
    mime_type: text/html
    retrieved_at: 2026-12-22T13:19:51Z
  - id: riksantikvaren-bevaringsprogrammene
    resource: https://riksantikvaren.no/content/uploads/2024/04/Riksantikvarens-evaluering-og-forslag-til-oppfolging-av-de-10-bevaringsprogrammene-.pdf
    title: Bevaringsprogrammene (brannsikring av tette trehusmiljø og Bryggen 1964–65) — Riksantikvaren
    mime_type: application/pdf
    retrieved_at: 2026-12-22T13:19:51Z
    last_modified: 2024-04-12T08:07:25Z
  - id: doffin-database-for-offentlige
    resource: https://doffin.no/notices/2026-118865
    title: Doffin, database for offentlige innkjøp
    mime_type: text/html
    retrieved_at: 2026-12-22T13:22:44Z
    last_modified: 2026-12-16T17:35:39Z
x-okstudio-adjudications:
  - id: item-1-bygningstall-pa-bryggen
    number: 1
    kind: open-gap
    title: Bygningstall på Bryggen
    summary: Varierer mellom `62` (UNESCO / Bergen kommune), `64` (Geonorge WFS utsnitt), `65` (Riksantikvaren) og `66` (Stiftelsen Bryggen / Bergen Havn), med `42` eller `43` i Stiftelsens eie[^geonorge-wfs-fredabygninger-bryggen] [^riksantikvaren-bryggen-verdensarv] [^unesco-whc-bryggen-59] [^bergen-kommune-buffersone-kort-fortalt] [^bergen-havn-sprinkler-bryggen-2026]. Fastsett om nedstrøms kurs-/briefingmanus skal bruke `62` for UNESCO-verdensarvoppføringen spesifikt og `64–66` når steinkjellere/sidebygg inkluderes.
    options: []
    status: resolved
    selected: Stiftelsen Bryggen dokumenterer i fagutredningen Oppsluttende verdier for Bryggen (27.11.2026) at tallvariasjonen (58, 60, 62 og 66) skyldes at bygningslistene ved ICOMOS-evalueringen (1978) og UNESCO-innskrivingen (1979) tok utgangspunkt i stuer og stuenummer; 62 brukes for 1979-nominasjonen og 66 bygninger totalt (42 hos Stiftelsen Bryggen) for dagens bestand.
    decided_by: human:Cato-Paus-Skrede
    decided_at: 2026-12-22T13:52:01Z
  - id: item-2-kulturlagenes-tykkelse
    number: 2
    kind: open-gap
    title: Kulturlagenes tykkelse
    summary: Oppgis til «opptil 10 meter» hos Riksantikvaren (`100 000 m³`) mot «opptil over 8 meter» kulturlag og «ca. 12 meter ned til grunnfjellet» hos Stiftelsen Bryggen (`12,62 m` i `MB 17`)[^ngu-granada-sonderboring-bryggen] [^riksantikvaren-klimatilpasning-bryggen] [^stiftelsen-bryggen-grunnforhold]. Behold skillet mellom ren organisk kulturlagstykkelse (`8–10 m`) og total løsmassedybde til berg (`ca. 12–12,6 m`).
    options: []
    status: resolved
    selected: NGUs og British Geological Surveys 3D-undergrunnsmodellering fastslår at de antropogene organiske kulturlagene overstiger 8 meter (opptil 10 m avrundet hos Riksantikvaren), mens total løsmassedybde ned til grunnfjellet (inkl. strandavsetninger og bunnmorene) er ca. 12–12,62 meter ved kaifronten (MB 17).
    decided_by: human:Cato-Paus-Skrede
    decided_at: 2026-12-22T13:52:01Z
  - id: item-3-buffersone-og-kpa-2027
    number: 3
    kind: open-gap
    title: Buffersone og KPA 2027
    summary: Nytt bestemmelsesområde `#13` (*Buffersone for verdensarvstedet Bryggen*) var på offentlig høring høsten `2026`, men endelig bystyrevedtak og UNESCO-godkjenning etter `43 COM 8B.47` forelå ennå ikke[^riksantikvaren-innspill-stiftelsen-bryggen-2026] [^unesco-decision-43com-8b47] [^bergen-kommune-kpa2027-fagnotat]. Bekreft gjeldende vedtaksstatus for `KPA 2027` og rullert Forvaltningsplan (`2026+`) ved eventuell senere oppdatering.
    options: []
    status: resolved
    selected: "Bergen kommune (Plan-ID 71740000, PLAN-2024/17461) hadde KPA 2027 med bestemmelsesområde #13 (Buffersone for verdensarvstedet Bryggen) på høring høsten 2026; per desember 2026 gjelder fortsatt Forvaltningsplan 2021–2025 i påvente av bystyrevedtak og UNESCO-behandling i 2027."
    decided_by: human:Cato-Paus-Skrede
    decided_at: 2026-12-22T13:52:01Z
  - id: item-4-detaljert-slokkeanleggsdesign
    number: 4
    kind: open-gap
    title: Detaljert slokkeanleggsdesign
    summary: Offentlige kilder bekrefter `~30 km` sprinklerrør, utvendig varmekameraovervåking og VA-krav etter `NS-EN 1717`, men ikke rom-/gårdsfordeling av tørr-/våtsprinkler eller tåkesoner[^bergen-kommune-brannsikringsplan-trehus] [^bergen-kommune-sprinkler-slokkevann] [^bergen-havn-sprinkler-bryggen-2026]. Kan ved behov suppleres med intern ikke-sensitiv branndokumentasjon fra Stiftelsen Bryggen eller Bergen brannvesen.
    options: []
    status: resolved
    selected: Riksantikvaren og Bergen kommune bekrefter sprinkleranlegg fra 1964–65 (~30 km rør, NS-EN 1717 kat. 3/4) samt pågående utskifting av utvendig varmekamerasystem på Bryggen (Doffin 2026-118865, frist 15.01.2027, drift i 110-sentralen innen 30.06.2027).
    decided_by: human:Cato-Paus-Skrede
    decided_at: 2026-12-22T13:52:01Z
---

# Bryggen i Bergen: Rettslig vern, verdensarvforvaltning, urban hydrogeologi, brannsikring og prosessuell restaurering

**Bryggen i Bergen** er underlagt et av Norges mest sammensatte retts- og forvaltningsregimer, der folkerettslige forpliktelser etter UNESCOs verdensarvkonvensjon virker sammen med et todelt fredningsregime etter [kulturminneloven](/references/kulturminneloven.md) og kommunal areal- og byggesaksstyring etter [plan- og bygningsloven](/references/plan-og-bygningsloven-vern.md)[^lovdata-kulturminneloven] [^lovdata-plan-og-bygningsloven] [^unesco-whc-bryggen-59]. Fordi den vedtaksfredete trehusbebyggelsen fra etter bybrannen i 1702 hviler direkte på krysslagte tømmerfundamenter (**bolverk**) over opptil 8–10 meter tykke, vannmettede middelalderske kulturlag, henger rettslig dispensasjonsforvaltning, urban hydrogeologi, brannsikring og antikvarisk tradisjonshåndverk uløselig sammen[^riksantikvaren-klimatilpasning-bryggen] [^stiftelsen-bryggen-grunnforhold].

---

## 1. Rettslig vern, ansvarsdeling og dispensasjonsforvaltning

Forvaltningen av Bryggen bygger på bindende lov- og forskriftsbestemmelser som skiller skarpt mellom de **automatisk fredete arkeologiske strukturene under bakken** (samt middelalderske steinbygninger og ruiner) og de **vedtaksfredete tregårdene over bakken**, supplert av arealplan- og byggesaksregler for selve verdensarvområdet og omliggende hensynssoner[^lovdata-kulturminneloven] [^lovdata-plan-og-bygningsloven] [^riksantikvaren-klimatilpasning-bryggen].

### 1.1 Automatisk fredete middelalderske kulturlag og strukturer (`kulturminneloven §§ 3, 4, 6 og 8–11`)

Hele grunnen under Bryggen inngår i det automatisk fredete kulturminnet **Middelalderbyen Bergen**, som er landets største av de åtte norske middelalderbyene[^niku-forvaltning-middelalderbyene] [^bergen-kommune-detaljregulering-middelalderbyen].

* **Omfanget av automatisk fredning (`§ 4`):** Etter [kulturminneloven](/references/kulturminneloven.md) `§ 4` første ledd bokstav a og d er byanlegg, stapel- og markedsplasser, hus- og kirketufter, hus og byggverk av alle slag, vegfar, brolegging og havneanlegg fra oldtid og middelalder (**inntil år 1537**) automatisk fredet direkte i kraft av loven, uten særskilt enkeltvedtak[^lovdata-kulturminneloven]. På og bak Bryggen omfatter dette både det om lag `100 000 m³` store volumet av arkeologiske kulturlag og bolverkskar, seks bevarte middelalderske steinkjellere (enkelte datert til 1400-tallet) og kirkeruiner som `85258-1` Peterskirken[^geonorge-wfs-fredabygninger-bryggen] [^riksantikvaren-bryggen-verdensarv] [^riksantikvaren-klimatilpasning-bryggen]. Videre er erklærte stående byggverk med opprinnelse fra perioden `1537–1649` automatisk fredet etter `§ 4` tredje ledd[^lovdata-kulturminneloven]. I datasettet fra [Riksantikvaren og Geonorge WFS](/references/riksantikvaren-bryggen-fredning.md) (`5.3215–5.3260° Ø, 60.3965–60.3988° N`) er det registrert **30 kulturminnelokaliteter** i `wfs.kulturminner`[^geonorge-wfs-kulturminner-lokaliteter-bryggen].
* **Inngreps- og fareforbudet (`§ 3`):** Etter `§ 3` første ledd må ingen – uten at det er lovlig etter `§ 8` – sette i gang tiltak som er egnet til å «skade, ødelegge, grave ut, flytte, forandre, tildekke, skjule eller på annen måte utilbørlig skjemme automatisk fredet kulturminne **eller fremkalle fare for at dette kan skje**»[^lovdata-kulturminneloven]. Alternativet *fremkalle fare* har stor praktisk rekkevidde i bykjernen i Bergen: også tiltak *utenfor* selve kulturlagene – eksempelvis byggegroper, drenering, spunting eller energibrønnboring på nabotomter som senker grunnvannsspeilet og utløser aerob nedbrytning og setninger under Bryggen – rammes av forbudet dersom de fremkaller skaderisiko for kulturlagene[^lovdata-kulturminneloven] [^ngu-rapport-2005-080] [^bergen-kommune-detaljregulering-middelalderbyen].
* **Sikringssone (`§ 6`):** Med til et automatisk fredet kulturminne hører etter `§ 6` første ledd en sikringssone rundt dets synlige eller kjente ytterkant så langt det er nødvendig for å verne det mot tiltak nevnt i `§ 3` første ledd[^lovdata-kulturminneloven]. Inntil sikringssonen er særskilt avgrenset av vedkommende myndighet, utgjør den lovbestemte sikringssonen et **fem meter bredt belte** regnet fra kulturminnets synlige ytterkant (`§ 6` andre ledd)[^lovdata-kulturminneloven].
* **Dispensasjon, stanseplikt, undersøkelsesplikt og kostnadsansvar (`§§ 8–10`):**
  * *Søknad om inngrep (`§ 8` første og fjerde ledd):* Tiltak som kan virke inn på automatisk fredete kulturlag på måter nevnt i `§ 3` første ledd, skal meldes tidligst mulig før tiltaket planlegges iverksatt[^lovdata-kulturminneloven]. Vedtak om tillatelse (dispensasjon), eventuelt på vilkår om arkeologisk gransking eller miljøovervåking, kan påklages innen `6 uker`[^lovdata-kulturminneloven]. Dersom bygge- og anleggstiltak er i samsvar med reguleringsplan vedtatt etter lovens ikrafttreden der kulturminnemyndigheten har gitt tillatelse/samtykke etter `§ 8` fjerde ledd, kreves ikke ny særskilt dispensasjon etter første ledd, men reguleringsbestemmelsenes rekkefølgekrav om arkeologisk gransking og setningsdokumentasjon gjelder da fullt ut[^lovdata-kulturminneloven] [^riksantikvaren-veileder-ansvarsforskriften] [^bergen-kommune-detaljregulering-middelalderbyen].
  * *Akutt stanse- og meldeplikt (`§ 8` andre ledd):* Viser det seg først mens et arbeid er i gang at det kan berøre automatisk fredete kulturlag, skal arbeidet **stanses umiddelbart** i den utstrekning det kan berøre kulturminnet, og melding sendes med det samme[^lovdata-kulturminneloven]. Myndigheten må avgjøre saken snarest mulig og senest innen **3 uker**[^lovdata-kulturminneloven]. Ulovlig oppførte eller påbegynte tiltak kan kreves fjernet eller rettet etter `§ 8` tredje ledd[^lovdata-kulturminneloven].
  * *Undersøkelsesplikt (`§ 9`) og tiltakshavers kostnadsansvar (`§ 10`):* Ved planlegging av offentlige og større private tiltak, samt ved utarbeiding av reguleringsplan, plikter tiltakshaver/planmyndighet å avklare forholdet til automatisk fredete kulturminner (`§ 9`, med uttalelsesfrist `3 måneder` pluss inntil `1 måned` til nærmere undersøkelser, hvor tiltaket ikke kan iverksettes så lenge fristene løper)[^lovdata-kulturminneloven]. Etter `§ 10` bæres utgiftene til særskilt gransking eller særskilte vernetiltak (inkludert pålagt miljøovervåking av kulturlag) av **tiltakshaveren**, med mindre staten helt eller delvis dekker kostnadene ved mindre private tiltak som ellers blir urimelig tyngende, eller når særlige grunner foreligger[^lovdata-kulturminneloven] [^riksantikvaren-insitu-kulturlag-2026].

### 1.2 Vedtaksfredete trebygninger på Bryggen (`kulturminneloven §§ 15, 15a–18`)

De stående tregårdene på Bryggen ble gjenreist etter storbrannen i 1702 og er dermed yngre enn den automatiske aldersgrensen på `1537` (`1649` for erklærte stående byggverk)[^lovdata-kulturminneloven] [^riksantikvaren-klimatilpasning-bryggen].

* **Overgang fra bygningsfredningsloven av 1920 (`BFL`) til kulturminneloven:** Oppslag i [Riksantikvarens og Geonorges WFS-register over fredete bygninger](/references/riksantikvaren-bryggen-fredning.md) viser at hovedtyngden av trebygningene på Bryggen (fordelt på hovedlokalitetene `87126`, `87121`, `87166`, `87134`, `87138`, `90851`, `86010` og `87139`, slik som `87126-1` Sjøstove Bygning BA og `87126-2` Bygning BB i Bugården/Bredsgården samt `87121-3` Bygning 7C) ble vedtaksfredet **23. april 1927** (`1927-04-23`) med hjemmel i `§ 1` i *lov om bygningsfredning av 1920* (`BFL`)[^geonorge-wfs-fredabygninger-bryggen] [^stiftelsen-bryggen-fagpresentasjon]. I henhold til ikrafttredelses- og overgangsbestemmelsen i [kulturminneloven](/references/kulturminneloven.md) gjelder `§§ 15a–18` tilsvarende for byggverk fredet før kulturminnelovens ikrafttreden[^lovdata-kulturminneloven].
* **Grensen mellom vanlig vedlikehold og søknadspliktig endring (`§ 15` fjerde ledd og `§ 15a`):** Når eldre fredningsvedtak ikke gir mer detaljerte særregler, følger det av `§ 15` fjerde ledd at ingen må «rive, flytte, påbygge, endre, forandre materialer eller farger eller foreta andre endringer som går lenger enn vanlig vedlikehold», inkludert fast inventar[^lovdata-kulturminneloven]. Ethvert tiltak ut over strengt vedlikehold med identiske materialer og metoder – herunder konstruktiv sikring, jekking, utskifting av bærende laftestokker/bolverk, rørgjennomføringer for sprinkleranlegg eller fargeendringer – krever forutgående **dispensasjon etter `§ 15a` første ledd**[^lovdata-kulturminneloven] [^stiftelsen-bryggen-sikring]. Dispensasjon kan kun gis «i særlige tilfelle» for «tiltak som ikke medfører vesentlige inngrep i det fredete kulturminnet»[^lovdata-kulturminneloven].
* **Kompensasjon for fordyrende vilkår (`§ 15a` andre ledd) og sanksjoner (`§§ 16–18`):** Stilles det antikvariske vilkår for dispensasjonen som fordyrer arbeidet, gir `§ 15a` andre ledd eier eller bruker krav på helt eller delvis vederlag for utgiftsøkningen[^lovdata-kulturminneloven]. Ved skade eller arbeid i strid med fredningen gir `§ 16` hjemmel for pålegg om tilbakeføring til tidligere stand på eiers eller brukers bekostning (med tvangsgrunnlag for utlegg), mens `§§ 17 og 18` regulerer pålegg om vedlikehold og istandsetting eller gjenreising etter brann eller annen ulykke[^lovdata-kulturminneloven] [^riksantikvaren-veileder-ansvarsforskriften].

### 1.3 Plan- og bygningslovens vern av eksisterende byggverk, hensynssoner og buffersone

Etter [kulturminneloven](/references/kulturminneloven.md) `§ 1` tredje ledd plikter kommunen og andre myndigheter å legge vekt på kulturminnelovens formål når det treffes vedtak etter annen lovgivning[^lovdata-kulturminneloven]. I [plan- og bygningsloven](/references/plan-og-bygningsloven-vern.md) utløser dette et samordnet vern både på plannivå og i den enkelte byggesak[^lovdata-plan-og-bygningsloven]:

1. **Hensynssoner og reguleringsbestemmelser (`pbl. §§ 11-8, 12-6 og 12-7`):** I kommuneplanens arealdel (`KPA 2018`, gjeldende frem til ny `KPA 2027` vedtas) benyttes hensynssoner etter `§ 11-8` tredje ledd bokstav c (bevaring av kulturmiljø, eksempelvis `H570`-soner) og bokstav d (båndlegging etter kulturminneloven)[^lovdata-plan-og-bygningsloven] [^bergen-kommune-kpa2027-fagnotat]. Disse skal legges til grunn og videreføres i reguleringsplaner etter `§ 12-6`[^lovdata-plan-og-bygningsloven]. Gjennom reguleringsbestemmelser etter `§ 12-7` nr. 2, 6 og 12 fastsetter Bergen kommune juridisk bindende krav til fasade, materialbruk, interiør, bruksbegrensninger og forundersøkelser/miljøovervåking[^lovdata-plan-og-bygningsloven]. I nyere detaljreguleringer innenfor *Middelalderbyen Bergen* fastsettes det med hjemmel i `§ 12-7` nr. 6 uttrykkelig forbud mot tiltak som kan endre grunnvannsnivået eller medføre økt risiko for setninger i grunnen, med mindre det dokumenteres fravær av setningsrisiko og foreligger tillatelse fra kulturmiljømyndighetene, samt krav om riggplan med maksimal lastangivelse i `kN/m²`[^bergen-kommune-detaljregulering-middelalderbyen]. I høringsforslaget til `KPA 2027` (utlagt på offentlig ettersyn i 2026) foreslås i tillegg et nytt bestemmelsesområde `#13` (*Historiske områder – Buffersone for verdensarvstedet Bryggen*)[^bergen-kommune-kpa2027-fagnotat].
2. **Dispensasjonsskrankene i `pbl. § 19-2`:** Kommunen kan ikke gi dispensasjon fra arealplan eller lov dersom hensynene bak bestemmelsen, lovens formålsbestemmelse (`§ 1-1`) eller **nasjonale eller regionale interesser** blir *vesentlig tilsidesatt*, og fordelene må i tillegg være *klart større* enn ulempene[^lovdata-plan-og-bygningsloven]. Fordi Bryggen utgjør en nasjonal og internasjonal verdensarvinteresse, er terskelen for å dispensere fra høyde-, siktlinje-, bruks- eller grunnvannsbestemmelser i og rundt Bryggen svært høy[^lovdata-plan-og-bygningsloven] [^bergen-kommune-forvaltning-verdensarv].
3. **Søknadsplikt, vedlikeholdsplikt og unntak fra tekniske krav (`pbl. §§ 20-1, 29-2, 31-1, 31-2 og 31-4`):** Eiere plikter å holde fredete og verneverdige byggverk og installasjoner i forsvarlig stand (`§ 31-1`), og tiltak etter `§ 20-1` (herunder fasadeendring bokstav c, bruksendring bokstav d, bygningstekniske installasjoner som sprinkleranlegg bokstav f og vesentlige terrenginngrep bokstav k) utløser i utgangspunktet gjeldende tekniske krav for de berørte delene av byggverket (`§ 31-2`) samt krav til historisk tilpassede visuelle kvaliteter (`§ 29-2`)[^lovdata-plan-og-bygningsloven] [^bergen-kommune-sprinkler-slokkevann]. For å unngå at moderne byggtekniske standardkrav (TEK17) tvinger frem ødeleggende inngrep i laft, svalganger eller interiører, gir **`pbl. § 31-4`** kommunen adgang til å gi **helt eller delvis unntak fra tekniske krav** dersom det er forsvarlig ut fra sikkerhet, helse og miljø[^lovdata-plan-og-bygningsloven]. Ved vurderingen skal kommunen uttrykkelig vektlegge *byggverkets alder, formell vernestatus, type, formål, plassering og tekniske tilstand*, samt kompenserende vilkår som reduserer ulemper eller risiko (eksempelvis aktive deteksjons- og slokkeanlegg i stedet for inngripende brannkledning)[^lovdata-plan-og-bygningsloven].

### 1.4 Kompetansefordeling mellom myndigheter, faginstitusjoner og Stiftelsen Bryggen

Fordelingen av forvaltningsmyndighet etter kulturminneloven reguleres av *forskrift om fastsetting av myndighet mv. etter kulturminneloven* (`FOR-2019-02-15-127`, ansvarsforskriften), som trådte i kraft 1. januar 2020 og avløste forskrift `FOR-1979-02-09-8785`[^nou-2025-3-regjeringen] [^riksantikvaren-veileder-ansvarsforskriften]. Selv om regionreformen i 2020 overførte hovedtyngden av førstelinjesaksbehandlingen til fylkeskommunene, gjelder en **særskilt delt kompetanse på Bryggen** fordi *Middelalderbyen Bergen* (sammen med Oslo, Trondheim og Tønsberg) er listeført under Riksantikvarens forvaltningsansvar, mens *de vedtaksfredete bygningene og verdensarven i plansaker* har Vestland fylkeskommune som førstelinjeinstans[^riksantikvaren-veileder-ansvarsforskriften] [^miljoloeftet-saksutgreiing-bryggen].

```mermaid
flowchart TD
    KMD["Klima- og miljødepartementet (Øverste konvensjonsansvar og klageinstans for RA)"]
    RA["Riksantikvaren (Ansvarsforskriften § 2: Fredningsmyndighet, Middelalderbyen Bergen kml. §§ 8–11, klageinstans for VFK)"]
    VFK["Vestland fylkeskommune (Ansvarsforskriften § 3: Vedtaksfredete bygg kml. § 15a, førstelinje verdensarv og samordnet planuttalelse)"]
    NIKU["NIKU (Ansvarsforskriften §§ 5, 8, 9: Arkeologisk tilrådning, utgraving i middelalderbyen og MOV BY miljøovervåking)"]
    MUS["Universitetsmuseet i Bergen og Bergens Sjøfartsmuseum (Ansvarsforskriften §§ 5, 6, 12: Løse funn og marinarkeologi i Vågen)"]
    BK["Bergen kommune: Plan- og bygningsetaten (pbl. §§ 11-8, 12-7, 19-2, 20-1, 31-4) og Byantikvaren (Verdensarvkoordinator og buffersone)"]
    BRANN["Bergen brannvesen og Bergen Vann (Brannsikringsplan, varmekamera, VA-norm og slokkevann)"]
    SB["Stiftelsen Bryggen (Org.nr. 971 481 803: Hovedeier, Prosjekt Bryggen håndverk, felles sprinklerdrift og leietakerregler)"]
    VAR["Verdensarvrådet og Fagrådet for Bryggen (Tverrsektoriell samordning og Forvaltningsplan)"]

    KMD --> RA
    RA -->|"Listeført automatisk fredet bygrunn (§ 2 nr. 2 og 6)"| NIKU
    RA -->|"Klage- og overtakelsesmyndighet (§§ 7 og 13)"| VFK
    RA -.->|"Faglig rådgivning og innsigelse (KU / HIA)"| BK
    VFK -->|"Dispensasjon fredete trehus (kml. § 15a) og tilskudd"| SB
    VFK -->|"Regional kulturminnemyndighet i plansaker"| BK
    MUS -.->|"Funnforvaltning og tiltak i sjø"| RA
    BK -->|"Byggesaksvedtak og tekniske unntak (pbl. § 31-4)"| SB
    BRANN -->|"Tilsyn, deteksjon og sprinklerkrav (NS-EN 1717)"| SB
    RA --- VAR
    VFK --- VAR
    BK --- VAR
    SB --- VAR
```

| Aktør | Rettslig grunnlag | Kjerneoppgaver og vedtakskompetanse på Bryggen |
| :--- | :--- | :--- |
| **Riksantikvaren** | `FOR-2019-02-15-127 § 2`; `kml. §§ 4, 6, 8, 10, 11, 15`; `pbl. § 5-4` | Nasjonalt fagansvar for verdensarvkonvensjonen; fredningsmyndighet (`kml. § 15`); **førstelinje dispensasjons- og forvaltningsmyndighet (`kml. §§ 8–11`) for det listeførte automatisk fredete kulturminnet *Middelalderbyen Bergen* (samt Bergenhus festning og kirker)**; fatter kostnadsvedtak etter `kml. § 10`; klageinstans for fylkeskommunens enkeltvedtak (`§ 13`); kan overta enkeltsaker der nasjonale verdier trues (`§ 7 (4)`) og fremme statlig innsigelse[^riksantikvaren-veileder-ansvarsforskriften] [^miljodirektoratet-m1941-verdensarv-ku] [^miljoloeftet-saksutgreiing-bryggen]. |
| **Vestland fylkeskommune** | `FOR-2019-02-15-127 § 3 (4)` og `§ 7 (3)`; `kml. §§ 15a–18`; `pbl.` | **Førstelinje dispensasjonsmyndighet (`kml. § 15a`) for de vedtaksfredete bygningene på Bryggen** samt myndighet for pålegg (`§§ 16–18`, med Riksantikvarens samtykke etter `§ 17`); førstelinjeansvar for verdensarvstedet Bryggen og samordnende regional kulturminnemyndighet i plansaker etter `pbl.` (med underretningsplikt til Riksantikvaren etter `§ 7 (3)` dersom faglige tilrådninger fravikes); forvalter regionale/statlige tilskudd[^riksantikvaren-veileder-ansvarsforskriften] [^bergen-kommune-forvaltning-verdensarv] [^miljoloeftet-saksutgreiing-bryggen]. |
| **NIKU** (og forvaltningsmuseene) | `FOR-2019-02-15-127 §§ 5, 6, 8, 9, 11, 12` | NIKU gir arkeologiske tilrådninger, utarbeider prosjektplaner/budsjett og utfører alle arkeologiske granskinger og sikringstiltak i middelalderbyen Bergen samt drifter miljøovervåkingen (`MOV BY`)[^riksantikvaren-veileder-ansvarsforskriften] [^riksantikvaren-insitu-kulturlag-2026]. Universitetsmuseet i Bergen forvalter statens eiendomsrett til løse kulturminner på land (`§ 12 (1)`), mens Bergens Sjøfartsmuseum har ansvar for kulturminner og skipsfunn under vann i Vågen (`§§ 6 og 12 (2)`)[^riksantikvaren-veileder-ansvarsforskriften]. |
| **Bergen kommune** (*PBE*, *Byantikvaren*, *Brannvesenet*, *Bergen Vann*) | `pbl. §§ 11-8, 12-7, 19-2, 20-1, 27-1, 31-4`; brann- og VA-regelverk | **Plan- og bygningsetaten (PBE)** er plan- og byggesaksmyndighet (`§§ 20-1, 19-2, 31-4`)[^lovdata-plan-og-bygningsloven] [^bergen-kommune-forvaltning-verdensarv]. **Byantikvaren** (Byrådsavdeling for byutvikling) har kommunalt fagansvar for verdensarven, koordinerer buffersonearbeidet og huser verdensarvkoordinator[^bergen-kommune-buffersone-kort-fortalt] [^bergen-kommune-forvaltning-verdensarv]. **Bergen brannvesen** og **Bergen Vann** forvalter brannsikringsplanen, termisk kameraovervåking, slokkevann og VA-krav til sprinkleranlegg[^bergen-kommune-brannsikringsplan-trehus] [^bergen-kommune-sprinkler-slokkevann]. |
| **Stiftelsen Bryggen** (og øvrige eiere) | Stiftelsesvedtekter; `kml. § 15`; `pbl. § 31-1` | Ideell stiftelse etablert i `1962` (`org.nr. 971 481 803`, institusjonell sektorkode `7000`, adresse `Bredsgården 1, 5003 Bergen`, jf. [Stiftelsen Bryggens registeroppføring](/references/stiftelsen-bryggen-matrikkel-lidar.md))[^brreg-enhet-971481803] [^kartverket-adresse-bredsgarden-1] [^unesco-whc-bryggen-59]. Eier flertallet av bygningene i Holmedalsgården, Bellgården, Jacobsfjorden, Svensgården, Enhjørningsgården, Bredsgården og gjenstående del av Bugården; utfører restaurering med egne tradisjonshåndverkere og drifter felles sprinkleranlegg og brannvernleder i samvirke med foreningen for de øvrige private eierne[^riksantikvaren-innspill-stiftelsen-bryggen-2026] [^unesco-whc-bryggen-59] [^stiftelsen-bryggen-brannvern] [^stiftelsen-bryggen-fagpresentasjon]. |

> **Kildekonflikt registrert for Intermission-verifisering (`cli:verify`) — Antall bygninger på Bryggen og i Stiftelsen Bryggens eie:** Primærkildene oppgir noe avvikende bygningstall avhengig av telleenhet og geografisk avgrensning. UNESCO World Heritage Centre og Bergen kommune ved Byantikvaren oppgir **62 gjenværende bygninger** (rester av 12 gårder: 5 dobbeltgårder og 2 enkeltgårder, inkludert kålhagene mot Øvregaten og Finnegården / Det Hanseatiske Museum), mens eldre oversettelser i UNESCOs dokumentasjon nevner **58 bygninger**[^unesco-whc-bryggen-59] [^bergen-kommune-buffersone-kort-fortalt]. Riksantikvaren oppgir at **65 bygninger** er fredet og at Stiftelsen Bryggen eier **42** av dem[^riksantikvaren-bryggen-verdensarv]. Stiftelsen Bryggen og Bergen Havn oppgir på sin side **66 historiske bygninger**, hvorav Stiftelsen Bryggen eier **43**[^bergen-havn-sprinkler-bryggen-2026] [^stiftelsen-bryggen-fagpresentasjon]. Endelig returnerer [Geonorge / Riksantikvaren WFS (`wfs.fredabygninger`)](/references/riksantikvaren-bryggen-fredning.md) i kartutsnittet `5.3215–5.3260° Ø, 60.3965–60.3988° N` **64 fredete enkeltbygninger** (inkludert kirkeruinen `85258-1` Peterskirken)[^geonorge-wfs-fredabygninger-bryggen]. Forskjellen skyldes hvorvidt middelalderske steinkjellere (6 stk.), bakre mur-/sidebygg, Finnegården, Schøtstuene og tilliggende ruiner telles sammen med kjernebestanden av laftede tregårder.

---

## 2. UNESCOs verdensarvstatus: Kriterier, autentisitet, integritet og buffersone

### 2.1 Innskriving, kriterium (iii) og Fremragende universell verdi (OUV / FUV)

Bryggen ble innskrevet på UNESCOs verdensarvliste i **1979** som oppføring nr. `59` med et kjerneareal på **`1,268 ha`** under kulturarvkriterium **Criterion (iii)**[^unesco-whc-bryggen-59]:

* **UNESCOs begrunnelse under kriterium (iii):** Bryggen bærer et enestående vitnesbyrd om sosial organisering og romlig struktur i et hanseatisk handelskvartal med røtter tilbake til 1300-tallet (etableringen av Hansaforbundets utenrikskontor i Bergen omkring `1350–1367`, basert på tyske handelsprivilegier fra `1278` og en enda eldre norsk by- og gårdstruktur fra 1000- og 1100-tallet)[^riksantikvaren-bryggen-verdensarv] [^unesco-whc-bryggen-59]. Bebyggelsen utgjør en nordisk *«fondaco»* (lukket handelskoloni) uten sidestykke i verden, og er det eneste bevarte av Hansaforbundets fire oversjøiske kontorer[^unesco-whc-bryggen-59].
* **Operasjonalisering i Forvaltningsplanen:** I forvaltningsplanen for verdensarvstedet Bryggen deles stedets **Fremragende universelle verdi** (*Outstanding Universal Value* – OUV, på norsk *FUV*) inn i tre hovedtemaer: (1) **Hanseatisk vitnesbyrd**, (2) **Havnekvarter og tidlig handelssete**, og (3) **Bygningstradisjon**[^miljodirektoratet-m1941-verdensarv-ku] [^bergen-kommune-buffersone-kort-fortalt]. Verdensarven omfatter både bygningsmassen over bakken og de opptil 10 meter tykke middelalderske kulturlagene under bakken[^riksantikvaren-klimatilpasning-bryggen].

### 2.2 Integritet og autentisitet

* **Integritet (helhet og fysisk intakthet):** Etter riving/sanering av søndre del av Bryggen ved overgangen til 1900-tallet (`1899–1920`) og storbrannene i `1955` og `1958` står rundt en fjerdedel av den opprinnelige bygningsmassen tilbake[^riksantikvaren-bryggen-verdensarv] [^unesco-whc-bryggen-59] [^stiftelsen-bryggen-fagpresentasjon]. Likevel vurderer UNESCO den funksjonelle og strukturelle integriteten som ivaretatt fordi alle ledd i gårdssystemet er bevart innenfor middelalderens tomtegrenser: sjøstuer med handelskontorer og vinterboliger lengst fremme mot Vågen, pakkboder og lagerbygninger langs de smale, trebelagte passasjene i midtsonen, samt forsamlingsrom (*schøtstuer*), ildhus, kålhager og brannsikre steinkjellere lengst bak mot Øvregaten[^riksantikvaren-bryggen-verdensarv] [^unesco-whc-bryggen-59] [^bergen-kommune-buffersone-kort-fortalt].
* **Autentisitet (troverdighet i substans, form, håndverk og miljø):** Autentisiteten hviler både på velbevart bygningsmasse gjenreist etter bybrannen i `1702` på middelaldersk mønster, systematiske bygningsoppmålinger fra 1900 og fremover, intakte underjordiske arkiver i kulturlagene, og videreføringen av historiske tømringsteknikker og materialkvaliteter siden år `2000`[^unesco-whc-bryggen-59]. Samtidig påpeker UNESCO at kraftig besøksvekst – dokumentert til mer enn **`2,3 millioner` passeringer og rundt `1,8 millioner` turister i 2025** – med innslag av suvenirbutikker og servering langs frontfasaden påvirker stedets opplevelsesmessige egenart (*spirit of place*), mens de indre passasjene i større grad har bevart den historiske atmosfæren[^unesco-whc-bryggen-59] [^bergen-havn-sprinkler-bryggen-2026].

### 2.3 Forvaltningsplan, buffersoneprosess (`43 COM 8B.47`) og utløsende krav til KU / HIA og innsigelse

Verdensarvstedet forvaltes gjennom en tverrsektoriell struktur bestående av **Verdensarvrådet**, **Fagrådet** og **Verdensarvkoordinator** (lagt til Byantikvaren i Bergen kommune), basert på en felles forvaltningsplan vedtatt av Verdensarvrådet, Vestland fylkeskommune og Bergen kommune[^bergen-kommune-forvaltning-verdensarv]. *(Merk kildeavvik for Intermission: Bergen kommunes nettside fra mai 2025 angir planperioden til `2021–2025` med rullering hvert fjerde år, mens Stiftelsen Bryggens høringsuttalelse fra januar 2026 viser til `Forvaltningsplan for Verdensarvstedet Bryggen 2021–2026`[^riksantikvaren-innspill-stiftelsen-bryggen-2026] [^bergen-kommune-forvaltning-verdensarv].)*

Da Bryggen ble innskrevet i 1979, ble bare det snevre monumentområdet (`1,268 ha`) avgrenset, uten en UNESCO-godkjent buffersone[^unesco-whc-bryggen-59] [^bergen-kommune-buffersone-kort-fortalt]. *Reguleringsplan for Vågen, kaiene og Bryggen* (`2006`) ble utarbeidet som vernesone, men under Verdensarvkomiteens 43. sesjon i `2019` ble Norges forslag til buffersone sendt tilbake ved vedtak **`Decision 43 COM 8B.47`**[^unesco-decision-43com-8b47] [^bergen-kommune-buffersone-kort-fortalt]. Komiteen stilte to hovedkrav til statsparten Norge:

1. **Utvidelse av buffersonen mot nordøst:** Vurdere å utvide buffersonen i nordøstlig retning (Sandviken og fjellsidene rundt Vågen) for å beskytte verdensarvområdet mot urbant utbyggingspress, eller gi en solid faglig begrunnelse for avgrensningen[^unesco-decision-43com-8b47]. Dette ble fulgt opp gjennom en felles rådgivningsmisjon fra UNESCO World Heritage Centre og ICOMOS i september `2022`[^miljoloeftet-saksutgreiing-bryggen].
2. **Særskilt verdensarvkonsekvensutredning (*Heritage Impact Assessment* – HIA):** Gjennomføre en full HIA for fremtidig Bybane-trasé gjennom buffersonen for å vurdere potensiell innvirkning på Bryggens OUV[^unesco-decision-43com-8b47].

Per desember `2026` har Bryggen fremdeles ikke fått en endelig UNESCO-godkjent buffersone, men Bergen kommune ved Byantikvaren gjennomfører buffersonearbeidet i to faser (strategiplan med analyser av mikro-, meso- og makronivå, siktlinjer og støttende verdier i fase 1, og juridisk forankring i arealplan i fase 2), hvor nytt bestemmelsesområde `#13` (*Historiske områder – Buffersone for verdensarvstedet Bryggen*) er lagt ut til offentlig ettersyn i forslaget til `KPA 2027`[^riksantikvaren-innspill-stiftelsen-bryggen-2026] [^bergen-kommune-buffersone-organisering] [^bergen-kommune-buffersone-kort-fortalt] [^bergen-kommune-kpa2027-fagnotat].

**Tiltak i verneområdet, buffersonen og randsonen som utløser særskilt konsekvensutredning og innsigelse:**
Etter *forskrift om konsekvensutredninger (KU-forskriften)* `§ 17` og den felles statlige veilederen **`M-1941`** (*Konsekvensutredning for verdensarvområder*, utarbeidet av Miljødirektoratet og Riksantikvaren) krever planer og tiltak som kan berøre verdensarven – **også tiltak utenfor selve verdensarvområdet** – et samlet utredningsdokument som oppfyller *både* KU-forskriften og UNESCO/ICCROMs metodikk (*Guidance and Toolkit for Impact Assessment in a World Heritage Context* – HIA), utført av et tverrfaglig team med dokumentert kulturminne- og verdensarvkompetanse[^miljodirektoratet-m1941-verdensarv-ku]:

* **Visuelle og strukturelle inngrep i bylandskapet og Vågen:** Høyhus, fortettingsprosjekter, takoppbygg, større tekniske anlegg, kaifront-/utfyllingstiltak i Vågen og tung samferdselsinfrastruktur (som Bybane-trasé, kjøreledninger og holdeplasser) som påvirker innseilingsperspektivet, utsiktskorridorene, skalaovergangen til småhusbebyggelsen eller trehusmiljøets sammenheng med fjellsidene[^unesco-decision-43com-8b47] [^unesco-whc-bryggen-59] [^bergen-kommune-buffersone-kort-fortalt].
* **Underjordiske og hydrogeologiske inngrep i tilstøtende interesse- og buffersone:** Byggegroper, kjellerutgravinger, spuntvegger, tunnelarbeider, overvannsomlegging og dype energibrønner i området rundt Vågen, Vetrlidsallmenningen, Øvregaten og Dreggen som kan endre poretrykk og grunnvannsstrømning inn mot Bryggen[^ngu-granada-energibronn-bergen-sentrum] [^riksantikvaren-innspill-stiftelsen-bryggen-2026] [^ngu-rapport-2005-080].
* **Dialog med UNESCO og nasjonal innsigelse:** Dersom en plan eller et tiltak kan medføre negative konsekvenser for FUV/OUV (som i ytterste konsekvens kan sette verdensarvstatusen i fare), skal Riksantikvaren kontaktes tidlig for å avklare dialog og rapportering til UNESCO før vedtak fattes[^miljodirektoratet-m1941-verdensarv-ku]. Både Vestland fylkeskommune og Riksantikvaren kan fremme **innsigelse** til kommunale planforslag dersom nasjonale kulturminne- og verdensarvinteresser tilsidesettes[^riksantikvaren-veileder-ansvarsforskriften] [^miljoloeftet-saksutgreiing-bryggen].

---

## 3. Urban hydrogeologi, anaerobe kulturlag og grunnvanns-/setningsovervåking

### 3.1 Kjemisk-fysiske betingelser for bevaring av organisk materiale og trefundamenter

Gjennom mer enn 900–1000 år med gradvis utfylling i Vågen frem til dagens sjøfront ble nådd rundt år `1500`, ble Bryggen bygget ut på grovt laftede, steinfylte tømmerkasser (**bolverkskar**) og akkumulerte kulturlag bestående av bygningsrester, brannlag, treverk, tekstiler, lær og annet organisk materiale[^riksantikvaren-bryggen-verdensarv] [^stiftelsen-bryggen-grunnforhold]. Dagens trebygninger står uten dype peler til fjell; de hviler direkte på krysslagte tømmerstokker (**bolverk**) lagt oppå kulturlagene og brannlaget fra `1702`[^riksantikvaren-klimatilpasning-bryggen] [^stiftelsen-bryggen-grunnforhold] [^byggogbevar-bellegarden-bryggen]. *(Merk kildevariasjon for Intermission: Riksantikvaren angir tykkelsen på kulturlagene til **opptil 10 meter** med et volum på `100 000 m³`, mens Stiftelsen Bryggen angir kulturlag på **opptil over 8 meter** og en samlet dybde på **ca. 12 meter ned til grunnfjellet** under de fremste bygningene mot Vågen, noe som samsvarer med dypeste sonderboring `52878` / `MB 17` på `12,62 m` i løsmasse i [NGU GRANADA](/references/ngu-granada-bryggen-grunnvann.md)[^ngu-granada-sonderboring-bryggen] [^riksantikvaren-klimatilpasning-bryggen] [^stiftelsen-bryggen-grunnforhold].)*

Langsiktig *in situ*-bevaring av disse organiske avsetningene og trekonstruksjonene forutsetter et stabilt **anaerobt (oksygenfritt) og vannmettet miljø**[^riksantikvaren-klimatilpasning-bryggen] [^riksantikvaren-insitu-kulturlag-2026]:

* **Mettet vs. umettet sone og redokspotensial:** Så lenge kulturlagene og bolverkene ligger permanent i **mettet sone** (under grunnvannsspeilet) med lavt oksygeninnhold, lav og jevn jordtemperatur og **negative redoksmålinger (reduserende kjemiske forhold)**, bremses biologisk og kjemisk nedbrytning til et minimum[^riksantikvaren-klimatilpasning-bryggen] [^riksantikvaren-insitu-kulturlag-2026]. Grunnvann har vesentlig lavere oksygeninnhold enn fritt overflatevann og bidrar samtidig med hydrostatisk poretrykk som bærer og stabiliserer korn- og fiberstrukturen i grunnen[^riksantikvaren-klimatilpasning-bryggen].
* **Konsekvenser av grunnvannssenkning:** Synker grunnvannsspeilet – eller oppstår store sesongmessige svingninger i fluktueringssonen – blir tidligere vannmettede kulturlag liggende i **umettet sone**[^riksantikvaren-insitu-kulturlag-2026]. Da trenger atmosfærisk oksygen inn i porene, redokspotensialet blir positivt (oksiderende), og sopp, bakterier og kjemisk oksidasjon bryter raskt ned organisk arkeologisk materiale og bærende tømmerfundamenter[^riksantikvaren-klimatilpasning-bryggen] [^riksantikvaren-insitu-kulturlag-2026]. Samtidig fører uttørking, tap av poretrykk og biologisk massetap til irreversibel komprimering av lagene, som forplanter seg opp i trehusene som høye og romlig ujevne **setninger**[^ngu-rapport-2008-069] [^riksantikvaren-klimatilpasning-bryggen].

```mermaid
flowchart LR
    A["Drenerende inngrep (Utett byggegrop / spunt / energibrønn / tette gateflater)"] --> B["Senket grunnvannsspeil og tapt poretrykk under Bryggen"]
    B --> C["Kulturlag og bolverk eksponeres i umettet, oksygenrik sone"]
    C --> D["Aerob mikrobiell råte, tap av arkeologisk kildeverdi og lagkomprimering"]
    D --> E["Skjevsetninger, konstruksjonssvikt og sekundære fuktskader i fredete trehus"]
    E --> F["Tiltak: Spunttetting, bentonittdemning, SuDS-regnbed og NS-EN 17652:2022 overvåking"]
    F -->|"Gjenoppretter mettet anaerob sone"| B
```

### 3.2 Erfaringene fra grunnvannssenkningen ved SAS-hotellet og Grunnvannsprosjektet (`2011–2017`)

Systematisk miljø- og setningsovervåking på Bryggen startet i `2000–2001` etter at alvorlige setningsskader ble observert i Nordre Bredsgården og Bugården[^riksantikvaren-insitu-kulturlag-2026] [^stiftelsen-bryggen-sikring]. Norges geologiske undersøkelse (NGU) utarbeidet en transient numerisk hydrogeologisk modell for Bryggen og tilgrensende områder, dokumentert i rapportene **`NGU 2005.080`** og **`NGU 2008.069`**[^ngu-granada-faktaark-52864] [^ngu-rapport-2005-080] [^ngu-rapport-2008-069]. Modelleringen og grunnundersøkelsene fastslo to hovedårsaker til grunnvannssenkningen:

1. **Lekkasje *gjennom* spuntveggen** rundt den dype, drenerte byggegropen/kjelleren til SAS-hotellet på nabotomten like nord for Bryggen[^ngu-rapport-2005-080] [^riksantikvaren-klimatilpasning-bryggen].
2. **Strømning *under* spuntveggen gjennom oppsprukket berggrunn**, kombinert med redusert naturlig nydanning av grunnvann på grunn av tette urbane overflater som ledet regnvann bort i avløpsnettet[^ngu-rapport-2005-080] [^riksantikvaren-klimatilpasning-bryggen].

På bakgrunn av en ekstrabevilling over statsbudsjettet i `2011` gjennomførte Riksantikvaren i samarbeid med NIKU, NGU og Multiconsult **Grunnvannsprosjektet på Bryggen** (`2011–2016/2017`)[^riksantikvaren-insitu-kulturlag-2026] [^riksantikvaren-klimatilpasning-bryggen] [^niku-grunnvannsprosjektet-bryggen]:

* **Tetting av spuntvegg og underjordisk bentonittdemning:** Spuntveggen rundt hotelltomten mot nord ble tettet for å stanse direkte utlekking av grunnvann fra verdensarvområdet, og i bakre del av Bugården ble det i februar `2012` konstruert en underjordisk demning fylt med **bentonittleire** for å holde grunnvannet tilbake i kulturlagene[^riksantikvaren-klimatilpasning-bryggen] [^niku-grunnvannsprosjektet-bryggen]. Alle gravetiltak ble forhåndsvurdert med prøvehull/grunnboringer og arkeologisk overvåket av NIKU slik at intakte kulturlag (bl.a. en høymiddelaldersk mur ved Koren Wibergs plass og en kisteveit fra før 1702-brannen nederst i Bugården) ikke ble skadet[^niku-grunnvannsprosjektet-bryggen].
* **Lokal overvannsinfiltrasjon (SuDS):** For å gjenopprette vannbalansen ble oppsamlet regnvann fra tak og åpne plasser ledet til lokale infiltrasjonsanlegg – herunder **regnbed**, grønne grøfter, plenforsenkninger og infiltrasjonsledninger – som sakte filtrerer vannet ned i grunnen og hever grunnvannsspeilet[^riksantikvaren-klimatilpasning-bryggen] [^niku-grunnvannsprosjektet-bryggen].

### 3.3 Målebrønner (`NGU GRANADA`), `MOV BY` og standarden `NS-EN 17652:2022`

Overvåkingen på Bryggen er Norges lengstlevende arkeologiske miljøovervåkingsprogram og inngår fra `2025` i Riksantikvarens integrerte nasjonale program **`MOV BY`** (som samler de tidligere programmene `MABYMOV` og `MOV Bryggen`, utført av NIKU for perioden frem mot `2030`)[^riksantikvaren-kulturlag-middelalderbyene] [^riksantikvaren-insitu-kulturlag-2026].

* **Registrerte sonder- og overvåkingsboringer i NGU GRANADA:** I det nasjonale grunnvannsregisteret [NGU GRANADA](/references/ngu-granada-bryggen-grunnvann.md) er det innenfor selve Bryggen-utsnittet (`5.3210–5.3265° Ø, 60.3962–60.3990° N`) registrert **28 sonder-/overvåkingsboringer** i løsmasse (målebrønnserien `MB 1`–`MB 22` m.fl., etablert av Multiconsult AS i `2002` og `2007`, knyttet til oppdragsnr. `400962` og NGU-rapportene `2005.080` og `2008.069`)[^ngu-granada-sonderboring-bryggen] [^ngu-granada-faktaark-52864]. Boringene dokumenterer både lav terrengkote nær kaifronten og stor variasjon i løsmassetykkelse, fra `1,12 m` i indre sone (`52876` / `MB 14`) til `12,62 m` i `52878` (`MB 17`), utført med `80 mm` naverbor og blant annet `50 mm` indre PEH-rør[^ngu-granada-sonderboring-bryggen].

| NGU Brønn-ID | Betegnelse | Boredato | Boret lengde i løsmasse | Terrengkote / utførelse | Koordinat (`WGS84`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `52864` | `MB 1` | `2002-01-01` | `3,88 m` | Løsmasse (knyttet til `NGU 2005.080` / `2008.069`) | `60.397544° N, 5.324393° Ø`[^ngu-granada-sonderboring-bryggen] [^ngu-granada-faktaark-52864] |
| `52866` | `MB 4` | `2002-01-01` | `8,70 m` | Kote terreng `1,7`; naverbor `Ø 80 mm` | `60.397485° N, 5.323219° Ø`[^ngu-granada-sonderboring-bryggen] |
| `52869` | `MB 7` | `2002-01-01` | `6,70 m` | Kote terreng `4,3`; naverbor `Ø 80 mm` | `60.397902° N, 5.323990° Ø`[^ngu-granada-sonderboring-bryggen] |
| `52870` | `MB 8` | `2007-02-01` | `4,00 m` | Kote terreng `4,4` (topp rør `4,31`); PEH indre `Ø 50 mm` | `60.397911° N, 5.324007° Ø`[^ngu-granada-sonderboring-bryggen] |
| `52874` | `MB 12` | `2002-01-01` | `9,57 m` | Løsmasse, søndre del av utsnittet | `60.396826° N, 5.323784° Ø`[^ngu-granada-sonderboring-bryggen] |
| `52878` | `MB 17` | `2002-01-01` | `12,62 m` | Dypeste registrerte løsmasseboring i utsnittet | `60.397712° N, 5.323630° Ø`[^ngu-granada-sonderboring-bryggen] |

* **Instrumentering og overgang til `NS-EN 17652:2022`:** Totalt har inntil **42 miljøbrønner** vært etablert på Bryggen – fordelt på brønner satt i selve de arkeologiske kulturlagene og dypere brønner ført ned til den gamle sjøbunnen under bygningene – supplert med kontinuerlige multisonder, sensorer i jordprofil nord for Bredsgården (installert i `2007` og utvidet i `2010`) og faste geodetiske målepunkter på bygninger og terreng for setningsmåling[^riksantikvaren-insitu-kulturlag-2026] [^riksantikvaren-klimatilpasning-bryggen]. Fra `2009` fulgte målingene norsk standard `NS 9451:2009`, og fra `2025` gjennomføres overvåkingen etter den felles europeiske og norske standarden **`NS-EN 17652:2022`** (*Kulturminner – Undersøkelse og overvåkning av arkeologiske kulturlag for in situ-bevaring*, oversatt til norsk i 2025 og utdypet i Riksantikvarens veileder fra 2026)[^riksantikvaren-insitu-kulturlag-2026].
* **Teknisk skille mellom brønntyper og kvalitetskrav:** Standarden er faglig veiledende, men legges til grunn i forvaltningens dispensasjonsvilkår etter `kml. §§ 8 og 10`[^riksantikvaren-insitu-kulturlag-2026]. Den skiller mellom **piezometerbrønner** (som kun måler grunnvannsnivå og poretrykk) og **miljøbrønner** (filterrør som tillater vannprøvetaking og installasjon av multisonder for kjemiske og fysiske parametre som redoks, pH, ledningsevne, oksygen og temperatur)[^riksantikvaren-insitu-kulturlag-2026]. Beslutningsprosessen følger fire trinn (*1: Skrivebordsstudie* -> *2: Foreløpig ikke-invasiv vurdering* -> *3: Detaljert vurdering med kjerneboring/miljøbrønn* -> *4: Beslutning og «Planlegg–Gjennomfør–Sjekk–Juster»-overvåking med definerte grenseverdier og avbøtende tiltak*)[^riksantikvaren-insitu-kulturlag-2026]. Overvåkingsprogrammet bør tinglyses som heftelse på berørt eiendom, rådata skal følge **FAIR-prinsippene**, og grunnundersøkelser er underlagt lovpålagt oppgaveplikt til **NADAG** (Nasjonal database for grunnundersøkelser)[^riksantikvaren-insitu-kulturlag-2026].

### 3.4 Klimatilpasning og strenge krav til byggegroper, spunt og energibrønner i buffersonen

* **Sammensatte klimautfordringer (overvann, temperatur og stormflo):**
  1. *Intens nedbør og overvannskvalitet:* Økte nedbørsmengder er gunstig for vannmettingen så lenge SuDS-anleggene fungerer, men tilstopping eller innførsel av forurenset overflatevann kan utløse uønskede kjemiske endringer i kulturlagene[^riksantikvaren-klimatilpasning-bryggen].
  2. *Temperaturøkning og tørke:* Høyere luft- og jordtemperaturer (både klimatiske tørkeperioder og lokal varmetilførsel fra oppvarmede nabobygg eller gulvvarme, som i andre norske overvåkingsprosjekter har gitt kritisk temperaturøkning på `7–8 °C` og akselerert aktiv nedbrytning) øker fordamping og biologisk nedbrytningshastighet[^riksantikvaren-klimatilpasning-bryggen] [^riksantikvaren-insitu-kulturlag-2026].
  3. *Havnivåstigning og stormflo:* Fordi terrengnivået i front av Bryggen ligger lavt over havet (jf. terrengkote `1,7` ved målebrønn `MB 4`), fører stigende havnivå kombinert med stormflo fra Vågen til økt risiko for oversvømming og **inntrengning av oksygenrikt saltvann** i kulturlagene, som ifølge Riksantikvaren øker nedbrytningshastigheten i lagene[^ngu-granada-sonderboring-bryggen] [^unesco-whc-bryggen-59] [^riksantikvaren-klimatilpasning-bryggen].
* **Restriksjoner på byggegroper, spunt, peling og energibrønner i og rundt buffersonen:** I [NGU GRANADA](/references/ngu-granada-bryggen-grunnvann.md) er det i det utvidede sentrumsutsnittet rundt Vågen (`5.3150–5.3350° Ø, 60.3920–60.4030° N`) registrert **20 energibrønner**[^ngu-granada-energibronn-bergen-sentrum]. Ettersom NGU-modelleringen påviste direkte hydraulisk forbindelse mellom oppsprukket berggrunn og de overliggende kulturlagene, utgjør både åpne byggegroper, utette spuntvegger og dype energibrønner i berg innenfor tilsigsområdet en direkte drenerings- og setningsrisiko[^ngu-rapport-2005-080] [^bergen-kommune-detaljregulering-middelalderbyen]. I Bergen kommunes reguleringspraksis for *Middelalderbyen Bergen* (`pbl. § 12-7` nr. 6) og etter fareforbudet i `kml. § 3` første ledd er tiltak som kan senke grunnvannsnivået eller øke setningsrisikoen forbudt med mindre tiltakshaver gjennom hydrogeologisk modellering og miljøovervåking dokumenterer at poretrykk, vannstand og jordtemperatur ikke påvirkes negativt (vanntette byggegroper/injisert spunt til tett fjell og fullt tette fôringsrør gjennom løsmasser og sprekkesoner)[^lovdata-kulturminneloven] [^riksantikvaren-insitu-kulturlag-2026] [^bergen-kommune-detaljregulering-middelalderbyen]. Der fundamentering gjennom kulturlag unntaksvis tillates i middelalderbyen, fastslo Riksantikvarens *Peleprosjekt* (`2005–2007`) at **borede stålpeler** gir minst skade utenfor borepunktet, og at frilagte kulturlag må forsegles med tett, **ikke-marin leire** fremfor grov grus som slipper inn oksygen[^riksantikvaren-insitu-kulturlag-2026].

---

## 4. Helhetlig brannsikring av trehusbebyggelsen

### 4.1 Historiske bybranner og bygningsmessig brannsmittefare

Brann har gjennom hele Bergens historie vært den største eksistensielle trusselen mot Bryggen[^riksantikvaren-bryggen-verdensarv] [^unesco-whc-bryggen-59]:

* **11 utgravde middelalder-/storbranner, 1702-brannen og 1955-brannen:** De arkeologiske utgravningene etter storbrannen **4. juli 1955** avdekket brannlag etter **11 tidligere storbranner** i grunnen[^riksantikvaren-bryggen-verdensarv]. Den altødeleggende **bybrannen i 1702** la hele bykjernen og Bryggen i aske og danner opphavet til dagens stående tregårder, som ble gjenreist direkte på brannlaget etter middelalderens eiendomsstruktur[^riksantikvaren-bryggen-verdensarv] [^stiftelsen-bryggen-grunnforhold]. På 1900-tallet ble Bryggen hardt skadet ved eksplosjonen i et ammunisjonsskip på Vågen i **1944**, før **storbrannen i 1955** (etterfulgt av en ny brann i `1958` og brann i Finnegården i `1982`) utslettet den nordlige delen av Bryggen og utløste opprettelsen av Stiftelsen Bryggen i `1962`[^riksantikvaren-bryggen-verdensarv] [^stiftelsen-bryggen-fagpresentasjon].
* **Strukturell sårbarhet:** Trehusene på Bryggen ble oppført lenge før moderne krav om `8 meter` brannavstand eller gjennomgående brannvegger; de lange, tørre tømmerrekkene med åpne svalganger, smale overbygde trepassasjer og ventilerte tegltak gir ved antennelse svært rask flammefront- og røykgasspredning[^riksantikvaren-bryggen-verdensarv] [^bergen-kommune-brannsikringsplan-trehus]. Bryggen inngår derfor som det mest kritiske av de **12 tette trehusområdene** (om lag `3 000` bygg) i Bergen kommunes *Helhetlig brannsikringsplan for tett trehusbebyggelse*, vedtatt av Bergen bystyre `17. februar 2016` med `34` risikoreduserende tiltak[^bergen-kommune-brannsikringsplan-trehus].

### 4.2 Passiv, strukturell og organisatorisk brannsikring

Fordi tunge tekniske inngrep som moderne gipsinnkledning eller utskifting av originale laftevegger og labankdører vil ødelegge de fredete interiørene (`kml. § 15`), kombineres bevarte historiske branngater og tilpasset seksjonering (`pbl. § 31-4`) med et strengt organisatorisk brannvernregime[^lovdata-kulturminneloven] [^lovdata-plan-og-bygningsloven] [^stiftelsen-bryggen-brannvern]:

* **Historiske og moderne branngater:** I middelalderen fungerte fem tverrgående allmenninger som branngater (hvorav Dreggsallmenningen og Nikolaikirkeallmenningen fortsatt eksisterer), ildsteder var forbudt i selve tregårdene og henvist til egne ildhus/schøtstuer i bakkant, og verdifulle varer ble lagret i de seks brannsikre steinkjellerne[^riksantikvaren-bryggen-verdensarv] [^unesco-whc-bryggen-59]. For å sikre adkomst for slokkeinnsats og hindre brannsmitte ble enkelte bakre bygninger flyttet i `1965` og den brosteinsbelagte gaten **Bryggestredet** anlagt i `1969` som branngate[^riksantikvaren-bryggen-verdensarv] [^unesco-whc-bryggen-59].
* **Organisatoriske forbud og eliminering av tennkilder (lokalt/kontraktuelt regime):** Stiftelsen Bryggen har egen **brannvernleder** og håndhever ufravikelige sikkerhetsregler for alle brukere og leietakere: (1) totalforbud mot bruk av stearinlys, fakler eller enhver annen form for åpen flamme, (2) totalt røykeforbud i samtlige bygninger og passasjer, (3) **absolutt forbud mot overnatting** i lokalene på Bryggen, og (4) krav om tidsur på kaffetraktere og vannkokere[^stiftelsen-bryggen-brannvern]. Gjennom Bergen kommunes lokale brannsikringsplan er det i tillegg innført **totalforbud mot fyrverkeri** i hele den tette trehusbebyggelsen, samt reduksjon av utvendige påtenningskilder gjennom bossnett og låsbare, brannfôrede avfallsbeholdere[^bergen-kommune-brannsikringsplan-trehus].
* **Rømningssikkerhet ved høy turistbelastning:** Med over `2,3 millioner` årlige passeringer gjennom de trange passasjene har Stiftelsen Bryggen i `2025–2026` (med finansiell støtte fra Bergen Havn) gjennomført en akselerert fornyelse av anleggene for **nød- og orienteringsbelysning** parallelt med sprinkleroppgraderingen[^bergen-havn-sprinkler-bryggen-2026].

### 4.3 Aktiv brannsikring: Tidlig deteksjon, sprinkler-/tåkeanlegg, slokkevann og samvirke

Den aktive brannsikringen på Bryggen er bygget opp for å detektere og slå ned branntilløp i startfasen med minimale antikvariske inngrep:

* **Tidlig innvendig og utvendig branndeteksjon (varmekamera):** Tidlig varsling med direkteoverføring til **Bergen brannvesen** kombinerer innvendig deteksjon med **kontinuerlig utvendig varmekameraovervåking (termiske kameraer)**[^unesco-whc-bryggen-59] [^bergen-kommune-brannsikringsplan-trehus]. Varmekameraovervåkingen ble gjennomført på Bryggen som det første av de tolv tette trehusområdene i Bergen etter brannsikringsplanen fra `2016`, nettopp for å fange opp utvendige branntilløp, varmgang eller påtenning i passasjer, fasader og takflater før en brann får fotfeste i ventilerte trekonstruksjoner[^bergen-kommune-brannsikringsplan-trehus].
* **Felles sprinkleranlegg (`~30 km` rørnett) og systematisk utskifting:** Allerede i `1962–1966` ble det installert omfattende sprinkleranlegg på Bryggen[^bergen-havn-sprinkler-bryggen-2026] [^stiftelsen-bryggen-fagpresentasjon]. Stiftelsen Bryggen har felles drift av sprinkleranlegget, som omfatter rundt **30 kilometer (tre mil) med sprinklerrør**[^bergen-havn-sprinkler-bryggen-2026] [^stiftelsen-bryggen-brannvern]. Fordi mange av 1960-tallsanleggene har nådd sin tekniske levetid, gjennomføres det en systematisk utskifting og oppgradering (bl.a. i bakre del av Jacobsfjorden i `2025`), der støtte fra Bergen Havn har økt fornyelsestakten fra rundt en kvart bygning til om lag **én bygning i året**[^bergen-havn-sprinkler-bryggen-2026].
* **Byggesaks-, frednings- og VA-tekniske krav til sprinkler, vanntåke og brannvann:**
  * *Søknadsplikt og gebyrfritak:* Nyetablering eller vesentlig oppgradering av automatiske slokkesystemer (sprinkler og høytrykks vanntåkeanlegg som forstøver vann med pumper og høytrykksdyser for redusert vannskade) er søknadspliktig etter `pbl. § 20-1` bokstav f og krever antikvarisk dispensasjon etter `kml. § 15a` for rørføringer og festepunkter i fredet konstruksjon[^lovdata-kulturminneloven] [^lovdata-plan-og-bygningsloven] [^bergen-kommune-sprinkler-slokkevann]. For å stimulere til aktiv sikring i tett trehusbebyggelse har Bergen bystyre innført lokalt fritak for kommunalt byggesaksgebyr og alarmabonnementsutgifter for private tiltakshavere[^bergen-kommune-brannsikringsplan-trehus].
  * *Tilbakeslagssikring (`NS-EN 1717`) og pumpe-/bufferkrav:* Etter Bergen Vanns oppdaterte tekniske retningslinjer og VA-norm (`august 2026`) skal alle automatiske slokkesystemer tilknyttet kommunalt nett ha tilbakeslagssikring etter **`NS-EN 1717`** i minimum **væskekategori 3** (uten tilsetninger inntil `DN20`) eller **væskekategori 4** (ved tilsatsstoffer eller dimensjon over `DN20`; væskekategori 2 er ikke tillatt)[^bergen-kommune-sprinkler-slokkevann]. Direkte bruk av sprinklerpumpe eller høytrykkspumpe på det kommunale vannledningsnettet er forbudt; anlegg med pumper/kompressorer skal ha fysisk vannskille/buffervolum med mykstengende inntaksventil[^bergen-kommune-sprinkler-slokkevann].
  * *Slokkevannsansvar og testrestriksjoner:* Mens kommunen etter `forskrift om brannforebygging § 21` har overordnet ansvar for alminnelig slokkevann til brannvesenet, påhviler ansvaret for tilstrekkelig vannmengde og trykk til bygningens automatiske sprinkler-/tåkeanlegg tiltakshaver etter `pbl. § 27-1`[^bergen-kommune-sprinkler-slokkevann]. Tappeprøver på nettet er forbudt i høylastperiodene `kl. 06–09` og `15–18`, krever forhåndsgodkjenning minst `3 virkedager` før ved uttak inntil `10 l/s`, og er som hovedregel forbudt over `10 l/s` (særskilt søknad `15 virkedager` før) for å hindre trykkslag, ledningsbrudd, falske sprinkleralarmer i nabobygg og innsug/forurensning etter `drikkevannsforskriften § 15`[^bergen-kommune-sprinkler-slokkevann].

> **Evidensgap markert for Intermission (`cli:verify`):** Detaljert sonekart og eksakt fordeling mellom innvendige våt-/tørrsprinklerkurser, eventuelle høytrykks vanntåkesoner og utvendige fasade-/taksprinklerkurser per enkeltgård på Bryggen, samt lokale hydrauliske kapasitetsdata for vannledningsnettet (som Bergen Vann underlegger krav om dokumentert tjenstlig behov i sensitive områder[^bergen-kommune-sprinkler-slokkevann]), er ikke åpent publisert i offentlige kilder av sikringshensyn.

---

## 5. Prosessuell autentisitet, istandsetting og tradisjonshåndverk

### 5.1 Konstruksjonstypologi: Laft, svalganger i stolpe-/bjelkekonstruksjon og bolverk

Bebyggelsen på Bryggen representerer en særpreget vestnorsk og nordeuropeisk maritim trearkitektur der to konstruksjonssystemer virker sammen i samme gårdrekke[^geonorge-wfs-fredabygninger-bryggen] [^unesco-whc-bryggen-59]:

1. **Laftede tømmerkasser:** Selve stue- og lagervolumene (som de fredete treetasjes sjøstuene `87126-1` Bygning BA og `87126-2` Bygning BB i Bugården, eller Bellegården oppført i `1769` i `3"` laftetømmer) er oppført i lafteverk med saltak tekt med rød tegl, utvendig supanel eller liggende kledning på værutsatte gavler og langvegger, smårutede krysspostvinduer og labankdører mot passasjen[^geonorge-wfs-fredabygninger-bryggen] [^byggogbevar-bellegarden-bryggen].
2. **Utkragede svalganger i stolpe- og bjelkekonstruksjon (grindbygg-/bindingsverkstradisjon):** Langs gårdspassasjene er de laftede husene bundet sammen av åpne eller brystningspanelte svalganger og utkragede tak i stolpe- og bjelkekonstruksjon med vindearbeider/vareheiser, båret over grunnen av krysslagte tømmerfundamenter (**bolverk**) eller steinsatte ringmurer[^geonorge-wfs-fredabygninger-bryggen] [^riksantikvaren-bryggen-verdensarv] [^unesco-whc-bryggen-59] [^byggogbevar-bellegarden-bryggen].

### 5.2 Prosjekt Bryggen og prinsippet om prosessuell restaurering

Da tilstanden på Bryggen ble kartlagt i `1999`, befant om lag **to tredjedeler av bygningsmassen seg i tilstandsgrad 3 (`TG3`)** med omfattende råte-, insekt- og setningsskader[^stiftelsen-bryggen-fagpresentasjon]. Stiftelsen Bryggen tok i `1998` initiativ til **Prosjekt Bryggen**, som fra `2000` ble etablert som et langsiktig statlig opprustningsprogram med mål om å sette bygningsmassen i stand til et slikt nivå at kun vanlig vedlikehold er nødvendig for videre drift[^unesco-whc-bryggen-59] [^stiftelsen-bryggen-prosessuell-restaurering].

Metodikken på Bryggen bygger på samspillet mellom **materiell autentisitet** og **prosessuell autentisitet** (*prosessuell restaurering*)[^stiftelsen-bryggen-prosessuell-restaurering]:

* **Materiell autentisitet og helhetsvurdering på tvers av anlegget:** Grunnregelen er å bevare mest mulig originalt historisk materiale og begrense utskifting til et minimum[^unesco-whc-bryggen-59] [^stiftelsen-bryggen-prosessuell-restaurering]. Tilstandsvurdering av bærende historiske tømmerkonstruksjoner støttes i dag av den europeiske og norske standarden **`NS-EN 17121:2019`** (*Bevaring av kulturminner – Historiske trekonstruksjoner – Veiledning for tilstandsvurdering av bærende trekonstruksjoner*)[^standard-norge-nsen-17121]. Fordi Bryggen består av et stort antall nært beslektede bygninger, vurderes hvert enkelt inngrep i lys av hele kulturmiljøet: sjeldne bygningsdeler og underrepresenterte tidslag vernes særskilt strengt, og der et element må skiftes ut i én bygning, sikrer man at tilsvarende originalelement er bevart i en annen[^stiftelsen-bryggen-prosessuell-restaurering].
* **Prosessuell autentisitet langs hele verdikjeden:** Fordi treverk i vestlandsklima brytes ned av råtesopp og skadeinsekter – særlig **stripet borebille («mit»)**, som spiser opp den seige yteveden i tak- og laftekonstruksjoner slik at bare kjerneveden beholder bæreevnen – må svekkede konstruksjonsdeler tidvis spunsjes eller skiftes ut[^unesco-whc-bryggen-59] [^byggogbevar-bellegarden-bryggen]. Prosessuell restaurering krever da bruk av **nye materialer med original materialkvalitet** bearbeidet med **opprinnelige håndverksteknikker og verktøy**[^stiftelsen-bryggen-prosessuell-restaurering]:
  * *Tømmerutvelgelse og kjerneved av furu:* Tømmeret velges ut allerede på rot i skogen for å sikre tettvokst furu med høy andel malm/kjerneved, inkludert detaljforskning på historiske tømmertransportlinjer fra distriktene og riktig saltprosent i fløtet/sjølagret tømmer[^stiftelsen-bryggen-prosessuell-restaurering] [^stiftelsen-bryggen-fagpresentasjon] [^byggogbevar-bellegarden-bryggen].
  * *Verktøyspor og spesialtilvirkede komponenter:* Håndverkerne analyserer originale verktøyspor (fra øks, oppgangssag og profilhøvler) og samler inn eller håndlager eksakte kopier av historiske høvler for å fremstille supanel, listverk og vinduskarmer historisk korrekt[^stiftelsen-bryggen-prosessuell-restaurering]. I tillegg benyttes tradisjonelt produsert vindusglass, håndsmidde spiker, trenagler og beslag, samt stratigrafiske fargeundersøkelser for historisk korrekt overflatebehandling[^unesco-whc-bryggen-59] [^stiftelsen-bryggen-prosessuell-restaurering].

### 5.3 Sikring, jekking og fundamentutbedring over levende kulturlag – samt dokumentasjonskrav

I forvaltningen på Bryggen skilles det operativt mellom **sikringstiltak** (akutte eller forebyggende avstivnings- og stabiliseringstiltak for å hindre at en bygning i dårlig forfatning forfaller ytterligere mens den venter på full restaurering, historisk delfinansiert med inntil `90 %` offentlig tilskudd under Prosjekt Bryggen) og full **antikvarisk istandsetting**[^riksantikvaren-veileder-ansvarsforskriften] [^stiftelsen-bryggen-sikring].

Jekking, oppretting og utskifting av råtne bolverk under skjevsatte trehus (som i Bellegården, der diagonale setninger nådde `60 cm` og endret dråpefallet slik at regnvann ga sekundære råteskader i lafteveggen, eller i `Bygning 1c` i Nordre Bredsgården/Bugården etter grunnvannslekkasjen mot nord) er teknisk og rettslig komplekse operasjoner fordi byggets fundament hviler direkte på automatisk fredete kulturlag[^stiftelsen-bryggen-sikring] [^byggogbevar-bellegarden-bryggen]:

1. **Samordnet konstruktiv sikring og arkeologisk utgraving:** Erfaringene fra sikringen av **`Bygning 1c` (`2011`)** viser hvor følsomt samspillet mellom overbygning og bygrunn er: Da rundt `70 tonn` nyere betong i 1. etasje ble fjernet for å avlaste vekten på kulturlagene og bygget ble avstivet med skråstilte søyler, begynte tømmerkassen å sige ytterligere fordi det underliggende bolverket var gjennområttent og betongplaten hadde holdt konstruksjonen sammen[^stiftelsen-bryggen-sikring]. Tiltaket måtte utvides med innvendige opplengjere, jekkpunkter langs nordveggen, midlertidig såle med svill under sørveggen og avstempling ned til faste masser[^stiftelsen-bryggen-sikring]. Fordi etablering av trygge jekk- og avstemplingspunkter krevde fjerning av det råtne bolverket ned i bygrunnen, måtte det først gjennomføres en **arkeologisk utgraving** i et to meter bredt prøvefelt inne i 1. etasje (hvor steinsatt gulv, steinheller og eldre sand-/leirfyllmasser under bolverket ble avdekket og dokumentert)[^stiftelsen-bryggen-sikring].
2. **Todelt tillatelses- og dokumentasjonsplikt:** Ethvert slikt jekke- og fundamenttiltak utløser krav om *både* dispensasjon etter `kml. § 15a` fra **Vestland fylkeskommune** for inngrepet i den fredete trebygningen *og* tillatelse/vilkår etter `kml. §§ 8 og 10` fra **Riksantikvaren** (med utøvende arkeologisk gransking/overvåking ved **NIKU**) så snart arbeidet berører kulturlagene under svill og bolverk[^lovdata-kulturminneloven] [^riksantikvaren-veileder-ansvarsforskriften] [^stiftelsen-bryggen-sikring]. Etter fullført tiltak kreves to sett sluttarkivdokumenter: en **bygningsantikvarisk sikrings-/restaureringsrapport** (som dokumenterer oppmåling før og etter jekking, utskiftede og bevarte tømmerdeler, materialkvalitet og verktøybruk) og en **arkeologisk utgravnings-/overvåkingsrapport** (med ferdigmelding innen tre uker etter avsluttet feltarbeid, jf. ansvarsforskriften `§ 7 (2)`, samt geotekniske/miljøovervåkingsdata innrapportert i tråd med `NS-EN 17652:2022` og NADAG)[^riksantikvaren-veileder-ansvarsforskriften] [^riksantikvaren-insitu-kulturlag-2026] [^stiftelsen-bryggen-sikring].

---

## 6. Samlet sjekkliste for Intermission-gjennomgang (`cli:verify`)

Før videreføring til Stage 2 (`stages/02_script`) bør fagansvarlig revidere følgende dokumenterte kildeavvik og åpne punkter:

| Tema | Status i primærkilder | Anbefalt avklaring ved Intermission |
| :--- | :--- | :--- |
| **Bygningstall på Bryggen** | Varierer mellom `62` (UNESCO / Bergen kommune), `64` (Geonorge WFS utsnitt), `65` (Riksantikvaren) og `66` (Stiftelsen Bryggen / Bergen Havn), med `42` eller `43` i Stiftelsens eie[^geonorge-wfs-fredabygninger-bryggen] [^riksantikvaren-bryggen-verdensarv] [^unesco-whc-bryggen-59] [^bergen-kommune-buffersone-kort-fortalt] [^bergen-havn-sprinkler-bryggen-2026]. | Fastsett om nedstrøms kurs-/briefingmanus skal bruke `62` for UNESCO-verdensarvoppføringen spesifikt og `64–66` når steinkjellere/sidebygg inkluderes. |
| **Kulturlagenes tykkelse** | Oppgis til «opptil 10 meter» hos Riksantikvaren (`100 000 m³`) mot «opptil over 8 meter» kulturlag og «ca. 12 meter ned til grunnfjellet» hos Stiftelsen Bryggen (`12,62 m` i `MB 17`)[^ngu-granada-sonderboring-bryggen] [^riksantikvaren-klimatilpasning-bryggen] [^stiftelsen-bryggen-grunnforhold]. | Behold skillet mellom ren organisk kulturlagstykkelse (`8–10 m`) og total løsmassedybde til berg (`ca. 12–12,6 m`). |
| **Buffersone og `KPA 2027`** | Nytt bestemmelsesområde `#13` (*Buffersone for verdensarvstedet Bryggen*) var på offentlig høring høsten `2026`, men endelig bystyrevedtak og UNESCO-godkjenning etter `43 COM 8B.47` forelå ennå ikke[^riksantikvaren-innspill-stiftelsen-bryggen-2026] [^unesco-decision-43com-8b47] [^bergen-kommune-kpa2027-fagnotat]. | Bekreft gjeldende vedtaksstatus for `KPA 2027` og rullert Forvaltningsplan (`2026+`) ved eventuell senere oppdatering. |
| **Detaljert slokkeanleggsdesign** | Offentlige kilder bekrefter `~30 km` sprinklerrør, utvendig varmekameraovervåking og VA-krav etter `NS-EN 1717`, men ikke rom-/gårdsfordeling av tørr-/våtsprinkler eller tåkesoner[^bergen-kommune-brannsikringsplan-trehus] [^bergen-kommune-sprinkler-slokkevann] [^bergen-havn-sprinkler-bryggen-2026]. | Kan ved behov suppleres med intern ikke-sensitiv branndokumentasjon fra Stiftelsen Bryggen eller Bergen brannvesen. |

<!-- okf:gap-addendum-start -->
> - **Bygningstall på Bryggen:** Stiftelsen Bryggen dokumenterer i fagutredningen *Oppsluttende verdier for Bryggen* (`27.11.2026`) at tallvariasjonen (`58`, `60`, `62` og `66`) skyldes at bygningslistene ved ICOMOS-evalueringen (`1978`) og UNESCO-innskrivingen (`1979`) tok utgangspunkt i *stuer og stuenummer*, der enkelte bygninger ble utelatt, enkelte ble ført som to enheter og Det Hanseatiske Museums bygninger (Finnegården) dels ikke var medregnet[^stiftelsen-bryggen-oppsluttende-verdier-2026]. I offisiell forvaltning brukes derfor **`62` bygninger** som historisk referansetall for selve UNESCO-nominasjonen fra 1979, mens verdensarvstedets faktiske samlede bygningsmasse per desember `2026` utgjør **`66` bygninger totalt**, hvorav **Stiftelsen Bryggen eier `42` bygninger** (to tredjedeler av anlegget) og syv øvrige private og offentlige eiere eier de resterende `24` bygningene[^stiftelsen-bryggen-funksjonsanalyse-2026] [^riksantikvaren-innspill-stiftelsen-bryggen-2026].
> - **Kulturlagenes tykkelse:** NGUs og British Geological Surveys 3D-undergrunnsmodellering for Bryggen fastslår det eksakte stratigrafiske skillet mellom antropogene kulturlag og naturlige kvartærgeologiske løsmasser: De menneskeskapte, organisk rike **arkeologiske kulturlagene** (med 10 eller flere bygningsfaser og mellomliggende brannlag) har en mektighet som **overstiger `8 meter`** på det tykkeste (avrundet til «opptil 10 meter» hos Riksantikvaren), mens **berggrunnsoverflaten** (*Bergensbuen* av grønnstein, fyllitt og gneis med vannførende sprekkesoner) ligger på om lag **`12 meter` under havnivå** ved kaifronten i sørvest og stiger gradvis til ca. `2 meter` under havnivå i bakkant mot nordøst[^ngu-bgs-3d-modelling-bryggen]. Differansen mellom kulturlagenes bunn og fast fjell utgjøres av eldre naturlige **strandavsetninger (høypermeabel strandsand)** som enten hviler direkte på berggrunnen eller over et mellomliggende lag av lavpermeabel **bunnmorene**[^ngu-bgs-3d-modelling-bryggen].
> - **Buffersone og KPA 2027:** Saksregisteret i Bergen kommune (`Plan-ID 71740000`, saksnr. `PLAN-2024/17461`) bekrefter at forslaget til ny kommuneplanens arealdel (`KPA 2027`), inkludert høringstemaet om buffersone rundt Bryggen, lå ute til offentlig ettersyn høsten `2026` med høringsinnspill journalført i september–oktober `2026`, og at planen per desember `2026` fortsatt er under kommunal sluttbehandling uten endelig bystyrevedtak[^bergen-kommune-innsyn-kpa2027] [^bergen-kommune-merknadsskjema-kpa2027]. Etter Bergen kommunes planprogramdokumentasjon skal endelig avgrenset buffersone innarbeides i plankart og bestemmelser før revidert buffersoneforslag oversendes fra Klima- og miljødepartementet til UNESCOs verdensarvkomité for planlagt behandling i **`2027`**[^bergen-kommune-merknadsskjema-kpa2027]. Samtidig bekrefter Vestland fylkeskommune og Stiftelsen Bryggens funksjonsanalyse fra `09.12.2026` at *Forvaltningsplan for verdensarvstedet Bryggen 2021–2025* (vedtatt av Bergen bystyre i februar `2022`) fortsatt er gjeldende styringsdokument ved utgangen av `2026`, mens rullert **`Forvaltningsplan for Bryggen (2027)`** er under utarbeidelse[^stiftelsen-bryggen-funksjonsanalyse-2026] [^vestland-fylke-verdsarv].
> - **Detaljert slokkeanleggsdesign:** Offentlige kilder fra Riksantikvaren dokumenterer at Bryggen var et av landets første tette trehusmiljøer som fikk installert sprinkleranlegg (`1964–65`)[^riksantikvaren-bevaringsprogrammene], og en aktiv Doffin-kunngjøring fra Bergen kommune / Bergen brannvesen (`05.12.2026`, *Branndeteksjonsanlegg Bryggen*, tilbudsfrist `15.01.2027`, estimert verdi `1,5 mill. kr` eks. mva.) fastslår at dagens utvendige varmekamerasystem på Bryggen skal skiftes ut med en ny elektronisk/termisk branndeteksjonsløsning med direkte visning av alarmer og video i **110-sentralen** og idriftsettelse innen **`30.06.2027`**[^doffin-database-for-offentlige]. Detaljerte interne rørtegninger, rom-/gårdsfordeling mellom tørr- og våtsprinklerkurser og lokal hydraulisk nettkapasitet er ikke offentlig publisert på åpne nettsider og gjenstår for eventuell lokal verifisering hos Stiftelsen Bryggen eller Bergen brannvesen.
<!-- okf:gap-addendum-end -->

<!-- okf:adjudications-start -->
> **Intermission Adjudications**
> - **[RESOLVED]** Bygningstall på Bryggen: `Stiftelsen Bryggen dokumenterer i fagutredningen Oppsluttende verdier for Bryggen (27.11.2026) at tallvariasjonen (58, 60, 62 og 66) skyldes at bygningslistene ved ICOMOS-evalueringen (1978) og UNESCO-innskrivingen (1979) tok utgangspunkt i stuer og stuenummer; 62 brukes for 1979-nominasjonen og 66 bygninger totalt (42 hos Stiftelsen Bryggen) for dagens bestand.`
> - **[RESOLVED]** Kulturlagenes tykkelse: `NGUs og British Geological Surveys 3D-undergrunnsmodellering fastslår at de antropogene organiske kulturlagene overstiger 8 meter (opptil 10 m avrundet hos Riksantikvaren), mens total løsmassedybde ned til grunnfjellet (inkl. strandavsetninger og bunnmorene) er ca. 12–12,62 meter ved kaifronten (MB 17).`
> - **[RESOLVED]** Buffersone og KPA 2027: `Bergen kommune (Plan-ID 71740000, PLAN-2024/17461) hadde KPA 2027 med bestemmelsesområde #13 (Buffersone for verdensarvstedet Bryggen) på høring høsten 2026; per desember 2026 gjelder fortsatt Forvaltningsplan 2021–2025 i påvente av bystyrevedtak og UNESCO-behandling i 2027.`
> - **[RESOLVED]** Detaljert slokkeanleggsdesign: `Riksantikvaren og Bergen kommune bekrefter sprinkleranlegg fra 1964–65 (~30 km rør, NS-EN 1717 kat. 3/4) samt pågående utskifting av utvendig varmekamerasystem på Bryggen (Doffin 2026-118865, frist 15.01.2027, drift i 110-sentralen innen 30.06.2027).`
<!-- okf:adjudications-end -->

[^lovdata-kulturminneloven]: Lov om kulturminner [kulturminneloven] (Lovdata NLOD 2.0)
[^lovdata-plan-og-bygningsloven]: Lov om planlegging og byggesaksbehandling (plan- og bygningsloven) — utvalgte verne- og byggesaksbestemmelser (Lovdata NLOD 2.0)
[^unesco-whc-bryggen-59]: Bryggen (Property 59) — UNESCO World Heritage Centre
[^riksantikvaren-klimatilpasning-bryggen]: Klimatilpassingstiltak og miljøovervaking på Bryggen i Bergen — Riksantikvaren
[^stiftelsen-bryggen-grunnforhold]: Grunnforhold — Stiftelsen Bryggen
[^niku-forvaltning-middelalderbyene]: Arkeologiske undersøkelser i middelalderbyene — Norsk institutt for kulturminneforskning (NIKU)
[^bergen-kommune-detaljregulering-middelalderbyen]: Reguleringsbestemmelser med fellesbestemmelser for Middelalderbyen Bergen (setningsrisiko og grunnvann) — Bergen kommune
[^geonorge-wfs-fredabygninger-bryggen]: Geonorge / Riksantikvaren WFS — Kulturminner: Freda bygninger (Bryggen utsnitt)
[^riksantikvaren-bryggen-verdensarv]: Bryggen i Bergen — Riksantikvaren
[^geonorge-wfs-kulturminner-lokaliteter-bryggen]: Geonorge / Riksantikvaren WFS — Kulturminner: Lokaliteter, Enkeltminner og Sikringssoner (Bryggen utsnitt)
[^ngu-rapport-2005-080]: NGU-rapport 2005.080: Hydrologisk modellering Bryggen, Bergen. Midlertidig rapport — NGU
[^riksantikvaren-veileder-ansvarsforskriften]: Veileder til ansvarsforskriften — Riksantikvaren
[^riksantikvaren-insitu-kulturlag-2026]: Undersøkelse og overvåking av kulturlag for in situ-bevaring — Riksantikvaren
[^stiftelsen-bryggen-fagpresentasjon]: Stiftelsen Bryggen — Eierskap, Prosjekt Bryggen og tradisjonshåndverk
[^stiftelsen-bryggen-sikring]: Sikring (Bygning 1c mv.) — Stiftelsen Bryggen
[^bergen-kommune-kpa2027-fagnotat]: Fagnotat til offentlig ettersyn: Kommuneplanens arealdel KPA 2027 — Bergen kommune
[^bergen-kommune-forvaltning-verdensarv]: Forvaltning av verdensarv (Bryggen) — Bergen kommune
[^bergen-kommune-sprinkler-slokkevann]: Sprinkleranlegg, automatiske slokkesystemer og slokkevann — Bergen kommune
[^nou-2025-3-regjeringen]: NOU 2025: 3 — regjeringen.no
[^miljoloeftet-saksutgreiing-bryggen]: Saksutgreiing om kulturminnemyndighet og UNESCO Advisory Mission — Miljøløftet
[^miljodirektoratet-m1941-verdensarv-ku]: M-1941 Konsekvensutredning for verdensarvområder — Miljødirektoratet
[^bergen-kommune-buffersone-kort-fortalt]: Buffersone – kort fortalt (Verdensarv Bryggen) — Bergen kommune
[^bergen-kommune-brannsikringsplan-trehus]: Brannsikringsplan for de tette trehusområdene i Bergen — Bergen kommune
[^brreg-enhet-971481803]: Brønnøysundregistrene Enhetsregisteret — STIFTELSEN BRYGGEN (org.nr. 971 481 803)
[^kartverket-adresse-bredsgarden-1]: Kartverket Geonorge Adresse-API — Bredsgården 1, 5003 Bergen
[^riksantikvaren-innspill-stiftelsen-bryggen-2026]: Høringsuttalelse fra Stiftelsen Bryggen om formål, interesseområde og buffersone (27.01.2026) — Riksantikvaren
[^stiftelsen-bryggen-brannvern]: Brannvern — Stiftelsen Bryggen
[^bergen-havn-sprinkler-bryggen-2026]: Bergen Havn bidrar til tryggere verdensarv på Bryggen — Bergen Havn
[^unesco-decision-43com-8b47]: Decision 43 COM 8B.47 (Bryggen, Norway) — UNESCO World Heritage Centre
[^bergen-kommune-buffersone-organisering]: Organisering og framdrift for buffersonearbeidet — Bergen kommune
[^ngu-granada-energibronn-bergen-sentrum]: NGU GRANADA OGC API - Features — Energibrønner i Bergen sentrum / Vågen-området
[^byggogbevar-bellegarden-bryggen]: Bellegården på Bryggen i Bergen — Bygg og Bevar
[^ngu-granada-sonderboring-bryggen]: NGU GRANADA OGC API - Features — Sonderboringer ved Bryggen i Bergen
[^ngu-rapport-2008-069]: NGU-rapport 2008.069: Statusrapport grunnvannsovervåking og hydrogeologisk modellering ved Bryggen i Bergen — NGU
[^ngu-granada-faktaark-52864]: NGU GRANADA Faktaark JSON — Borehull nr. 52864 (MB 1 ved Bryggen, Bergen)
[^niku-grunnvannsprosjektet-bryggen]: Grunnvannsprosjektet på Bryggen — Norsk institutt for kulturminneforskning (NIKU)
[^riksantikvaren-kulturlag-middelalderbyene]: Kulturlag i de fire store middelalderbyene — Riksantikvaren
[^stiftelsen-bryggen-prosessuell-restaurering]: Prosessuell restaurering — Stiftelsen Bryggen
[^standard-norge-nsen-17121]: NS-EN 17121:2019 Bevaring av kulturminner – Historiske trekonstruksjoner
[^stiftelsen-bryggen-oppsluttende-verdier-2026]: Oppsluttende verdier for Bryggen (27.11.2026) — Stiftelsen Bryggen
[^stiftelsen-bryggen-funksjonsanalyse-2026]: Funksjonsanalyse Bryggen (09.12.2026) — Stiftelsen Bryggen
[^ngu-bgs-3d-modelling-bryggen]: 3D modelling of geological and anthropogenic deposits at the World Heritage Site of Bryggen in Bergen, Norway — NGU / British Geological Survey (NORA)
[^bergen-kommune-innsyn-kpa2027]: Plan-ID 71740000 Kommuneplanens arealdel KPA 2027 — Bergen kommune Innsyn plan og byggesak
[^bergen-kommune-merknadsskjema-kpa2027]: Merknadsskjema PLAN-2024/17461 Kommuneplanens arealdel KPA 2027 (fremdrift buffersone UNESCO) — Bergen kommune
[^vestland-fylke-verdsarv]: Verdsarv i Vestland (Forvaltningsplan for verdsarvstaden Bryggen 2021–2025) — Vestland fylkeskommune
[^riksantikvaren-bevaringsprogrammene]: Bevaringsprogrammene (brannsikring av tette trehusmiljø og Bryggen 1964–65) — Riksantikvaren
[^doffin-database-for-offentlige]: Doffin, database for offentlige innkjøp
