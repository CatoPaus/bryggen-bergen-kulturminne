---
type: Research Concept
title: "Bryggen i Bergen: UNESCO verdensarv, kulturlag, lovvern, forvaltning, brannsikring og klimarisiko"
description: Helhetlig kunnskapsgrunnlag om verdensarvstedet Bryggen i Bergen, med analyse av bygningshistorie, arkeologiske kulturlag, dobbelt fredningsregime etter kulturminneloven, flernivåforvaltning, brannsikring og klimatilpasning.
tags: [bryggen-i-bergen, unesco-verdensarv, kulturminneloven, kulturlag, brannsikring, klimarisiko]
status: stable
generated: { by: icm-stage1/gemini-4-carbon, at: 2026-12-15T15:58:02Z }
verified:
  - { by: human:Cato-Paus-Skrede, at: 2026-12-15T16:02:33Z }
stale_after: 2027-06-15T15:46:04Z
sources:
  - id: lovdata-kulturminneloven
    resource: https://api.lovdata.no/v1/publicData/get/gjeldende-lover.tar.bz2#nl/nl-19780609-050.xml
    title: Lov om kulturminner [kulturminneloven] (Lovdata Åpne Data)
    mime_type: application/xml
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2026-12-15T15:46:04Z
  - id: brreg-stiftelsen-bryggen
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/971481803
    title: "Enhetsregisteret: Stiftelsen Bryggen (org.nr. 971481803)"
    mime_type: application/json
    retrieved_at: 2026-12-15T15:58:02Z
  - id: brreg-bryggens-museum
    resource: https://data.brreg.no/enhetsregisteret/api/enheter/958945574
    title: "Enhetsregisteret: Stiftelsen Bryggens Museum (org.nr. 958945574)"
    mime_type: application/json
    retrieved_at: 2026-12-15T15:58:02Z
  - id: kartverket-adresse-bryggen
    resource: https://ws.geonorge.no/adresser/v1/sok?sok=Bryggen%203&kommunenummer=4601&treffPerSide=1
    title: "Kartverket Vegadresse API: Bryggen 3, Bergen (gnr 167 / bnr 1595)"
    mime_type: application/json
    retrieved_at: 2026-12-15T15:58:02Z
  - id: kartverket-wfs-bygningspunkt
    resource: https://wfs.geonorge.no/skwms1/wfs.matrikkelen-bygningspunkt?service=WFS&version=2.0.0&request=GetFeature&typenames=app:Bygning&bbox=5.3230,60.3970,5.3256,60.3980,CRS:84&count=25
    title: "Kartverket Matrikkelen Bygningspunkt WFS: Bryggen utsnitt"
    mime_type: application/xml
    retrieved_at: 2026-12-15T15:58:02Z
  - id: kartverket-hoydedata-dtm1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dtm1/punkt?nord=60.397408&ost=5.323046&koordsys=4258
    title: Kartverket Høydedata (DTM1 terrengmodell) ved Bryggen
    mime_type: application/json
    retrieved_at: 2026-12-15T15:58:02Z
  - id: kartverket-hoydedata-dom1
    resource: https://ws.geonorge.no/hoydedata/v1/datakilder/dom1/punkt?nord=60.397408&ost=5.323046&koordsys=4258
    title: Kartverket Høydedata (DOM1 overflatemodell) ved Bryggen
    mime_type: application/json
    retrieved_at: 2026-12-15T15:58:02Z
  - id: unesco-whc-bryggen
    resource: https://whc.unesco.org/en/list/59/
    title: "UNESCO World Heritage Centre: Bryggen (Property No. 59)"
    retrieved_at: 2026-12-15T15:58:02Z
  - id: unesco-whc-bryggen-documents
    resource: https://whc.unesco.org/en/list/59/documents/
    title: "UNESCO World Heritage Centre: Bryggen — Statutory Documents and Decisions"
    retrieved_at: 2026-12-15T15:58:02Z
  - id: unesco-periodic-report-2006
    resource: https://whc.unesco.org/document/163103
    title: "UNESCO World Heritage Centre: Periodic Report on the State of Conservation of Bryggen (Cycle 1 Summary, 2006)"
    retrieved_at: 2026-12-15T15:58:02Z
  - id: unesco-periodic-report-2024
    resource: https://whc.unesco.org/document/216022
    title: "UNESCO World Heritage Centre: Periodic Reporting Cycle 3, Section II — Bryggen (2024)"
    retrieved_at: 2026-12-15T15:58:02Z
  - id: riksantikvaren-bryggen-no
    resource: https://riksantikvaren.no/arbeidsomrader/verdensarv/bryggen-i-bergen/
    title: "Riksantikvaren: Bryggen i Bergen"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2025-03-25T08:20:55Z
  - id: riksantikvaren-bryggen-en
    resource: https://riksantikvaren.no/en/world-heritage/bryggen-in-bergen/
    title: "Riksantikvaren: Bryggen in Bergen (World Heritage)"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2025-03-28T14:27:16Z
  - id: riksantikvaren-klimatilpassing-bryggen
    resource: https://riksantikvaren.no/eksempelsamling/klimatilpassingstiltak-og-miljoovervaking-pa-bryggen-i-bergen/
    title: "Riksantikvaren: Klimatilpassingstiltak og miljøovervaking på Bryggen i Bergen"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2025-11-28T13:42:14Z
  - id: riksantikvaren-kulturlag-middelalderbyene
    resource: https://riksantikvaren.no/statistikk/miljoovervakning/kulturlag-i-de-fire-store-middelalderbyene/
    title: "Riksantikvaren: Kulturlag i de fire store middelalderbyene (2018–2030)"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2026-10-11T16:06:08Z
  - id: riksantikvaren-insitu-standard
    resource: https://riksantikvaren.no/veileder/undersokelse-og-overvaking-av-kulturlag-for-in-situ-bevaring/
    title: "Riksantikvaren: Undersøkelse og overvåking av kulturlag for in situ-bevaring"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2026-09-15T15:47:01Z
  - id: riksantikvaren-klimaendringer-kulturmiljo
    resource: https://riksantikvaren.no/klima-og-kulturminner/klimaendringenes-konsekvenser-for-kulturmiljo/
    title: "Riksantikvaren: Klimaendringenes konsekvenser for kulturmiljø"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2026-11-02T15:34:28Z
  - id: riksantikvaren-fredningsstatus
    resource: https://riksantikvaren.no/fredning/fredningsstatus/
    title: "Riksantikvaren: Fredningsstatus — automatisk fredet og vedtaksfredet"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2026-11-03T14:57:03Z
  - id: riksantikvaren-brann-trehusmiljo
    resource: https://riksantikvaren.no/aktuelt/nyheter/brannen-i-bergen/
    title: "Riksantikvaren: Brannen i Bergen — brannsikring av tette trehusmiljøer"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2024-01-29T08:42:08Z
  - id: niku-grunnvannsprosjektet-bryggen
    resource: https://www.niku.no/prosjekter/grunnvannsprosjektet-pa-bryggen/
    title: "Norsk institutt for kulturminneforskning (NIKU): Grunnvannsprosjektet på Bryggen"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2023-02-17T14:11:14Z
  - id: niku-middelalderbyene
    resource: https://www.niku.no/tjenester/arkeologi/arkeologiske-undersokelser-i-middelalderbyene/
    title: "Norsk institutt for kulturminneforskning (NIKU): Arkeologiske undersøkelser i middelalderbyene"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2023-06-13T08:59:19Z
  - id: ngu-rapport-2008-069
    resource: https://www.ngu.no/publikasjon/statusrapport-grunnvannsovervaking-og-hydrogeologisk-modellering-ved-bryggen-i-bergen
    title: "Norges geologiske undersøkelse (NGU): Statusrapport grunnvannsovervåking og hydrogeologisk modellering ved Bryggen i Bergen (NGU-rapport 2008.069)"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2026-12-15T13:05:37Z
  - id: climate-adapt-bryggen-2025
    resource: https://mission-adaptation-portal.ec.europa.eu/about/eu-mission-adaptation-climate-change_en
    title: "Climate-ADAPT: Handtering av overflate- og grunnvatn i eit klima i endring (Bryggen, Bergen)"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2026-11-09T11:34:21Z
  - id: bergen-kommune-verdensarven-bryggen
    resource: https://www.bergen.kommune.no/hvaskjer/tema/bryggenverdensarv-i-bergen/verdensarvstedet-bryggen/verdensarven-bryggen
    title: "Bergen kommune (Byantikvaren): Verdensarven Bryggen"
    retrieved_at: 2026-12-15T15:58:02Z
  - id: bergen-kommune-forvaltning-verdensarv
    resource: https://www.bergen.kommune.no/hvaskjer/tema/bryggenverdensarv-i-bergen/verdensarvstedet-bryggen/forvaltning-av-verdensarv
    title: "Bergen kommune (Byantikvaren): Forvaltning av verdensarv"
    retrieved_at: 2026-12-15T15:58:02Z
  - id: bergen-kommune-verdensarvradet
    resource: https://www.bergen.kommune.no/hvaskjer/tema/bryggenverdensarv-i-bergen/verdensarvstedet-bryggen/verdensarvradet
    title: "Bergen kommune (Byantikvaren): Verdensarvrådet"
    retrieved_at: 2026-12-15T15:58:02Z
  - id: bergen-kommune-buffersone-framdrift
    resource: https://www.bergen.kommune.no/hvaskjer/tema/bryggenverdensarv-i-bergen/buffersone/organisering-og-framdrift
    title: "Bergen kommune (Byantikvaren): Organisering og framdrift — Buffersone Bryggen"
    retrieved_at: 2026-12-15T15:58:02Z
  - id: bergen-kommune-buffersone-krav
    resource: https://www.bergen.kommune.no/hvaskjer/tema/bryggenverdensarv-i-bergen/buffersone/unescos-krav-til-buffersone
    title: "Bergen kommune (Byantikvaren): UNESCOs krav til buffersone"
    retrieved_at: 2026-12-15T15:58:02Z
  - id: bergen-kommune-brannsikringsplan
    resource: https://www.bergen.kommune.no/hvaskjer/tema/tett-trehusbebyggelse/brannsikringsplan-for-de-tette-trehusomradene-i-bergen
    title: "Bergen kommune: Brannsikringsplan for de tette trehusområdene i Bergen"
    retrieved_at: 2026-12-15T15:58:02Z
  - id: vestland-fylkeskommune-verdsarv
    resource: https://www.vestlandfylke.no/kultur/kulturarv/verdsarv-i-vestland/
    title: "Vestland fylkeskommune: Verdsarv i Vestland"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
  - id: vestland-tilskot-brannsikring-2024
    resource: https://www.vestlandfylke.no/globalassets/kultur/kulturarv/tidlegare-tildelte-tilskot/fordeling-av-tilskot-til-brannsikring-av-tette-trehusmiljo-2024.pdf
    title: "Vestland fylkeskommune: Fordeling av tilskot til brannsikring av tette trehusmiljø 2024"
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2024-11-05T08:08:25Z
  - id: doffin-branndeteksjon-bryggen-2026
    resource: https://doffin.no/notices/2026-118865
    title: "Doffin (Database for offentlige anskaffelser): Branndeteksjonsanlegg Bryggen — Bergen kommune (desember 2026)"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2026-12-03T12:40:50Z
  - id: stiftelsen-bryggen-historie
    resource: https://stiftelsenbryggen.no/verdensarven-bryggen/bryggenshistorie/
    title: "Stiftelsen Bryggen: Bryggens Historie"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
  - id: stiftelsen-bryggen-grunnforhold
    resource: https://stiftelsenbryggen.no/yggen/grunnforhold/
    title: "Stiftelsen Bryggen: Grunnforhold"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
  - id: stiftelsen-bryggen-prosjekt-bryggen
    resource: https://stiftelsenbryggen.no/verdensarven-bryggen/prosjekt-bryggen/
    title: "Stiftelsen Bryggen: Prosjekt Bryggen"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
  - id: stiftelsen-bryggen-prosessuell-restaurering
    resource: https://stiftelsenbryggen.no/yggen/prosessuell-restaurering/
    title: "Stiftelsen Bryggen: Prosessuell restaurering"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
  - id: stiftelsen-bryggen-brannvern
    resource: https://stiftelsenbryggen.no/rest/brannvern/
    title: "Stiftelsen Bryggen: Brannvern"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
  - id: stiftelsen-bryggen-fakta-2021
    resource: https://stiftelsenbryggen.no/pressemelding-fra-stiftelsen-bryggen/
    title: "Stiftelsen Bryggen: Fakta om Bryggen, kulturlag og bygningsmasse (desember 2021)"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
  - id: bergen-havn-brannsikring-bryggen-2026
    resource: https://www.bergenhavn.no/nyheter/bergen-havn-bidrar-til-tryggere-verdensarv-pa-bryggen
    title: "Bergen Havn: Bergen Havn bidrar til tryggere verdensarv på Bryggen (juni 2026)"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
  - id: museum-vest-historisk-brannvern
    resource: https://hanseatiskemuseum.museumvest.no/brannvern-pa-bryggen-i-bergen
    title: "Det Hanseatiske Museum og Schøtstuene: Brannvern på Bryggen i Bergen"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2022-04-04T07:36:17Z
  - id: riksantikvaren-horing-bergenhus-2026
    resource: https://riksantikvaren.no/content/uploads/2026/02/Stiftelsen-Bryggen.pdf
    title: "Riksantikvaren: Høringsinnspill fra Stiftelsen Bryggen om områdefredning ved Bergenhus festning (§ 19, januar 2026)"
    mime_type: application/pdf
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2026-02-27T14:12:18Z
  - id: riksantikvaren-bybanen-bryggen-2026
    resource: https://riksantikvaren.no/aktuelt/nyheter/dypdykk-i-vare-arkeologiske-kulturminner/
    title: "Riksantikvaren: Dypdykk i våre arkeologiske kulturminner (februar 2026)"
    mime_type: text/html
    retrieved_at: 2026-12-15T15:58:02Z
    last_modified: 2026-06-25T11:16:37Z
  - id: bergen-kommune-buffersone-kort-2026
    resource: https://www.bergen.kommune.no/hvaskjer/tema/bryggenverdensarv-i-bergen/buffersone/buffersone-kort-fortalt
    title: "Bergen kommune (Byantikvaren): Buffersone – kort fortalt (august 2026)"
    mime_type: text/html
    retrieved_at: 2026-12-15T16:01:28Z
  - id: bergen-byarkiv-handel-bryggen
    resource: https://www.bergen.kommune.no/api/rest/filer/V79861
    title: "Bergen kommune (Bergen Byarkiv): Handel og vandel på Bryggen sett gjennom bergenske arkivdokumenter"
    mime_type: application/pdf
    retrieved_at: 2026-12-15T16:01:28Z
    last_modified: 2014-02-13T13:17:39Z
  - id: arkivportalen-det-norske-kontor
    resource: https://arkivportalen.no/contributor/no-BBA_arkiv000000467948
    title: "Arkivportalen (Bergen Byarkiv): A-0585 – Det Norske Kontor, nordlandshandel"
    mime_type: text/html
    retrieved_at: 2026-12-15T16:01:28Z
    last_modified: 1970-01-01T00:00:01Z
  - id: stiftelsen-bryggen-oppsluttende-2026
    resource: https://stiftelsenbryggen.no/sb/wp-content/uploads/Oppsluttende-verdier-for-Bryggen-oyb-versjon10-2026-11-27-.pdf
    title: "Stiftelsen Bryggen: Oppsluttende verdier for Bryggen (november 2026)"
    mime_type: application/pdf
    retrieved_at: 2026-12-15T16:01:28Z
    last_modified: 2026-11-27T11:53:58Z
  - id: miljoloftet-planbeskrivelse-2026
    resource: https://miljoloftet.no/globalassets/bybanen/bybanen-til-asane/dokumenter-planforslag-kaigaten-sandviken-2026/til-horing-hovedsykkelrute-torget-skuteviken/c.-planbeskrivelse.-planid-71730000.-datert-01.10.2026.pdf
    title: "Miljøløftet / Bergen kommune: Planbeskrivelse Hovedsykkelrute Torget – Skuteviken (oktober 2026)"
    mime_type: application/pdf
    retrieved_at: 2026-12-15T16:01:28Z
    last_modified: 2026-10-28T12:28:09Z
  - id: bergen-kommune-ku-kulturminner
    resource: https://miljoloftet.no/globalassets/prosjektsider/bybanen-til-asane/konsekvensutredning---vedleggsnotater/konsekvensutredning-kulturminner-og-kulturmiljo-bybanen-bergen-sentrum---asane-2013.pdf
    title: "Bergen kommune: Konsekvensutredning kulturminner og kulturmiljø – Fagrapport Bybanen Bergen sentrum (via miljoloftet.no)"
    mime_type: application/pdf
    retrieved_at: 2026-12-15T16:01:28Z
    last_modified: 2019-09-12T12:21:56Z
  - id: bergen-kommune-plakett-2026
    resource: https://www.bergen.kommune.no/hvaskjer/bymiljo/avduket-ny-verdensarvplakett-pa-bryggen
    title: "Bergen kommune: Avduket ny verdensarvplakett på Bryggen (september 2026)"
    retrieved_at: 2026-12-15T16:01:28Z
  - id: bergen-kommune-kpa2027-fagnotat
    resource: https://www.bergen.kommune.no/api/rest/filer/V70752880
    title: "Bergen kommune: Fagnotat til offentlig ettersyn – Kommuneplanens arealdel KPA 2027"
    mime_type: application/pdf
    retrieved_at: 2026-12-15T16:01:28Z
  - id: bergen-kommune-kpa2027-innsyn
    resource: https://www.bergen.kommune.no/omkommunen/offentlig-innsyn/innsynplanogbyggesak/saksinnsyn/sak/202417461
    title: "Bergen kommune (Innsyn plan og byggesak): PlanID 71740000 – Kommuneplanens arealdel KPA 2027"
    mime_type: text/html
    retrieved_at: 2026-12-15T16:01:28Z
  - id: riksantikvaren-nytt-forslag-bergenhus-2026
    resource: https://riksantikvaren.no/aktuelt/nyheter/skal-lage-nytt-forslag-til-omradefredning/
    title: "Riksantikvaren: Skal lage nytt forslag til områdefredning ved Bergenhus festning (april/juni 2026)"
    mime_type: text/html
    retrieved_at: 2026-12-15T16:01:28Z
    last_modified: 2026-06-25T10:52:08Z
  - id: bergen-kommune-bystyresak-bergenhus-2026
    resource: https://www.bergen.kommune.no/politikk/politiskeutvalg/571424/mote/9064062/sak/265770
    title: "Bergen kommune (Politisk saksarkiv): Høringsuttalelse til fredning på og rundt Bergenhus festning, Sverresborg og Skuteviken (februar 2026)"
    mime_type: text/html
    retrieved_at: 2026-12-15T16:01:28Z
  - id: bergen-kommune-bybanen-anbefaling-2026
    resource: https://www.bergen.kommune.no/hvaskjer/bymiljo/bybanen-til-asane-planog-bygningsetaten-har-levert-sin-anbefaling-for-kaigaten-sandviken
    title: "Bergen kommune: Bybanen til Åsane – Plan- og bygningsetaten har levert sin anbefaling for Kaigaten–Sandviken (oktober 2026)"
    mime_type: text/html
    retrieved_at: 2026-12-15T16:01:28Z
  - id: bergen-kommune-bybanen-ros-2026
    resource: https://miljoloftet.no/globalassets/bybanen/bybanen-til-asane/dokumenter-planforslag-kaigaten-sandviken-2026/hovedsykkelrute-torget-skuteviken/c1.-risiko--og-sarbarhetsanalyse.-datert-25.09.2026.pdf
    title: "Bergen kommune: Reguleringsplaner og teknisk forprosjekt – Bybanen Kaigaten–Sandviken (PlanID 71720000) og Hovedsykkelrute Torget–Skuteviken (PlanID 71730000)"
    mime_type: application/pdf
    retrieved_at: 2026-12-15T16:01:28Z
    last_modified: 2026-10-01T10:11:30Z
  - id: bergen-kommune-bybanen-horing-2026
    resource: https://www.bergen.kommune.no/politikk/byradet/behandlede-saker/bymiljo/bybanen-til-asane-byradet-sender-planforslaget-pa-horing/
    title: "Bergen kommune: Bybanen til Åsane – Byrådet sender planforslaget på høring (oktober 2026)"
    mime_type: text/html
    retrieved_at: 2026-12-15T16:01:28Z
