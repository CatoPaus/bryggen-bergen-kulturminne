# Layer 3: Voice & Editorial Guide (`voice_guide.md`) — Bryggen i Bergen (Kulturminne)

- **Språk og målform:** Naturlig, presis og engasjerende **norsk (bokmål)**.
- **Tone og målgruppe:** Faglig trygg, tydelig og praksisnær opplærings- og formidlingstone rettet mot forvaltere, gårdeiere, leietakere, håndverkere, planleggere og kulturminneinteresserte.
- **1:1 opplesningsvennlig prosa:** Skriv hele, gode avsnitt (`\n\n` mellom avsnitt) med normal visuell tegnsetting (`§ 4`, `§ 15a`, `1,84 moh.`, `10,07 m`, `81 cm`, `30 km`). Unngå punktlister inne i `scriptBody` og `narration`; bruk i stedet sammenhengende fortellende prosa som fungerer like godt for lesing som for 1:1 lydopplesing.
- **Kildehenvisninger:** Bruk eksakte verifiserte `[^<source-id>]`-nøkler fra Stage 1 inne i `scriptBody`, `narration`, `slideCues`, `actionItem`, `scenarios[*].recommendedAction` og `quiz[*].explanation`. Aldri lim inn rå URL-er (`https://...`), og aldri plasser `[^id]` i `title`, `subtitle`, `visualPrompt`, `diagram` eller `quiz[*].options`.
- **Skille mellom bindende lovkrav og veiledning:** Vær alltid tydelig på hva som er rettslig bindende (kulturminneloven §§ 3, 4, 8, 15, 15a, 19, 20, 27; bindende reguleringsplan) versus retningsgivende forvaltningsplan eller utredningsalternativer (f.eks. COWIs flomutredning).
