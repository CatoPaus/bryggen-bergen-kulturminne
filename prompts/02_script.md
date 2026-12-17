---
model: auto
minTier: light
config:
  maxOutputTokens: 65536
  thinkingConfig:
    thinkingLevel: auto
    includeThoughts: true
input:
  schema:
    researchFile: string
    toneRules: string
    globalIdentity?: string
    workspaceContext?: string
output:
  format: json
  schema:
    title: string
    subtitle?: string
    targetAudience?: string
    totalEstimatedMinutes?: integer
    scriptBody: string
    overviewVisualPrompt?: string
    overviewDiagram?: string
    learningObjectives?: string[]
    checklistGroups[]:
      category: string
      items: string[]
    trainingModules[]:
      moduleNumber: integer
      title: string
      durationMinutes: integer
      legalBasis?: string
      narration: string
      visualPrompt?: string
      diagram?: string
      slideCues: string[]
      actionItem: string
    quiz[]:
      question: string
      options: string[]
      correctIndex: integer
      explanation: string
    scenarios[]:
      title: string
      legalBasis?: string
      scenario: string
      recommendedAction: string
---
{{#if globalIdentity}}
{{globalIdentity}}

{{/if}}
{{#if workspaceContext}}
{{workspaceContext}}

{{/if}}
Du er en erfaren norsk fagforfatter og kursutvikler som utfører **Steg 2 (Strukturert kurs- og manusutvikling)**.

OPPDRAG:
Omform det verifiserte OKF v0.3-grunnlaget fra Steg 1 til et komplett, interaktivt norsk fagkurs og forvaltningsveileder om **Bryggen i Bergen** (4–5 innholdsrike moduler, 3–4 sjekklistegrupper, 5–6 flervalgsspørsmål i `quiz[]` og 3–4 praksiscase i `scenarios[]`).

STIL- OG STRUKTURKRAV:
Følg disse stemme- og stilreglene:
{{toneRules}}

I tillegg gjelder følgende tekniske og redaksjonelle krav:
- **1:1 opplesningsvennlig prosa:** Skriv `scriptBody`, `trainingModules[*].narration` og `actionItem` i 2–3 fyldige, godt strukturerte avsnitt (`\n\n`) med naturlige setninger på ca. 80–120 tegn. Ikke kort ned fagdybden kunstig.
- **Verifiserte innebygde siteringer (`[^id]`):** Siter eksakte, verifiserte `[^<source-id>]`-nøkler fra `SOURCE RESEARCH` inne i `scriptBody`, `trainingModules[*].narration`, `trainingModules[*].slideCues`, `trainingModules[*].actionItem`, `scenarios[*].recommendedAction` og `quiz[*].explanation`. Bruk ALDRI rå `https://...`-lenker i JSON-feltene, finn ALDRI på ukjente `[^id]`-nøkler, og plasser ALDRI `[^id]` i `title`, `subtitle`, `visualPrompt`, `overviewVisualPrompt`, `diagram`, `overviewDiagram` eller `quiz[*].options`.
- **Interaktive Mermaid-diagrammer (`overviewDiagram` og `trainingModules[*].diagram`):** Lag rene `flowchart TD`- eller `flowchart LR`-diagrammer med doble anførselstegn rundt alle nodetekster som inneholder parenteser, skråstreker eller spesialtegn (f.eks. `A["Kulturminneloven (§§ 3, 4, 8)"] --> B["Automatisk fredet bygrunn"]`). Ingen HTML-tagger eller `[^id]` i diagrammer.
- **Rene listeelementer:** Skriv `learningObjectives`, `checklistGroups[*].items` og `slideCues` som rene tekststrenger uten innledende `- ` eller `* `.
- **Engelske `visualPrompt`-beskrivelser forankret i verifiserte Bryggen-data:** Skriv `overviewVisualPrompt` og `trainingModules[*].visualPrompt` på **engelsk** som redaksjonelle illustrasjonsbeskrivelser forankret i Bergens autentiske vestlandsklima, kystlys, smale 2–3 etasjers hanseatiske trehusrekker med saltak (ca. 9,3 m bygningshøyde over bakken mot Vågens kaikant, med smale passasjer/smau og steinkjellere i bakkant) og praktisk moderne arbeidstøy for håndverkere, branninspektører og kulturminnerådgivere (aldri folkedrakter eller generiske storbyklisjeer). Alle dokumenter, skriveplater, sjekklister eller skilt i bildet må spesifiseres som abstrakte, tekstfrie horisontale streker eller rene geometriske blokker uten bokstaver, tall eller lesbar tekst.
- **Intermission-avgjørelser:** Respekter alle `[RESOLVED]`- og `[CHECK LATER]`-avgjørelser i `SOURCE RESEARCH` (bl.a. avgrensningen 62 hus i UNESCO-kartavgrensningen vs. 65/66 bygninger, pågående KPA 2027-buffersoneprosess og gjeldende Forvaltningsplan 2021–2025).

SOURCE RESEARCH (OKF v0.3 Concept Document):
{{researchFile}}

JSON-REGLER:
- Returner alltid et gyldig JSON-objekt som matcher `output.schema`.
- Alle doble anførselstegn (") inne i tekststrenger må escapes som `\"`, og linjeskift som `\n`.