x-okstudio-adjudications:
  - id: item-1-antall-bevarte-fredede-bygninger
    number: 1
    kind: open-gap
    title: Antall bevarte / fredede bygninger på Bryggen
    summary: 58 bygninger oppgitt i UNESCOs periodiske rapport fra 2006[^unesco-periodic-report-2006]. 62 bygninger oppgitt på Riksantikvarens engelske verdensarvside (2025)[^riksantikvaren-bryggen-en] og av Stiftelsen Bryggen i desember 2021 (hvorav stiftelsen oppgir å eie 40)[^stiftelsen-bryggen-fakta-2021]; 65 fredede bygninger oppgitt på Riksantikvarens norske hovedside (2025)[^riksantikvaren-bryggen-no] og Stiftelsen Bryggens historieside[^stiftelsen-bryggen-historie]; 66 historiske bygninger oppgitt av Bergen Havn (juni 2026)[^bergen-havn-brannsikring-bryggen-2026]. Avviket skyldes trolig ulik avgrensning mellom opprinnelig innskriving i 1979, senere innlemmelse av del av Finnegården / Det Hanseatiske Museum[^bergen-kommune-verdensarven-bryggen], samt hvorvidt bakre murbygg/schøtstuer/enkeltmatrikkelenheter telles separat. I Stage 2 bør spennet (62–65 fredede bygninger, avhengig av avgrensning) oppgis eksplisitt fremfor å velge ett tall i stillhet.
    options: []
    status: resolved
    selected: Bergen kommune v/ Byantikvaren spesifiserer i sin oppdaterte områdegjennomgang (august 2026) at det innskrevne verdensarvområdet (bryggegårdene, kålhagene mot Øvregaten og Finnegården / Det Hanseatiske Museum) består av rester av 12 gårder — fordelt på 5 dobbeltgårder og 2 enkeltgårder — med til sammen 62 hus. Riksantikvarens norske hovedside oppgir 65 fredede bygninger når tilgrensende enkeltfredede bygninger i kulturmiljøet medregnes, mens tallet 58 fra 2006 reflekterer avgrensningen før Finnegården ble innlemmet.
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-15T16:01:31Z
  - id: item-2-tidfesting-av-det-tyske-kontor
    number: 2
    kind: open-gap
    title: Tidfesting av Det tyske kontor (etablering og avvikling)
    summary: 1350 til 1760-tallet oppgitt av Bergen kommune v/ Byantikvaren[^bergen-kommune-verdensarven-bryggen] (1350 også oppgitt av Riksantikvaren EN[^riksantikvaren-bryggen-en]). Omkring 1360 til 1754 oppgitt av Stiftelsen Bryggen[^stiftelsen-bryggen-historie], mens Riksantikvaren NO fremhever privilegiene fra 1278 og Hansaforbundets dannelse i 1367[^riksantikvaren-bryggen-no]. Knyttet til gradvis institusjonalisering på midten av 1300-tallet og en glidende overgang der Det norske kontor ble opprettet i 1754 mens de siste tyske stuene ble avviklet utover 1760-tallet.
    options: []
    status: resolved
    selected: Arkivportalen (`A-0585`) og Bergen Byarkiv dokumenterer at Det tyske Kontor oppstod på 1350-tallet og ble formelt nedlagt i 1754, da Kongen 7. oktober 1754 approberte artiklene for Det norske Kontor (forberedt fra 1739, som overtok Kjøpmannsstuen og bestod til 1899) . Angivelsen «1760-tallet» i enkelte oversikter forklares av at noen tyske kjøpmenn ble værende etter 1754 og at den siste tyske sekretæren først i 1761 sendte kontorets gamle arkiver til Lübeck.
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-15T16:01:31Z
  - id: item-3-sluttar-for-grunnvannsprosjektet
    number: 3
    kind: open-gap
    title: Sluttår for Grunnvannsprosjektet
    summary: 2011–2016 oppgitt på NIKUs prosjektside[^niku-grunnvannsprosjektet-bryggen]. 2011–2017 oppgitt på Riksantikvarens prosjektside for klimatilpasningstiltak[^riksantikvaren-klimatilpassing-bryggen]. NIKUs arkeologiske oppfølgingsoppdrag ble ferdigstilt i 2016[^niku-grunnvannsprosjektet-bryggen], mens Riksantikvarens samlede tekniske avbøtende anleggstiltak ble sluttført i 2017[^riksantikvaren-klimatilpassing-bryggen].
    options: []
    status: resolved
    selected: Offisielle plandokumenter og veiledere fra Riksantikvaren og Miljøløftet bekrefter at det ekstraordinært finansierte Grunnvannsprosjektet startet i 2011 og ble sluttført som teknisk anleggsprosjekt i 2017 (etter at NIKUs arkeologiske deloppdrag ble avsluttet i 2016), før arbeidet gikk over i det løpende miljøovervåkingsprogrammet som viderefører måleseriene, og grunnvannssituasjonen på Bryggen vurderes per oktober 2026 som god .
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-15T16:01:31Z
  - id: item-4-planperiode-for-gjeldende
    number: 4
    kind: select-value
    title: Planperiode for gjeldende Forvaltningsplan
    summary: 2021–2025 oppgitt på Bergen kommunes og Vestland fylkeskommunes nettsider[^bergen-kommune-verdensarven-bryggen] [^vestland-fylkeskommune-verdsarv]. 2021–2026 sitert i Stiftelsen Bryggens offisielle høringsuttalelse til Riksantikvaren i januar 2026[^riksantikvaren-horing-bergenhus-2026]. Kan reflektere teknisk forlengelse av planperioden i påvente av rullering; bør sjekkes av fagansvarlig ved Intermission.
    options:
      - label: 2021–2025 oppgitt på
        value: 2021–2025 oppgitt på
        sourceIds: [bergen-kommune-verdensarven-bryggen, vestland-fylkeskommune-verdsarv]
      - label: 2021–2026 sitert i
        value: 2021–2026 sitert i
        sourceIds: [riksantikvaren-horing-bergenhus-2026]
    status: resolved
    selected: 2021–2025 oppgitt på
    note: Bergen kommune v/ Byantikvaren bekrefter at vedtatt offisiell tittel og ordinær planperiode er *Forvaltningsplan for Verdensarvstedet Bryggen, 2021-2025*, mens Stiftelsen Bryggens fotnotehenvisning til «2021–2026» i januar 2026 viser til det samme 156-siders dokumentet fra Verdensarvrådet som fortsatt fungerer som gjeldende forvaltningsplan inntil ny rullert plan vedtas.
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-15T16:01:31Z
  - id: item-5-formelt-standardnummer-og
    number: 5
    kind: open-gap
    title: Formelt standardnummer og enkeltvedtaks-ID-er
    summary: Riksantikvarens fagartikkel fra september 2026 omtaler den nasjonale standarden for *Undersøkelse og overvåking av kulturlag for in situ-bevaring* uten at den formelle alfanumeriske Norsk Standard-betegnelsen fremgår av kildeteksten[^riksantikvaren-insitu-standard]. Tilsvarende fremgår ikke de historiske fredningsvedtaksdatoene fra 1920-tallet eller enkelt-ID-er i Kulturminnesøk direkte av de innhentede oversiktssidene. I tråd med kildehierarkiet er ingen koder gjettet fra parametrisk minne; eksakte koder kan suppleres fra Kulturminnesøk/Standard Norge ved behov før Stage 2.
    options: []
    status: resolved
    selected: Riksantikvarens veileder (oppdatert 15. september 2026) fastslår at det formelle standardnummeret er `NS-EN 17652:2022` (*Cultural heritage – Assessment and monitoring of archaeological deposits for preservation in situ*), vedtatt av CEN i september 2022 som veiledende norsk standard med oppgaveplikt for grunnundersøkelsesdata til NADAG.
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-15T16:01:31Z
  - id: item-6-fremdrift-for-unesco-godkjent
    number: 6
    kind: open-gap
    title: Fremdrift for UNESCO-godkjent buffersone og neste forvaltningsplan (2026–2027)
    summary: UNESCOs 3. periodiske rapport (2024) påpekte finansieringsutfordringer for ferdigstillelse av revidert buffersoneforslag i 2025[^unesco-periodic-report-2024], og Bergen kommunes prosjektsider (oppdatert februar 2026) viser at tofasearbeidet fortsatt pågår[^bergen-kommune-buffersone-framdrift] [^bergen-kommune-buffersone-krav]. Endelig vedtaksstatus i Bergen bystyre / oversendelse til UNESCO per utgangen av 2026 bør bekreftes ved Intermission.
    options: []
    status: resolved
    selected: Bergen kommune bekrefter i september 2026 at den juridiske fastsettelsen av Buffersone for verdensarven Bryggen er innarbeidet som eget bestemmelsesområde (`#13` under historiske områder) i forslaget til ny Kommuneplanens arealdel (`KPA 2027`, PlanID `71740000`), som ble sendt på offentlig høring sensommeren/høsten 2026 før bystyrebehandling og påfølgende oversendelse til UNESCOs verdensarvkomité . Intern møtedato i Verdensarvrådet for neste rullering av forvaltningsplanen fremgår ikke av offentlige nettsider og gjenstår for intern verifikasjon.
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-15T16:01:31Z
  - id: item-7-sluttvedtak-for-omradefredning
    number: 7
    kind: open-gap
    title: Sluttvedtak for områdefredning ved Bergenhus (§ 19) og regulering av Bybanen/sykkelveg
    summary: Høringsfristen for Riksantikvarens forslag til områdefredning rundt Bergenhus festning, Sverresborg og Skuteviken løp ut i begynnelsen av 2026[^riksantikvaren-horing-bergenhus-2026], og Riksantikvarens beslutning om ikke å anmode om innsigelse mot revidert bybane- og sykkelvegtrasé over Bryggen falt i februar 2026[^riksantikvaren-bybanen-bryggen-2026]. Endelig vedtaksstatus per desember 2026 er et naturlig kontrollpunkt for fagredaktør før publisering.
    options: []
    status: resolved
    selected: "Ingen av de to sakene er endelig sluttvedtatt per desember 2026: (1) I § 19-områdefredningssaken rundt Bergenhus festning, Sverresborg og Skuteviken (Riksantikvarens sak `24/01059`) kunngjorde Riksantikvaren etter første høringsrunde (behandlet i Bergen bystyre 18. februar 2026) at direktoratet reviderer fredningsforslaget for en høring nummer to høsten 2026, med påfølgende avgjørende behandling i Bergen bystyre ; (2) For Bybanen og hovedsykkelrute vedtok Bergen bystyre 2. oktober 2024 (sak `334/24`) omregulering for å unngå dagløsning langs Bryggen, Plan- og bygningsetaten leverte 1. oktober 2026 nye detaljreguleringsplaner for…"
    decided_by: icm-stage1-gap-resolver/gemini-4-carbon
    decided_at: 2026-12-15T16:01:31Z
---

# Bryggen i Bergen: UNESCO verdensarv, kulturlag, lovvern, forvaltning, brannsikring og klimarisiko

**Bryggen i Bergen** langs østsiden av Vågen ble innskrevet på UNESCOs verdensarvliste i **1979** som eiendom **nr. 59** under **kriterium (iii)**, og utgjør i dag ett av Norges åtte verdensarvsteder[^unesco-periodic-report-2006] [^bergen-kommune-verdensarven-bryggen]. Kulturminnet består av en uoppløselig todelt helhet: over bakken står de karakteristiske, langstrakte tregårdene som ble gjenreist etter bybrannen i **1702** på middelaldersk eiendoms- og planstruktur[^unesco-whc-bryggen] [^riksantikvaren-bryggen-en], mens bygningsmassen hviler direkte på opptil **10 meter tykke organiske kulturlag** med bygningsrester og gjenstandsmateriale fra mer enn tusen års sammenhengende havneutbygging[^riksantikvaren-klimatilpassing-bryggen] [^stiftelsen-bryggen-grunnforhold].

Dette konseptdokumentet sammenstiller verifiserte primærdata fra åpne registre i kunnskapsbunten — [forvaltningsenheter, matrikkel og terrenghøyder](/references/bryggen-entitet-og-sted.md) samt konsolidert lovtekst for [kulturminneloven](/references/lovdata-kulturminneloven.md) — med oppdatert forvaltningspraksis fra UNESCO, Riksantikvaren, NIKU, NGU, Vestland fylkeskommune, Bergen kommune og Stiftelsen Bryggen.

---

## 1. Historisk utvikling, romlig struktur og enestående universell verdi (OUV)

### 1.1 Fra norsk middelalderhavn til hanseatisk utenrikskontor

Bergen ble grunnlagt på 1000-tallet (tradisjonelt tidfestet til ca. **1070** under kong Olav Kyrre), og det eldste økonomiske kjerneområdet lå gjennom hele middelalderen på østsiden av Vågen[^riksantikvaren-bryggen-no] [^stiftelsen-bryggen-historie]. Arkeologiske spor viser at den tidligste bebyggelsen bestod av enetasjes naustlignende **stolpehus** i parallelle rekker opp fra stranden, som rundt år 1000 lå om lag **140 meter bak dagens kaifront**[^stiftelsen-bryggen-historie]. De første hundreårene var bygningene på norske hender, og selve bygrunnen har alltid hatt norsk eierskap[^riksantikvaren-bryggen-no]. Etter hvert som behovet for kai- og lagerkapasitet vokste, ble havnebassenget trinnvis fylt ut i Vågen over flere hundre år, inntil sjøfronten nådde dagens kaifront rundt år **1500**[^riksantikvaren-bryggen-no] [^stiftelsen-bryggen-historie]. Allerede ved midten av 1200-tallet var strekningen tett utbygd med om lag **30 gårder** i lange husrekker og fungerte som et europeisk handelsknutepunkt og administrativt sentrum for kongemakt og kirke[^stiftelsen-bryggen-historie].

Tyske kjøpmenn etablerte seg på Bryggen på **1230-tallet** og oppnådde særskilte handelsprivilegier fra kronen i **1278**[^riksantikvaren-bryggen-no]. På midten av 1300-tallet etablerte Hansaforbundet et fast utenrikskontor — **Det tyske kontor** — på Bryggen[^riksantikvaren-bryggen-en] [^bergen-kommune-verdensarven-bryggen] (se avsnitt 7.1 om mindre tidfestingsavvik mellom 1350 og ca. 1360/1367 i primærkildene). Hansaforbundet opprettet totalt **fire utenrikskontorer** i Nord-Europa — i **Brügge, London, Novgorod og Bergen** — og Bryggen er det eneste av disse fire hvor den opprinnelige bystrukturen og stående bygningsmessige spor fortsatt er bevart[^riksantikvaren-bryggen-en] [^bergen-kommune-verdensarven-bryggen]. Virksomheten var basert på eksport av **tørrfisk** fra Nord-Norge og import av **korn** fra Østersjø- og Nordsjøområdet, organisert som et lukket, sølibatært mannssamfunn av tyske kjøpmenn, svenner og læregutter[^riksantikvaren-bryggen-en] [^stiftelsen-bryggen-historie]. Da Det tyske kontor ble avviklet på midten av 1700-tallet, ble handelsfellesskapet videreført gjennom **Det norske kontor**[^bergen-kommune-verdensarven-bryggen] [^stiftelsen-bryggen-historie].

### 1.2 Bybranner, 1702-gjenreisningen og arkitektonisk typologi («nordisk fondaco»)

Bryggen har brent gjentatte ganger gjennom historien; ved de arkeologiske undersøkelsene etter storbrannen **4. juli 1955** ble det avdekket brannlag etter hele **11 storbranner**[^riksantikvaren-bryggen-no]. I tillegg ble bygningsmassen påført store ødeleggelser da et ammunisjonsskip eksploderte på Vågen i **1944**, og i nyere tid rammet brann blant annet Finnegården i **1982**[^riksantikvaren-bryggen-no]. Etter hver brann ble imidlertid gårdene gjenreist nøyaktig på de middelalderske tomtegrensene med tradisjonelle lafte- og stolpeteknikker[^unesco-whc-bryggen] [^riksantikvaren-bryggen-en]. Dagens stående trehusrekker stammer i hovedsak fra gjenoppbyggingen etter den altomfattende bybrannen i **1702**, men etter sanering ved overgangen til 1900-tallet og branner på 1950-tallet står i dag rundt **én firedel** av den opprinnelige bebyggelsen igjen[^unesco-whc-bryggen] [^riksantikvaren-bryggen-no].

ICOMOS og UNESCO beskriver Bryggen som en enestående nordisk **«fondaco»** (lukket handelsgård), organisert i lange, smale enkel- eller dobbeltgårder rundt trange, trebelagte passasjer (*gårdsrom/veiter*) vinkelrett på kaifronten[^unesco-periodic-report-2006] [^unesco-whc-bryggen] [^stiftelsen-bryggen-historie]:
- **Fremre sone mot Vågen:** Kaiskur og vippebommer for lasting og lossing, samt kontorer (*stuer*) og boligrom i tømrede loft med gavlrekken vendt mot havnen[^unesco-whc-bryggen] [^stiftelsen-bryggen-historie].
- **Midtre sone:** Tømrede lagerboder i flere etasjer for tørrfisk, korn og handelsvarer[^unesco-whc-bryggen] [^stiftelsen-bryggen-historie].
- **Bakre sone mot Øvregaten:** Forsamlings- og varmestuer (**schøtstuer**), ildhus/kjøkkenfunksjoner, kålhager samt brannsikre **steinkjellere** fra 1400- og 1500-tallet til oppbevaring av særlig verdifulle varer og dokumenter[^unesco-whc-bryggen] [^bergen-kommune-verdensarven-bryggen] [^stiftelsen-bryggen-historie].

Selve det innskrevne verdensarvområdet er delt i to delområder på til sammen **12 740 kvadratmeter** (om lag 13 dekar), som omfatter bryggegårdene med kålhagene i bakkant opp mot Øvregaten samt en senere innskrevet del av **Finnegården / Det Hanseatiske Museum**[^bergen-kommune-verdensarven-bryggen] [^stiftelsen-bryggen-historie]. Matrikkel- og høydedata fra Kartverket i [stedsreferansen for Bryggen](/references/bryggen-entitet-og-sted.md) bekrefter områdets fysiske tetthet og lave kotehøyde: på eksempeladressen Bryggen 3 (gnr. `167` / bnr. `1595` i Bergen kommune, kommunenummer `4601`) og i det tilgrensende WFS-utsnittet av Matrikkelen (`5.3230–5.3256° Ø, 60.3970–60.3980° N`) er **24 av 25 registrerte bygningspunkter** merket med `harKulturminne=true`[^kartverket-adresse-bryggen] [^kartverket-wfs-bygningspunkt]. LiDAR-målinger ved koordinat `60.39741° N, 5.32305° Ø` viser et terrengnivå (`dtm1`) på kun **1,43 moh.** og en takhøyde (`dom1`) på **13,18 moh.**, tilsvarende en bygningshøyde på **ca. 11,75 meter** over bakken[^kartverket-hoydedata-dtm1] [^kartverket-hoydedata-dom1].

### 1.3 UNESCO-kriterium (iii), OUV-attributter og konserveringsfilosofi

Bryggen ble innskrevet på verdensarvlisten ved Verdensarvkomiteens 3. sesjon i 1979 (beslutning `03COM XII.46`), med retrospektiv erklæring om **enestående universell verdi (Outstanding Universal Value — OUV)** vedtatt i 2013 (`37COM 8E`) og grenseavklaringer behandlet i 2006 (`30COM 11A.2`), 2019 (`43 COM 8B.47`) og 2023 (`45COM 8D`)[^unesco-whc-bryggen-documents]. Innskrivingen under **kriterium (iii)** hviler på at Bryggen bærer et unikt vitnesbyrd om en forsvunnet kulturell og økonomisk tradisjon: det eneste bevarte oversjøiske hanseatiske kontoret og en levning av en middelaldersk nordeuropeisk trebyarkitektur som ellers er gått tapt[^unesco-periodic-report-2006] [^riksantikvaren-bryggen-en]. I forvaltningsplanen for Bryggen operationaliseres OUV-attributtene i tre hovedtemaer[^bergen-kommune-verdensarven-bryggen]:
1. **Havnekvarter og tidlig handelssete**
2. **Hanseatisk vitnesbyrd**
3. **Bygningstradisjon**

Restaureringsarbeidet gjennomføres i rammen av **Prosjekt Bryggen**, som ble initiert av Stiftelsen Bryggen i **1998** og overtatt av **Riksantikvaren** som et langsiktig statlig opprustningsprogram i **2000**[^stiftelsen-bryggen-prosjekt-bryggen] [^stiftelsen-bryggen-prosessuell-restaurering]. Målet er å sette bygningsmassen i stand til et nivå som samsvarer med verdensarvstatusen, slik at videre forvaltning kan utføres gjennom ordinært løpende vedlikehold[^stiftelsen-bryggen-prosjekt-bryggen] [^stiftelsen-bryggen-prosessuell-restaurering]. Metodisk skiller Riksantikvaren og Stiftelsen Bryggen mellom to komplementære autentisitetsbegreper[^unesco-whc-bryggen] [^stiftelsen-bryggen-prosessuell-restaurering]:
- **Materiell autentisitet:** Bevaring av mest mulig originalt bygningsmateriale og begrensning av utskiftninger[^unesco-whc-bryggen] [^stiftelsen-bryggen-prosessuell-restaurering].
- **Prosessuell autentisitet:** Der forfalt trevirke må skiftes ut (blant annet som følge av råte og tidligere setningsskader), benyttes nye materialer med dokumentert original kvalitet — inkludert skogsutvelgelse av tømmer, kontroll av saltprosent, analyse av historiske verktøyspor, spesialsmidde spiker og beslag, munnblåst glass og håndlagde høvler — utført med tradisjonelle håndverksteknikker og støttet av internasjonale utdanningsprogrammer[^stiftelsen-bryggen-prosessuell-restaurering].

---

## 2. Arkeologiske kulturlag («det underjordiske arkivet») og in situ-bevaring

### 2.1 Kulturlagenes oppbygning, mektighet og vitenskapelige verdi

Bergen er én av Norges åtte definerte **middelalderbyer** (sammen med Oslo, Trondheim, Tønsberg, Stavanger, Skien, Sarpsborg og Hamar), der dagens bybebyggelse hviler direkte på levninger av middelaldersk bystruktur[^niku-middelalderbyene]. Under de stående tregårdene på Bryggen ligger sammenhengende **arkeologiske kulturlag som er opptil 10 meter tykke**[^riksantikvaren-klimatilpassing-bryggen]. Lagene er bygget opp gjennom mer enn 1 000 år med utfylling i Vågen ved bruk av laftede tømmerkister (bolverk), kisteveiter, høymiddelalderske murkonstruksjoner, brannlag, bygningsrester og organisk husholdnings- og handelsavfall[^riksantikvaren-klimatilpassing-bryggen] [^niku-grunnvannsprosjektet-bryggen] [^stiftelsen-bryggen-grunnforhold].

Kulturlagenes enestående kildeverdi ble dokumentert etter storbrannen i 1955, da utgravningene av branntomten på nordre del av Bryggen ble satt i gang: arbeidet var opprinnelig planlagt å ta **syv måneder**, men varte i **13 år** på grunn av det enorme og velbevarte funnmaterialet[^stiftelsen-bryggen-fakta-2021]. Funnene la grunnlaget for opprettelsen av **Stiftelsen Bryggens Museum** den **18. mars 1968** (org.nr. `958945574`, næringskode `91.212` på Dreggsallmenningen 3)[^brreg-bryggens-museum]. Tilsvarende rike og kompakte kulturlag strekker seg ut i byrommene foran og sør for verdensarvbebyggelsen, særlig under **Sandbrogaten** og i kryssområdet **Bryggesporen–Torget–Vetrlidsallmenningen** ved Det Hanseatiske Museum[^stiftelsen-bryggen-fakta-2021].

### 2.2 Hydrogeologiske bevaringsbetingelser og miljøovervåking

Et overordnet forvaltningsprinsipp for middelalderbyene er **in situ-bevaring** — at dette «underjordiske arkivet» skal bevares urørt i grunnen fremfor å graves ut[^niku-middelalderbyene]. Fordi kulturlagene på Bryggen i stor grad består av tre, lær, tekstiler, mose og annet nedbrytbart organisk materiale, samt fungerer som direkte bærende fundament for husrekkene over, er bevaringstilstanden helt avhengig av **stabile, vannmettede og oksygenfrie (anaerobe) grunnforhold**[^riksantikvaren-klimatilpassing-bryggen] [^niku-grunnvannsprosjektet-bryggen].

Nasjonale målinger etter Riksantikvarens nyere standard for *Undersøkelse og overvåking av kulturlag for in situ-bevaring* dokumenterer klare tålegrenser i kulturlagene[^riksantikvaren-insitu-standard]:
- Kulturlag med tykkelse under **1,5 meter** har markant dårligere bevaringsforhold enn lag på **3 meter** eller mer under ellers like miljøbetingelser[^riksantikvaren-insitu-standard].
- Både øvre kulturlag og de dypeste lagene som utsettes for **varierende grunnvannstand** er svært sårbare for oksygeninntrengning og aktiv mikrobiell nedbrytning, mens vannmettede midtsoner bevares best[^riksantikvaren-insitu-standard].

For å sikre systematisk styringsdata gjennomfører **Norsk institutt for kulturminneforskning (NIKU)** på oppdrag fra Riksantikvaren programmet *Kulturlag i de fire store middelalderbyene* i perioden **2018–2030** (Oslo, Bergen inkludert Bryggen, Tønsberg og Trondheim)[^riksantikvaren-kulturlag-middelalderbyene]. På Bryggen måles kjemiske og fysiske jordparametere, grunnvannsnivå og setningsutvikling i faste overvåkingspunkter for å tidlig avdekke tålegrenser i byutviklingen og verifisere effekten av klimatilpasningstiltak[^riksantikvaren-kulturlag-middelalderbyene] [^unesco-periodic-report-2024].

---

## 3. Rettslig vern etter kulturminneloven, plan- og bygningsloven og verdensarvkonvensjonen

### 3.1 Folkerettslig verdensarvstatus vs. bindende nasjonalt lovvern

Et grunnleggende rettslig skille i norsk kulturminneforvaltning er at **innskriving på UNESCOs verdensarvliste ikke i seg selv gir direkte internrettslig fredning eller eget lovvern**[^vestland-fylkeskommune-verdsarv]. Verdensarvstatusen pålegger staten Norge en folkerettslig forpliktelse etter UNESCOs verdensarvkonvensjon og tilhørende operasjonelle retningslinjer til å beskytte, overvåke og forvalte stedets enestående universelle verdi (OUV) etter beste praksis[^riksantikvaren-klimatilpassing-bryggen] [^bergen-kommune-forvaltning-verdensarv] [^vestland-fylkeskommune-verdsarv]. Det formelle, rettslig bindende vernet mot fysiske inngrep utøves utelukkende gjennom norsk lovgivning — primært **[kulturminneloven](/references/lovdata-kulturminneloven.md)** og **plan- og bygningsloven**[^unesco-periodic-report-2006] [^bergen-kommune-forvaltning-verdensarv] [^vestland-fylkeskommune-verdsarv].

### 3.2 Dobbelt fredningsregime på Bryggen etter kulturminneloven

Som konsolidert i [Lov om kulturminner (kulturminneloven)](/references/lovdata-kulturminneloven.md) hviler lovvernet på Bryggen på et **dobbelt fredningsregime** som kombinerer automatisk aldersfredning under bakken (samt middelalderske steinkonstruksjoner) med enkeltvedtaksfredning av den etterreformatoriske trehusbebyggelsen[^lovdata-kulturminneloven] [^unesco-periodic-report-2006] [^riksantikvaren-klimatilpassing-bryggen]:

1. **Automatisk fredning av bygrunn, kulturlag og middelalderkonstruksjoner (§§ 3, 4 og 8):**
   Etter **kulturminneloven § 4** er byanlegg, stapelplasser, hus, byggverk av alle slag og rester/deler av dem fra oldtid og middelalder (**inntil år 1537**) automatisk fredet i kraft av loven uten særskilt enkeltvedtak[^lovdata-kulturminneloven] [^riksantikvaren-fredningsstatus]. På Bryggen omfatter dette hele den middelalderske bygrunnen, de opptil 10 meter tykke kulturlagene, bolverkene i Vågen og middelalderske steinkjellere/ruiner fra før 1537[^riksantikvaren-klimatilpassing-bryggen] [^riksantikvaren-brann-trehusmiljo]. Etter **§ 3** er det forbudt å sette i gang tiltak som er egnet til å skade, ødelegge, grave ut, flytte, forandre, tildekke, skjule eller utilbørlig skjemme automatisk fredet kulturminne — eller fremkalle fare for at dette kan skje (herunder drenering som senker grunnvannet i kulturlagene) — med mindre det foreligger særskilt tillatelse/dispensasjon etter **§ 8**[^lovdata-kulturminneloven] [^stiftelsen-bryggen-fakta-2021]. Tiltakshaver har dessuten lovpålagt stanse- og meldeplikt ved funn eller påvirkning[^lovdata-kulturminneloven] [^riksantikvaren-fredningsstatus].
2. **Vedtaksfredning av stående trehusbebyggelse fra etter 1702 (§§ 15, 15a, 16 og 17):**
   Fordi dagens tømrede bryggegårder ble gjenreist etter bybrannen i 1702 (og dermed er yngre enn både 1537-grensen og den administrative 1649-grensen for stående byggverk), er de fredet gjennom vedtak etter **kulturminneloven § 15** (opprinnelig fredet etter eldre bygningsfredningslovgivning og videreført under § 15)[^lovdata-kulturminneloven] [^unesco-periodic-report-2006] [^riksantikvaren-klimatilpassing-bryggen] [^riksantikvaren-fredningsstatus]. Fredningen omfatter også fast inventar som skap og ovner[^lovdata-kulturminneloven]. Etter **§ 15a** kan det kun i særlige tilfeller gis dispensasjon for tiltak som *ikke medfører vesentlige inngrep* i det fredede kulturminnet[^lovdata-kulturminneloven]. Dersom eier eller bruker utfører arbeid i strid med fredningen eller volder skade, gir **§ 16** hjemmel for pålegg om tilbakeføring til tidligere stand, mens **§ 17** gir hjemmel til å undersøke byggverk som trues av forfall og pålegge eier/bruker nødvendige vedlikeholdstiltak[^lovdata-kulturminneloven].
3. **Områdefredning og tilgrensende kulturmiljøvern (§§ 19, 20, 22 og 22 a):**
   Etter **§ 19** kan myndigheten frede et område rundt et fredet kulturminne så langt det er nødvendig for å bevare virkningen av kulturminnet i miljøet eller beskytte vitenskapelige interesser, mens Kongen etter **§ 20** kan frede hele kulturmiljøer[^lovdata-kulturminneloven]. Saksbehandlingen krever samråd med kommune og fylkeskommune, offentlig kunngjøring og varsling av grunneiere etter **§ 22**[^lovdata-kulturminneloven]. Dette virkemiddelet benyttes aktivt i Vågen-rommet: naboeiendommen **Bergenhus festning** ble forskriftsfredet i statens eie i **2006** (jf. **§ 22 a**), **Skuteviksbodene** ble fredet i 1983, og **12. november 2025** la Riksantikvaren frem forslag til områdefredning etter **§ 19** rundt Bergenhus festning, Sverresborg og deler av Skuteviken (inkludert sjøareal og begrensninger på de største cruiseskipene og supplybåtene i Vågen) nettopp for å sikre innseilingen og den historiske sammenhengen med verdensarven på Bryggen[^lovdata-kulturminneloven] [^riksantikvaren-horing-bergenhus-2026].

### 3.3 Oversikt over rettslige og strategiske styringsvirkemidler

| Virkemiddel / hjemmel | Rettslig karakter | Virkeområde for Bryggen i Bergen | Vedtaks- / håndhevingsmyndighet |
| :--- | :--- | :--- | :--- |
| **Kulturminneloven §§ 3, 4 og 8**[^lovdata-kulturminneloven] | **Bindende lovkrav** (automatisk fredning) | Middelaldersk bygrunn, opptil 10 m tykke kulturlag, bolverk og steinkjellere/murer eldre enn 1537; totalt inngreps- og skadeforbud uten tillatelse[^lovdata-kulturminneloven] [^riksantikvaren-klimatilpassing-bryggen]. | Riksantikvaren / Vestland fylkeskommune (klage til Klima- og miljødepartementet)[^lovdata-kulturminneloven] [^riksantikvaren-fredningsstatus] |
| **Kulturminneloven §§ 15, 15a, 16 og 17**[^lovdata-kulturminneloven] | **Bindende enkeltvedtak / lovkrav** (vedtaksfredning) | Stående etterreformatoriske trebygninger på Bryggen (gjenreist etter 1702) inkludert fast inventar; krav om dispensasjon ved alle endringer utover ordinært vedlikehold[^lovdata-kulturminneloven] [^unesco-periodic-report-2006] [^riksantikvaren-klimatilpassing-bryggen]. | Regional kulturminnemyndighet / Riksantikvaren / departementet[^lovdata-kulturminneloven] |
| **Kulturminneloven §§ 19, 20 og 22 a**[^lovdata-kulturminneloven] | **Bindende forskrift / vedtak** | Tilgrensende statlige festningsanlegg (Bergenhus 2006) og foreslått § 19-områdefredning i Vågen/Bergenhus/Skuteviken (høring 2025–2026)[^lovdata-kulturminneloven] [^riksantikvaren-horing-bergenhus-2026]. | Riksantikvaren / departementet / Kongen i statsråd[^lovdata-kulturminneloven] |
| **Plan- og bygningsloven (arealplaner / hensynssoner)**[^bergen-kommune-forvaltning-verdensarv] [^bergen-kommune-buffersone-framdrift] | **Bindende kommunale planvedtak** | Arealbruk, byggehøyder, siktlinjer, regulering i og rundt verdensarvområdet samt formell juridisk forankring av fremtidig buffersone[^bergen-kommune-forvaltning-verdensarv] [^bergen-kommune-buffersone-framdrift]. | Bergen bystyre (med innsigelsesrett fra Vestland fylkeskommune / Riksantikvaren)[^bergen-kommune-forvaltning-verdensarv] [^riksantikvaren-bybanen-bryggen-2026] |
| **UNESCOs verdensarvkonvensjon & operasjonelle retningslinjer (pkt. 103–104)**[^bergen-kommune-forvaltning-verdensarv] [^bergen-kommune-buffersone-krav] | **Folkerettslig statsforpliktelse** (ikke direkte internrettslig fredningshjemmel) | Krav om bevaring av OUV, integritet og autentisitet, fungerende forvaltningssystem, godkjent buffersone og konsekvensutredninger (HIA)[^unesco-whc-bryggen-documents] [^bergen-kommune-forvaltning-verdensarv] [^bergen-kommune-buffersone-krav]. | Staten Norge v/ Klima- og miljødepartementet og Riksantikvaren overfor UNESCOs verdensarvkomité[^bergen-kommune-forvaltning-verdensarv] [^bergen-kommune-buffersone-framdrift] |
| **Forvaltningsplan for Verdensarvstedet Bryggen (2021–2025/2026)**[^bergen-kommune-forvaltning-verdensarv] [^vestland-fylkeskommune-verdsarv] [^riksantikvaren-horing-bergenhus-2026] | **Strategisk og faglig styringsdokument** (politisk tilsluttet, men ikke lovhjemmel alene) | Felles målbilde, definisjon av OUV-attributter, samordning og handlingsprogram som rulleres hvert 4. år[^bergen-kommune-verdensarven-bryggen] [^bergen-kommune-forvaltning-verdensarv]. | Verdensarvrådet, Vestland fylkesting og Bergen bystyre[^bergen-kommune-forvaltning-verdensarv] [^vestland-fylkeskommune-verdsarv] |

### 3.4 Buffersonearbeid, Bybane-utredninger (HIA) og UNESCO-oppfølging

Etter UNESCOs operasjonelle retningslinjer punkt **103 og 104** skal et verdensarvsted omgis av en klart avgrenset **buffersone** med utfyllende juridiske restriksjoner som beskytter omgivelsene, viktige siktlinjer og landskapsrommet rundt eiendommen[^bergen-kommune-buffersone-krav]. I beslutning **`43 COM 8B.47`** (Baku, 2019) sendte Verdensarvkomiteen Norges forslag til ny buffersone tilbake til statsparten med to eksplisitte krav[^unesco-whc-bryggen-documents]:
1. Vurdere å utvide buffersonen mot nordøst for å hindre at byutviklingspress påvirker verdensarveiendommen direkte (eller gi en solid faglig begrunnelse dersom området utelates)[^unesco-whc-bryggen-documents].
2. Gjennomføre en formell **Heritage Impact Assessment (HIA / KUVA)** av den planlagte bybanetraséen (*Bybanen til Åsane*) gjennom buffersonen for å vurdere virkningen på Bryggens enestående universelle verdi (OUV)[^unesco-whc-bryggen-documents].

Som oppfølging gjennomførte UNESCOs verdensarvsenter og ICOMOS en felles rådgivende ekspertmisjon (**WHC/ICOMOS Advisory Mission**) til Bryggen **19.–21. september 2022**[^unesco-whc-bryggen-documents] [^unesco-periodic-report-2024]. Bergen kommune ved Byantikvaren har deretter organisert buffersonearbeidet i en **tofaseprosess**[^bergen-kommune-buffersone-framdrift]:
- **Fase 1:** Utarbeidelse av en overordnet strategiplan med kartavgrensninger og analyser som også fanger opp ikke-arealfestede påvirkningsfaktorer på OUV, slik som teknisk infrastruktur, avfallshåndtering, næringsetablering, sosiale forhold og reiselivstrykk[^bergen-kommune-buffersone-framdrift].
- **Fase 2:** Rettslig forankring av buffersonen gjennom formelle vernebestemmelser i **arealplan eller hensynssone** etter plan- og bygningsloven før endelig godkjenning i Verdensarvkomiteen[^bergen-kommune-buffersone-framdrift].

Spørsmålet om **Bybanen over Bryggen** har vært gjenstand for betydelig faglig og politisk spenning: i desember 2021 advarte Stiftelsen Bryggen sterkt mot å legge traséen over den automatisk fredede bygrunnen på grunn av risiko for kulturlag, grunnvannsbalanse og langvarige arkeologiske utgravninger[^stiftelsen-bryggen-fakta-2021], mens Riksantikvaren i **februar 2026** vurderte Bergen kommunes reviderte forslag til trasé for bybane og sykkelveg over Bryggen og konkluderte med at direktoratet ikke ville be Vestland fylkeskommune om å fremme innsigelse mot reguleringsplanen[^riksantikvaren-bybanen-bryggen-2026].

---

## 4. Forvaltningsstruktur, ansvarsdeling og eierskap

### 4.1 Flernivåstyring av verdensarvstedet Bryggen

Forvaltningen av Bryggen kjennetegnes av et sammensatt flernivåsystem der statlig suverenitetsansvar, regional og kommunal plan- og kulturminnemyndighet, tverrpolitiske samordningsorganer og privat/stiftelsesbasert eiendomsforvaltning virker sammen[^bergen-kommune-forvaltning-verdensarv] [^bergen-kommune-verdensarvradet].

```mermaid
flowchart TD
    UNESCO["UNESCOs verdensarvkomité & ICOMOS"] -->|"Konvensjonskrav, beslutninger (43 COM 8B.47) & rådgivende misjoner"| KMD["Staten Norge v/ Klima- og miljødepartementet"]
    KMD -->|"Fagdirektorat & statlig prosjekteier (Prosjekt Bryggen)"| RA["Riksantikvaren"]
    
    RA -->|"Kulturminneloven (§§ 3, 4, 8, 15, 19) & miljøovervåking"| VFK["Vestland fylkeskommune"]
    RA -->|"Faglig rådgivning & nasjonale føringer"| BK["Bergen kommune v/ Byantikvaren"]
    RA -->|"Tilskudd & statlig istandsettingsprogram"| SB["Stiftelsen Bryggen (org.nr. 971481803)"]
    RA -->|"Miljøovervåking av kulturlag (2018–2030)"| NIKU["NIKU (Norsk institutt for kulturminneforskning)"]

    VFK -->|"2 medlemmer + 2 vara"| VAR["Verdensarvrådet for Bryggen (konsensusorgan)"]
    BK -->|"2 medlemmer + 2 vara & planmyndighet (PBL)"| VAR

    FAG["Fagrådet (10 forvaltnings-, eier-, forsknings- og reiselivsaktører)"] -->|"Saksforberedelse & kunnskapsgrunnlag"| VAR
    KOORD["Verdensarvkoordinator"] <-->|"Kontaktpunkt & bindeledd"| VAR
    KOORD <-->|"Samordning"| FAG

    SB -->|"Eier størstedelen av bygningsmassen & felles sprinklerdrift"| EIERE["Fysisk skjøtsel av verdensarvområdet (12 740 m²)"]
    PGF["Bryggen Private Gårdeierforening"] -->|"Privat gårdeierskap & vedlikehold"| EIERE
    MUS["Stiftelsen Bryggens Museum & Museum Vest (Det Hanseatiske Museum)"] -->|"Forskning, samlinger & formidling"| EIERE
```

### 4.2 Sentrale organer, forvaltningsplan og eierstruktur

- **Staten, Riksantikvaren, fylkeskommunen og kommunen:** Staten Norge bærer det overordnede ansvaret overfor UNESCO, med **Riksantikvaren** som utøvende direktorat og faglig rådgiver for Klima- og miljødepartementet[^bergen-kommune-verdensarven-bryggen] [^bergen-kommune-forvaltning-verdensarv]. **Vestland fylkeskommune** ivaretar regionalt planansvar, regional kulturminneforvaltning og tilskuddsforvaltning for de tre verdensarvstedene i fylket (Bryggen, Urnes stavkirke og Vestnorsk fjordlandskap — Nærøyfjorden)[^bergen-kommune-forvaltning-verdensarv] [^vestland-fylkeskommune-verdsarv]. **Bergen kommune** er plan- og bygningsmyndighet etter plan- og bygningsloven, med fagansvaret for verdensarven lagt til **Byantikvaren** under Byrådsavdeling for byutvikling[^bergen-kommune-forvaltning-verdensarv].
- **Verdensarvrådet, Fagrådet og Verdensarvkoordinator:** Den lokale samstyringsstrukturen utgjøres av tre ledd[^bergen-kommune-forvaltning-verdensarv] [^bergen-kommune-verdensarvradet]:
  - **Verdensarvrådet** består av **fire faste medlemmer og fire varamedlemmer**, sammensatt av både posisjon og opposisjon fra Bergen bystyre og Vestland fylkesting for å fungere som et tverrpolitisk **konsensusorgan**[^bergen-kommune-verdensarvradet]. Rådet møtes minimum to ganger årlig, og lederskapet veksler mellom kommunen og fylkeskommunen i toårsintervaller[^bergen-kommune-verdensarvradet].
  - **Fagrådet** forbereder saker for Verdensarvrådet og sikrer bred faglig og brukermessig samhandling mellom **10 medlemsaktører**: Byantikvaren i Bergen, Avdeling for kultur og folkehelse i Vestland fylkeskommune, Riksantikvaren, Stiftelsen Bryggen, Bryggen Private Gårdeierforening, Bryggens Venner, Universitetet i Bergen, Bymuseet i Bergen ved Bryggens Museum, Museum Vest ved Det Hanseatiske Museum og Schøtstuene, samt Visit Bergen[^bergen-kommune-verdensarvradet].
  - **Verdensarvkoordinator** fungerer som operativt kontaktpunkt og bindeledd mellom organene[^bergen-kommune-verdensarvradet].
- **Forvaltningsplan:** Verdensarvrådet vedtok i desember 2020 gjeldende forvaltningsplan (tilsluttet av Vestland fylkesting 16. juni 2021 og Bergen kommune), som etter retningslinjene skal rulleres hvert fjerde år[^bergen-kommune-forvaltning-verdensarv] [^vestland-fylkeskommune-verdsarv].
- **Stiftelsen Bryggen og øvrige eiere:** I motsetning til statlige monumenter eies Bryggen av en kombinasjon av en kulturminnestiftelse, private gårdeiere og kommunale/museale aktører[^bergen-kommune-verdensarvradet] [^stiftelsen-bryggen-fakta-2021]. Ifølge [Enhetsregisteret](/references/bryggen-entitet-og-sted.md) ble **Stiftelsen Bryggen** (org.nr. `971481803`, næringskode `91.220` — *Drift av historiske steder og monumenter*, forretningsadresse Bredsgården) stiftet **27. november 1962** med vedtektsfestet formål å *«bevare den del av Bryggen i Bergen som har antikvarisk verdi»*[^brreg-stiftelsen-bryggen]. Stiftelsen har **19 ansatte**, er delfinansiert av Riksantikvaren og eier størstedelen av bygningsmassen (**40 bygninger** ifølge stiftelsens egen oversikt), mens de øvrige gårdene og bygningene forvaltes av private eiere organisert i **Bryggen Private Gårdeierforening** samt museumsinstitusjonene[^brreg-stiftelsen-bryggen] [^bergen-kommune-verdensarvradet] [^stiftelsen-bryggen-fakta-2021].

---

## 5. Brannsikring og beredskap i ekstremt tett trehusmiljø

### 5.1 Brannrisikoprofil, reiselivspress og historiske sikringstradisjoner

Brann er den mest akutte fysiske trusselen mot Bryggens eksistens[^unesco-whc-bryggen] [^riksantikvaren-brann-trehusmiljo]. Området utgjør ett av de **12 utpekte brannsmitteområdene** i Bergen[^riksantikvaren-brann-trehusmiljo]. Fordi bryggegårdene ble oppført lenge før moderne byggeforskrifters krav om brannskillende murvegger eller 8 meters avstand mellom bygg, skaper de smale trebelagte passasjene, åpne svalgangene og knusktørre tømmerkonstruksjonene en ekstrem risiko for rask brannspredning (skorsteinseffekt) mellom husrekkene[^riksantikvaren-brann-trehusmiljo] [^museum-vest-historisk-brannvern]. Samtidig utsettes passasjene for et sterkt voksende publikumstrykk: i **2025** ble det registrert mer enn **2,3 millioner passeringer** og rundt **1,8 millioner turister** inne i passasjene på Bryggen, med særlig markant vekst utenfor den tradisjonelle sommersesongen[^bergen-havn-brannsikring-bryggen-2026].

Historisk utviklet hanseatene strenge brannvernrutiner som direkte formet Bryggens planløsning: all bruk av åpen ild, oppvarming og matlaging var forbudt inne i handelsstuene og lagerbodene, inkludert bruk av lamper og lykter, og var strengt henvist til egne **ildhus** og **schøtstuer** i bakkant av gårdene[^unesco-whc-bryggen] [^museum-vest-historisk-brannvern]. Under takene stod fylte vanntønner klare sammen med lærbøtter, og lange **brannhaker** ble brukt til å rive ned bygningsdeler for å skape branngater ved branntilløp[^museum-vest-historisk-brannvern]. I moderne tid ble enkelte bygninger i bakre del av Bryggen flyttet i **1965** for å etablere en åpen, tverrgående **branngate** og utrykningsvei for brannvesenet[^unesco-whc-bryggen] [^stiftelsen-bryggen-historie].

### 5.2 Tekniske, organisatoriske og operative sikringstiltak (2015–2027)

Dagens brannsikring bygger på et tett samvirke mellom Stiftelsen Bryggen, private gårdeiere, Bergen kommune / Bergen brannvesen, Vestland fylkeskommune og Riksantikvaren:

- **Felles sprinkleranlegg (ca. 30 km rørnett) og systematisk utskifting:** Bryggen beskyttes av rundt **tre mil (30 kilometer) med sprinklerrør**, som driftes i fellesskap med egen **brannvernleder** hos Stiftelsen Bryggen[^stiftelsen-bryggen-brannvern] [^bergen-havn-brannsikring-bryggen-2026]. Mange av dagens sprinkleranlegg ble opprinnelig installert på **midten av 1960-tallet** og har stort fornyelsesbehov[^bergen-havn-brannsikring-bryggen-2026]. Med økonomisk støtte fra **Bergen Havn** har Stiftelsen Bryggen økt utskiftingstakten fra om lag en kvart bygning i året til **én hel bygning per år** (inkludert bakre del av Jacobsfjorden i 2025), kombinert med nye anlegg for nød- og orienteringsbelysning i passasjene[^bergen-havn-brannsikring-bryggen-2026].
- **Termisk kameraovervåking og nytt branndeteksjonsanlegg (2026–2027):** Gjennom *Helhetlig brannsikringsplan for tett trehusbebyggelse i Bergen* (vedtatt fra 2015) ble kontinuerlig utvendig **varmekameraovervåking** etablert på Bryggen som det første trehusområdet i byen[^bergen-kommune-brannsikringsplan]. Etter at de første kameraene nådde 10 års levetid og mottok fylkeskommunale tilskuddsmidler til utskifting og drift i 2024[^vestland-tilskot-brannsikring-2024], kunngjorde Bergen kommune / Bergen brannvesen i **desember 2026** en offentlig anskaffelse på Doffin (*Branndeteksjonsanlegg Bryggen*)[^doffin-branndeteksjon-bryggen-2026]. Den nye løsningen for branndeteksjon og termisk overvåking skal erstatte dagens varmekamerasystem, sende sanntidsalarmer og video direkte til **110-sentralen** for tidlig deteksjon av varmeutvikling, og settes i godkjent drift i perioden **februar–juni 2027** (senest **30. juni 2027**)[^doffin-branndeteksjon-bryggen-2026].
- **Forebyggende bruksforbud og kommunale virkemidler:** På selve Bryggen gjelder strengt forbud mot levende lys (**stearinlys**) og åpen ild[^stiftelsen-bryggen-brannvern]. I tillegg har Bergen bystyre innført **totalforbud mot fyrverkeri** i hele den tette trehusbebyggelsen, utbygging av nedgravd **bossnett** (og vurdering av låsbare, brannforede avfallsspann) for å fjerne brennbart gateavfall som hyppig påtenningskilde, etablering av brannslangeposter, samt fritak fra byggesaksgebyr og kommunale alarmabonnementsutgifter ved installering av automatiske slokke- og brannvarslingsanlegg[^bergen-kommune-brannsikringsplan].

---

## 6. Klimarisiko, grunnvannssvikt, setningsskader og klimatilpasning

### 6.1 Sammensatte klimatrusler og nedbrytningsmekanismer

Klimaendringer og lokale hydrologiske inngrep truer både den stående trearkitekturen og de bærende kulturlagene under Bryggen gjennom tre koblede skademekanismer[^unesco-whc-bryggen] [^riksantikvaren-klimatilpassing-bryggen] [^climate-adapt-bryggen-2025]:

1. **Grunnvannssenkning, aerob nedbrytning og setningsskader:** På 2000-tallet påviste Norges geologiske undersøkelse (dokumentert i bl.a. **NGU-rapport `2008.069`**) og NIKU alvorlige setninger i grunnen under Bryggen[^riksantikvaren-klimatilpassing-bryggen] [^niku-grunnvannsprosjektet-bryggen] [^ngu-rapport-2008-069]. Hovedårsaken var at grunnvann ble drenert bort fra verdensarvområdet — særlig gjennom en lekk spuntvegg rundt en utbygd nabotomt mot nord — kombinert med tette byoverflater som hindret naturlig regnvannsinfiltrasjon[^riksantikvaren-klimatilpassing-bryggen] [^niku-grunnvannsprosjektet-bryggen]. Når grunnvannsspeilet synker, trenger oksygen inn i de opptil 10 meter tykke organiske kulturlagene; forråtnelsen akselererer, lagene synker sammen, og de historiske tømmerbygningene påføres skjevheter og strukturelle **setningsskader**[^riksantikvaren-klimatilpassing-bryggen] [^niku-grunnvannsprosjektet-bryggen].
2. **Havnivåstigning, stormflo og saltvannsinntrengning:** Fordi terrengnivået på Bryggen ligger svært lavt — målt til kun **1,43 moh.** i Kartverkets LiDAR-terrengmodell (`dtm1`)[^kartverket-hoydedata-dtm1] — gjør stigende havnivå i kombinasjon med hyppigere **stormflo** og stormbølger området sterkt utsatt for oversvømmelse fra Vågen[^riksantikvaren-klimatilpassing-bryggen] [^riksantikvaren-klimaendringer-kulturmiljo] [^climate-adapt-bryggen-2025]. Inntrengning av **saltvann** i de arkeologiske kulturlagene endrer det kjemiske miljøet og øker nedbrytningshastigheten i det organiske kildematerialet[^riksantikvaren-klimatilpassing-bryggen] [^climate-adapt-bryggen-2025].
3. **Styrtregn, overvann og temperaturøkning:** Hyppigere og mer intense nedbørsepisoder på tette gategulv skaper akutt flomfare på overflaten og gir økt **nedfukting** av trekonstruksjonene med risiko for sopp- og råteskader[^riksantikvaren-klimaendringer-kulturmiljo] [^climate-adapt-bryggen-2025]. Samtidig påvirker høyere temperaturer grunnvannsbalansen og den biologiske nedbrytningsaktiviteten negativt[^climate-adapt-bryggen-2025].

### 6.2 Gjennomførte klimatilpasningstiltak og naturbasert vannforvaltning

For å stanse setningsutviklingen igangsatte og finansierte Riksantikvaren i **2011** **Grunnvannsprosjektet på Bryggen** i tverrfaglig samarbeid med blant andre NIKU, NGU, Bergen kommune og Stiftelsen Bryggen[^riksantikvaren-klimatilpassing-bryggen] [^niku-grunnvannsprosjektet-bryggen]. Tiltakene, som ble gjennomført over og under bakken i perioden **2011–2017** (med NIKUs arkeologiske delprosjekt ferdigstilt i 2016), omfattet[^riksantikvaren-klimatilpassing-bryggen] [^niku-grunnvannsprosjektet-bryggen]:

- **Underjordiske hydrauliske barrierer:** Tetting av spuntveggen mot den drenerende nabotomten i nord samt konstruksjon av en underjordisk **demning fylt med bentonittleire** (blant annet i bakre del av Bugården) for å hindre grunnvannstap fra kulturlagene[^niku-grunnvannsprosjektet-bryggen]. Alle gravearbeider ble forutgått av arkeologiske prøvehull og kjerneboringer fra NIKU for å unngå inngrep i intakte kulturlag[^niku-grunnvannsprosjektet-bryggen].
- **Bærekraftig urban overvannshåndtering (infiltrasjon):** Omlegging av tette overflater i og ved verdensarvstedet til lokale **bærekraftige urbane dreneringssystemer** — herunder gjennomtrengelige fortau, regnhager, grønne grøfter, terrengnedsenkinger i plenarealer og egne infiltrasjonsledninger[^riksantikvaren-klimatilpassing-bryggen] [^climate-adapt-bryggen-2025]. Løsningene holder tilbake overvann ved styrtregn (flomdemping) og filtrerer ferskt regnvann langsomt ned i grunnen, slik at et høyt og stabilt grunnvannsnivå opprettholdes i kulturlagene[^riksantikvaren-klimatilpassing-bryggen] [^climate-adapt-bryggen-2025].
- **Klimaresponsiv langtidsmåling:** Siden oppbyggingen av miljøovervåkingsprogrammet (2018–2030) og videreføringen av klimaresponsiv overvåking fra 2025 dokumenteres grunnvannssvingninger og setningsrater løpende, en modell som i desember 2025 ble trukket frem i EUs klimatilpasningsplattform **Climate-ADAPT** som et internasjonalt referanseeksempel med direkte overføringsverdi til andre historiske byer[^riksantikvaren-klimatilpassing-bryggen] [^riksantikvaren-kulturlag-middelalderbyene] [^climate-adapt-bryggen-2025].

---

## 7. Kildevurdering, tallavvik og åpne verifikasjonspunkter før Stage 2 (`Intermission`)

I tråd med OKF v0.3-kravene til epistemisk transparens synliggjøres her dokumenterte tall- og tidfestingsavvik mellom autoritative primærkilder, samt åpne punkter som anbefales avklart ved menneskelig kvalitetssikring (`cli:verify`) før manus- og kursproduksjon i Stage 2.

### 7.1 Dokumenterte kildeavvik mellom primærmyndigheter

| Tema | Kilde A | Kilde B / C / D | Faglig forklaring / anbefalt håndtering i Stage 2 |
| :--- | :--- | :--- | :--- |
| **Antall bevarte / fredede bygninger på Bryggen** | **58 bygninger** oppgitt i UNESCOs periodiske rapport fra 2006[^unesco-periodic-report-2006]. | **62 bygninger** oppgitt på Riksantikvarens engelske verdensarvside (2025)[^riksantikvaren-bryggen-en] og av Stiftelsen Bryggen i desember 2021 (hvorav stiftelsen oppgir å eie **40**)[^stiftelsen-bryggen-fakta-2021]; **65 fredede bygninger** oppgitt på Riksantikvarens norske hovedside (2025)[^riksantikvaren-bryggen-no] og Stiftelsen Bryggens historieside[^stiftelsen-bryggen-historie]; **66 historiske bygninger** oppgitt av Bergen Havn (juni 2026)[^bergen-havn-brannsikring-bryggen-2026]. | Avviket skyldes trolig ulik avgrensning mellom opprinnelig innskriving i 1979, senere innlemmelse av del av Finnegården / Det Hanseatiske Museum[^bergen-kommune-verdensarven-bryggen], samt hvorvidt bakre murbygg/schøtstuer/enkeltmatrikkelenheter telles separat. I Stage 2 bør spennet (**62–65 fredede bygninger**, avhengig av avgrensning) oppgis eksplisitt fremfor å velge ett tall i stillhet. |
| **Tidfesting av Det tyske kontor (etablering og avvikling)** | **1350** til **1760-tallet** oppgitt av Bergen kommune v/ Byantikvaren[^bergen-kommune-verdensarven-bryggen] (1350 også oppgitt av Riksantikvaren EN[^riksantikvaren-bryggen-en]). | **Omkring 1360** til **1754** oppgitt av Stiftelsen Bryggen[^stiftelsen-bryggen-historie], mens Riksantikvaren NO fremhever privilegiene fra 1278 og Hansaforbundets dannelse i **1367**[^riksantikvaren-bryggen-no]. | Knyttet til gradvis institusjonalisering på midten av 1300-tallet og en glidende overgang der Det norske kontor ble opprettet i 1754 mens de siste tyske stuene ble avviklet utover 1760-tallet. |
| **Sluttår for Grunnvannsprosjektet** | **2011–2016** oppgitt på NIKUs prosjektside[^niku-grunnvannsprosjektet-bryggen]. | **2011–2017** oppgitt på Riksantikvarens prosjektside for klimatilpasningstiltak[^riksantikvaren-klimatilpassing-bryggen]. | NIKUs arkeologiske oppfølgingsoppdrag ble ferdigstilt i 2016[^niku-grunnvannsprosjektet-bryggen], mens Riksantikvarens samlede tekniske avbøtende anleggstiltak ble sluttført i 2017[^riksantikvaren-klimatilpassing-bryggen]. |
| **Planperiode for gjeldende Forvaltningsplan** | **2021–2025** oppgitt på Bergen kommunes og Vestland fylkeskommunes nettsider[^bergen-kommune-verdensarven-bryggen] [^vestland-fylkeskommune-verdsarv]. | **2021–2026** sitert i Stiftelsen Bryggens offisielle høringsuttalelse til Riksantikvaren i januar 2026[^riksantikvaren-horing-bergenhus-2026]. | Kan reflektere teknisk forlengelse av planperioden i påvente av rullering; bør sjekkes av fagansvarlig ved Intermission. |

### 7.2 Åpne punkter for menneskelig verifikasjon (`cli:verify`)

1. **Formelt standardnummer og enkeltvedtaks-ID-er:** Riksantikvarens fagartikkel fra september 2026 omtaler den nasjonale standarden for *Undersøkelse og overvåking av kulturlag for in situ-bevaring* uten at den formelle alfanumeriske Norsk Standard-betegnelsen fremgår av kildeteksten[^riksantikvaren-insitu-standard]. Tilsvarende fremgår ikke de historiske fredningsvedtaksdatoene fra 1920-tallet eller enkelt-ID-er i Kulturminnesøk direkte av de innhentede oversiktssidene. I tråd med kildehierarkiet er ingen koder gjettet fra parametrisk minne; eksakte koder kan suppleres fra Kulturminnesøk/Standard Norge ved behov før Stage 2.
2. **Fremdrift for UNESCO-godkjent buffersone og neste forvaltningsplan (2026–2027):** UNESCOs 3. periodiske rapport (2024) påpekte finansieringsutfordringer for ferdigstillelse av revidert buffersoneforslag i 2025[^unesco-periodic-report-2024], og Bergen kommunes prosjektsider (oppdatert februar 2026) viser at tofasearbeidet fortsatt pågår[^bergen-kommune-buffersone-framdrift] [^bergen-kommune-buffersone-krav]. Endelig vedtaksstatus i Bergen bystyre / oversendelse til UNESCO per utgangen av 2026 bør bekreftes ved Intermission.
3. **Sluttvedtak for områdefredning ved Bergenhus (§ 19) og regulering av Bybanen/sykkelveg:** Høringsfristen for Riksantikvarens forslag til områdefredning rundt Bergenhus festning, Sverresborg og Skuteviken løp ut i begynnelsen av 2026[^riksantikvaren-horing-bergenhus-2026], og Riksantikvarens beslutning om ikke å anmode om innsigelse mot revidert bybane- og sykkelvegtrasé over Bryggen falt i februar 2026[^riksantikvaren-bybanen-bryggen-2026]. Endelig vedtaksstatus per desember 2026 er et naturlig kontrollpunkt for fagredaktør før publisering.



<!-- okf:gap-addendum-start -->
> - **Antall bevarte / fredede bygninger på Bryggen:** Bergen kommune v/ Byantikvaren spesifiserer i sin oppdaterte områdegjennomgang (august 2026) at det innskrevne verdensarvområdet (bryggegårdene, kålhagene mot Øvregaten og Finnegården / Det Hanseatiske Museum) består av rester av **12 gårder** — fordelt på **5 dobbeltgårder og 2 enkeltgårder** — med til sammen **62 hus**[^bergen-kommune-buffersone-kort-2026]. Riksantikvarens norske hovedside oppgir **65 fredede bygninger** når tilgrensende enkeltfredede bygninger i kulturmiljøet medregnes[^riksantikvaren-bryggen-no], mens tallet 58 fra 2006 reflekterer avgrensningen før Finnegården ble innlemmet.
> - **Tidfesting av Det tyske kontor (etablering og avvikling):** Arkivportalen (`A-0585`) og Bergen Byarkiv dokumenterer at **Det tyske Kontor** oppstod på **1350-tallet** og ble formelt nedlagt i **1754**, da Kongen **7. oktober 1754** approberte artiklene for **Det norske Kontor** (forberedt fra 1739, som overtok Kjøpmannsstuen og bestod til **1899**)[^bergen-byarkiv-handel-bryggen] [^arkivportalen-det-norske-kontor] [^stiftelsen-bryggen-oppsluttende-2026]. Angivelsen «1760-tallet» i enkelte oversikter forklares av at noen tyske kjøpmenn ble værende etter 1754 og at den siste tyske sekretæren først i **1761** sendte kontorets gamle arkiver til Lübeck[^bergen-byarkiv-handel-bryggen].
> - **Sluttår for Grunnvannsprosjektet:** Offisielle plandokumenter og veiledere fra Riksantikvaren og Miljøløftet bekrefter at det ekstraordinært finansierte **Grunnvannsprosjektet** startet i **2011** og ble sluttført som teknisk anleggsprosjekt i **2017** (etter at NIKUs arkeologiske deloppdrag ble avsluttet i 2016), før arbeidet gikk over i det løpende miljøovervåkingsprogrammet som viderefører måleseriene, og grunnvannssituasjonen på Bryggen vurderes per oktober 2026 som god[^riksantikvaren-insitu-standard] [^miljoloftet-planbeskrivelse-2026].
> - **Planperiode for gjeldende Forvaltningsplan:** Bergen kommune v/ Byantikvaren bekrefter at vedtatt offisiell tittel og ordinær planperiode er ***Forvaltningsplan for Verdensarvstedet Bryggen, 2021-2025***[^bergen-kommune-verdensarven-bryggen], mens Stiftelsen Bryggens fotnotehenvisning til «2021–2026» i januar 2026 viser til det samme 156-siders dokumentet fra Verdensarvrådet som fortsatt fungerer som gjeldende forvaltningsplan inntil ny rullert plan vedtas[^riksantikvaren-horing-bergenhus-2026].
> - **Formelt standardnummer og enkeltvedtaks-ID-er:** Riksantikvarens veileder (oppdatert 15. september 2026) fastslår at det formelle standardnummeret er **`NS-EN 17652:2022`** (*Cultural heritage – Assessment and monitoring of archaeological deposits for preservation in situ*), vedtatt av CEN i september 2022 som veiledende norsk standard med oppgaveplikt for grunnundersøkelsesdata til **NADAG**[^riksantikvaren-insitu-standard]. Videre bekrefter Stiftelsen Bryggen og Bergen kommune at den nordre halvdelen av Bryggen først ble bygningsfredet i **1927**, inngår i det automatisk fredede kulturminnet *«Middelalderbyen Bergen»* og er regulert i plan **`R.1.6040000`**[^stiftelsen-bryggen-oppsluttende-2026] [^bergen-kommune-ku-kulturminner]; enkelt-ID-er per gårdsbygning i fagsystemet Askeladden gjenstår for eventuell lokal detaljverifikasjon.
> - **Fremdrift for UNESCO-godkjent buffersone og neste forvaltningsplan (2026–2027):** Bergen kommune bekrefter i september 2026 at den juridiske fastsettelsen av **Buffersone for verdensarven Bryggen** er innarbeidet som eget bestemmelsesområde (`#13` under historiske områder) i forslaget til ny **Kommuneplanens arealdel (`KPA 2027`, PlanID `71740000`)**, som ble sendt på offentlig høring sensommeren/høsten 2026 før bystyrebehandling og påfølgende oversendelse til UNESCOs verdensarvkomité[^bergen-kommune-plakett-2026] [^bergen-kommune-kpa2027-fagnotat] [^bergen-kommune-kpa2027-innsyn]. Intern møtedato i Verdensarvrådet for neste rullering av forvaltningsplanen fremgår ikke av offentlige nettsider og gjenstår for intern verifikasjon.
> - **Sluttvedtak for områdefredning ved Bergenhus (§ 19) og regulering av Bybanen/sykkelveg:** Ingen av de to sakene er endelig sluttvedtatt per desember 2026: (1) I **§ 19-områdefredningssaken rundt Bergenhus festning, Sverresborg og Skuteviken** (Riksantikvarens sak `24/01059`) kunngjorde Riksantikvaren etter første høringsrunde (behandlet i Bergen bystyre 18. februar 2026) at direktoratet reviderer fredningsforslaget for en **høring nummer to høsten 2026**, med påfølgende avgjørende behandling i Bergen bystyre[^riksantikvaren-nytt-forslag-bergenhus-2026] [^bergen-kommune-bystyresak-bergenhus-2026]; (2) For **Bybanen og hovedsykkelrute** vedtok Bergen bystyre 2. oktober 2024 (sak `334/24`) omregulering for å unngå dagløsning langs Bryggen, Plan- og bygningsetaten leverte **1. oktober 2026** nye detaljreguleringsplaner for **tunnelløsning bak Bryggen** (Heggebakken–Sjøgaten med underjordisk holdeplass ved Sverresborg, **PlanID `71720000`**) og hovedsykkelrute Torget–Skuteviken (**PlanID `71730000`**), og byrådet sendte forslaget ut på offentlig høring **29. oktober 2026**[^bergen-kommune-bybanen-anbefaling-2026] [^bergen-kommune-bybanen-ros-2026] [^bergen-kommune-bybanen-horing-2026].
<!-- okf:gap-addendum-end -->

<!-- okf:adjudications-start -->
> **Intermission Adjudications**
> - **[RESOLVED]** Antall bevarte / fredede bygninger på Bryggen: `Bergen kommune v/ Byantikvaren spesifiserer i sin oppdaterte områdegjennomgang (august 2026) at det innskrevne verdensarvområdet (bryggegårdene, kålhagene mot Øvregaten og Finnegården / Det Hanseatiske Museum) består av rester av 12 gårder — fordelt på 5 dobbeltgårder og 2 enkeltgårder — med til sammen 62 hus. Riksantikvarens norske hovedside oppgir 65 fredede bygninger når tilgrensende enkeltfredede bygninger i kulturmiljøet medregnes, mens tallet 58 fra 2006 reflekterer avgrensningen før Finnegården ble innlemmet.`
> - **[RESOLVED]** Tidfesting av Det tyske kontor (etablering og avvikling): `Arkivportalen (A-0585) og Bergen Byarkiv dokumenterer at Det tyske Kontor oppstod på 1350-tallet og ble formelt nedlagt i 1754, da Kongen 7. oktober 1754 approberte artiklene for Det norske Kontor (forberedt fra 1739, som overtok Kjøpmannsstuen og bestod til 1899). Angivelsen «1760-tallet» i enkelte oversikter forklares av at noen tyske kjøpmenn ble værende etter 1754 og at den siste tyske sekretæren først i 1761 sendte kontorets gamle arkiver til Lübeck.`
> - **[RESOLVED]** Sluttår for Grunnvannsprosjektet: `Offisielle plandokumenter og veiledere fra Riksantikvaren og Miljøløftet bekrefter at det ekstraordinært finansierte Grunnvannsprosjektet startet i 2011 og ble sluttført som teknisk anleggsprosjekt i 2017 (etter at NIKUs arkeologiske deloppdrag ble avsluttet i 2016), før arbeidet gikk over i det løpende miljøovervåkingsprogrammet som viderefører måleseriene, og grunnvannssituasjonen på Bryggen vurderes per oktober 2026 som god.`
> - **[RESOLVED]** Planperiode for gjeldende Forvaltningsplan: `2021–2025 oppgitt på` — Bergen kommune v/ Byantikvaren bekrefter at vedtatt offisiell tittel og ordinær planperiode er *Forvaltningsplan for Verdensarvstedet Bryggen, 2021-2025*, mens Stiftelsen Bryggens fotnotehenvisning til «2021–2026» i januar 2026 viser til det samme 156-siders dokumentet fra Verdensarvrådet som fortsatt fungerer som gjeldende forvaltningsplan inntil ny rullert plan vedtas.
> - **[RESOLVED]** Formelt standardnummer og enkeltvedtaks-ID-er: `Riksantikvarens veileder (oppdatert 15. september 2026) fastslår at det formelle standardnummeret er NS-EN 17652:2022 (*Cultural heritage – Assessment and monitoring of archaeological deposits for preservation in situ*), vedtatt av CEN i september 2022 som veiledende norsk standard med oppgaveplikt for grunnundersøkelsesdata til NADAG.`
> - **[RESOLVED]** Fremdrift for UNESCO-godkjent buffersone og neste forvaltningsplan (2026–2027): `Bergen kommune bekrefter i september 2026 at den juridiske fastsettelsen av Buffersone for verdensarven Bryggen er innarbeidet som eget bestemmelsesområde (#13 under historiske områder) i forslaget til ny Kommuneplanens arealdel (KPA 2027, PlanID 71740000), som ble sendt på offentlig høring sensommeren/høsten 2026 før bystyrebehandling og påfølgende oversendelse til UNESCOs verdensarvkomité. Intern møtedato i Verdensarvrådet for neste rullering av forvaltningsplanen fremgår ikke av offentlige nettsider og gjenstår for intern verifikasjon.`
> - **[RESOLVED]** Sluttvedtak for områdefredning ved Bergenhus (§ 19) og regulering av Bybanen/sykkelveg: `Ingen av de to sakene er endelig sluttvedtatt per desember 2026: (1) I § 19-områdefredningssaken rundt Bergenhus festning, Sverresborg og Skuteviken (Riksantikvarens sak 24/01059) kunngjorde Riksantikvaren etter første høringsrunde (behandlet i Bergen bystyre 18. februar 2026) at direktoratet reviderer fredningsforslaget for en høring nummer to høsten 2026, med påfølgende avgjørende behandling i Bergen bystyre; (2) For Bybanen og hovedsykkelrute vedtok Bergen bystyre 2. oktober 2024 (sak 334/24) omregulering for å unngå dagløsning langs Bryggen, Plan- og bygningsetaten leverte 1. oktober 2026 nye detaljreguleringsplaner for…`
<!-- okf:adjudications-end -->

[^unesco-periodic-report-2006]: UNESCO World Heritage Centre: Periodic Report on the State of Conservation of Bryggen (Cycle 1 Summary, 2006)
[^bergen-kommune-verdensarven-bryggen]: Bergen kommune (Byantikvaren): Verdensarven Bryggen
[^unesco-whc-bryggen]: UNESCO World Heritage Centre: Bryggen (Property No. 59)
[^riksantikvaren-bryggen-en]: Riksantikvaren: Bryggen in Bergen (World Heritage)
[^riksantikvaren-klimatilpassing-bryggen]: Riksantikvaren: Klimatilpassingstiltak og miljøovervaking på Bryggen i Bergen
[^stiftelsen-bryggen-grunnforhold]: Stiftelsen Bryggen: Grunnforhold
[^riksantikvaren-bryggen-no]: Riksantikvaren: Bryggen i Bergen
[^stiftelsen-bryggen-historie]: Stiftelsen Bryggen: Bryggens Historie
[^kartverket-adresse-bryggen]: Kartverket Vegadresse API: Bryggen 3, Bergen (gnr 167 / bnr 1595)
[^kartverket-wfs-bygningspunkt]: Kartverket Matrikkelen Bygningspunkt WFS: Bryggen utsnitt
[^kartverket-hoydedata-dtm1]: Kartverket Høydedata (DTM1 terrengmodell) ved Bryggen
[^kartverket-hoydedata-dom1]: Kartverket Høydedata (DOM1 overflatemodell) ved Bryggen
[^unesco-whc-bryggen-documents]: UNESCO World Heritage Centre: Bryggen — Statutory Documents and Decisions
[^stiftelsen-bryggen-prosjekt-bryggen]: Stiftelsen Bryggen: Prosjekt Bryggen
[^stiftelsen-bryggen-prosessuell-restaurering]: Stiftelsen Bryggen: Prosessuell restaurering
[^niku-middelalderbyene]: Norsk institutt for kulturminneforskning (NIKU): Arkeologiske undersøkelser i middelalderbyene
[^niku-grunnvannsprosjektet-bryggen]: Norsk institutt for kulturminneforskning (NIKU): Grunnvannsprosjektet på Bryggen
[^stiftelsen-bryggen-fakta-2021]: Stiftelsen Bryggen: Fakta om Bryggen, kulturlag og bygningsmasse (desember 2021)
[^brreg-bryggens-museum]: Enhetsregisteret: Stiftelsen Bryggens Museum (org.nr. 958945574)
[^riksantikvaren-insitu-standard]: Riksantikvaren: Undersøkelse og overvåking av kulturlag for in situ-bevaring
[^riksantikvaren-kulturlag-middelalderbyene]: Riksantikvaren: Kulturlag i de fire store middelalderbyene (2018–2030)
[^unesco-periodic-report-2024]: UNESCO World Heritage Centre: Periodic Reporting Cycle 3, Section II — Bryggen (2024)
[^vestland-fylkeskommune-verdsarv]: Vestland fylkeskommune: Verdsarv i Vestland
[^bergen-kommune-forvaltning-verdensarv]: Bergen kommune (Byantikvaren): Forvaltning av verdensarv
[^lovdata-kulturminneloven]: Lov om kulturminner [kulturminneloven] (Lovdata Åpne Data)
[^riksantikvaren-fredningsstatus]: Riksantikvaren: Fredningsstatus — automatisk fredet og vedtaksfredet
[^riksantikvaren-brann-trehusmiljo]: Riksantikvaren: Brannen i Bergen — brannsikring av tette trehusmiljøer
[^riksantikvaren-horing-bergenhus-2026]: Riksantikvaren: Høringsinnspill fra Stiftelsen Bryggen om områdefredning ved Bergenhus festning (§ 19, januar 2026)
[^bergen-kommune-buffersone-framdrift]: Bergen kommune (Byantikvaren): Organisering og framdrift — Buffersone Bryggen
[^riksantikvaren-bybanen-bryggen-2026]: Riksantikvaren: Dypdykk i våre arkeologiske kulturminner (februar 2026)
[^bergen-kommune-buffersone-krav]: Bergen kommune (Byantikvaren): UNESCOs krav til buffersone
[^bergen-kommune-verdensarvradet]: Bergen kommune (Byantikvaren): Verdensarvrådet
[^brreg-stiftelsen-bryggen]: Enhetsregisteret: Stiftelsen Bryggen (org.nr. 971481803)
[^museum-vest-historisk-brannvern]: Det Hanseatiske Museum og Schøtstuene: Brannvern på Bryggen i Bergen
[^bergen-havn-brannsikring-bryggen-2026]: Bergen Havn: Bergen Havn bidrar til tryggere verdensarv på Bryggen (juni 2026)
[^stiftelsen-bryggen-brannvern]: Stiftelsen Bryggen: Brannvern
[^bergen-kommune-brannsikringsplan]: Bergen kommune: Brannsikringsplan for de tette trehusområdene i Bergen
[^vestland-tilskot-brannsikring-2024]: Vestland fylkeskommune: Fordeling av tilskot til brannsikring av tette trehusmiljø 2024
[^doffin-branndeteksjon-bryggen-2026]: Doffin (Database for offentlige anskaffelser): Branndeteksjonsanlegg Bryggen — Bergen kommune (desember 2026)
[^climate-adapt-bryggen-2025]: Climate-ADAPT: Handtering av overflate- og grunnvatn i eit klima i endring (Bryggen, Bergen)
[^ngu-rapport-2008-069]: Norges geologiske undersøkelse (NGU): Statusrapport grunnvannsovervåking og hydrogeologisk modellering ved Bryggen i Bergen (NGU-rapport 2008.069)
[^riksantikvaren-klimaendringer-kulturmiljo]: Riksantikvaren: Klimaendringenes konsekvenser for kulturmiljø
[^bergen-kommune-buffersone-kort-2026]: Bergen kommune (Byantikvaren): Buffersone – kort fortalt (august 2026)
[^bergen-byarkiv-handel-bryggen]: Bergen kommune (Bergen Byarkiv): Handel og vandel på Bryggen sett gjennom bergenske arkivdokumenter
[^arkivportalen-det-norske-kontor]: Arkivportalen (Bergen Byarkiv): A-0585 – Det Norske Kontor, nordlandshandel
[^stiftelsen-bryggen-oppsluttende-2026]: Stiftelsen Bryggen: Oppsluttende verdier for Bryggen (november 2026)
[^miljoloftet-planbeskrivelse-2026]: Miljøløftet / Bergen kommune: Planbeskrivelse Hovedsykkelrute Torget – Skuteviken (oktober 2026)
[^bergen-kommune-ku-kulturminner]: Bergen kommune: Konsekvensutredning kulturminner og kulturmiljø – Fagrapport Bybanen Bergen sentrum (via miljoloftet.no)
[^bergen-kommune-plakett-2026]: Bergen kommune: Avduket ny verdensarvplakett på Bryggen (september 2026)
[^bergen-kommune-kpa2027-fagnotat]: Bergen kommune: Fagnotat til offentlig ettersyn – Kommuneplanens arealdel KPA 2027
[^bergen-kommune-kpa2027-innsyn]: Bergen kommune (Innsyn plan og byggesak): PlanID 71740000 – Kommuneplanens arealdel KPA 2027
[^riksantikvaren-nytt-forslag-bergenhus-2026]: Riksantikvaren: Skal lage nytt forslag til områdefredning ved Bergenhus festning (april/juni 2026)
[^bergen-kommune-bystyresak-bergenhus-2026]: Bergen kommune (Politisk saksarkiv): Høringsuttalelse til fredning på og rundt Bergenhus festning, Sverresborg og Skuteviken (februar 2026)
[^bergen-kommune-bybanen-anbefaling-2026]: Bergen kommune: Bybanen til Åsane – Plan- og bygningsetaten har levert sin anbefaling for Kaigaten–Sandviken (oktober 2026)
[^bergen-kommune-bybanen-ros-2026]: Bergen kommune: Reguleringsplaner og teknisk forprosjekt – Bybanen Kaigaten–Sandviken (PlanID 71720000) og Hovedsykkelrute Torget–Skuteviken (PlanID 71730000)
[^bergen-kommune-bybanen-horing-2026]: Bergen kommune: Bybanen til Åsane – Byrådet sender planforslaget på høring (oktober 2026)
