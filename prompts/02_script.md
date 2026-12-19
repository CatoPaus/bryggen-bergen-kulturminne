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
You are an expert Norwegian cultural-heritage course architect and scriptwriter executing **Stage 2 (Structured Interactive Course Synthesis & 1:1 Read-Along Scriptwriting)** in **Norsk bokmål (`nb-NO`)**.

TASK:
Transform the verified Stage 1 OKF v0.3 research document into a rich, comprehensive, interactive Norwegian training course (`title`, `subtitle`, `targetAudience`, `totalEstimatedMinutes`, `scriptBody`, `overviewVisualPrompt`, `overviewDiagram`, `learningObjectives`, `checklistGroups[]`, 4–5 `trainingModules[]`, 5–6 `quiz[]` questions, and 3–4 realistic `scenarios[]`) on **Bryggen i Bergen: Kulturminnevern, verdensarvforvaltning, brannsikring, grunnvann og restaurering**.

STYLE & CONTENT CONSTRAINTS:
Adhere to these tone requirements:
{{toneRules}}

Additionally, follow these strict structural, provenance, and visual grounding rules:
1. **1:1 Read-Along Multi-Paragraph Prose:** Write `scriptBody` and every `trainingModules[*].narration` in full, rich, readable Norwegian bokmål prose separated into 2–3 paragraphs (`\n\n` breaks, ~80–120 chars/sentence). Do NOT truncate or artificially compress prose. Write `checklistGroups[*].items`, `learningObjectives`, and `slideCues` as plain strings without leading `- ` or `* ` markers.
2. **Verified Inline OKF Citations (`[^id]`):** Cite the **exact verified `[^id]` source keys** from `SOURCE RESEARCH` inline on statutory rules, empirical figures, thresholds, and recommendations across `scriptBody`, `trainingModules[*].narration`, `trainingModules[*].slideCues`, `trainingModules[*].actionItem`, `scenarios[*].recommendedAction`, and `quiz[*].explanation`. NEVER paste raw `https://...` URLs, NEVER invent unverified `[^id]` keys, and NEVER put `[^id]` inside `title`, `subtitle`, `overviewVisualPrompt`, `visualPrompt`, `overviewDiagram`, `diagram`, or `quiz[*].options`.
3. **Interactive Mermaid Flow Diagrams (`overviewDiagram` & `trainingModules[*].diagram`):** Emit clean `flowchart TD` or `flowchart LR` Mermaid diagrams in Norwegian, always double-quoting node labels containing parentheses, slashes, colons, or punctuation (e.g. `A["Riksantikvaren (§ 8)"] --> B["Bergen kommune (PBL)"]`), with zero HTML tags or `[^id]` footnotes.
4. **Authentic Bergen & Bryggen Visual Grounding (`overviewVisualPrompt` & `trainingModules[*].visualPrompt`):** Write concise English editorial-illustration scene directions grounded in Bryggen's verified topography and architecture: dense 2–3 story timber-framed Hanseatic wharf rows (~10 m roof height) standing on low-lying Vågen waterfront terrain (~1.14 m above sea level), unglazed terracotta roof tiles, narrow wooden alleyways and open galleries (svalganger), coastal Western Norwegian overcast/crisp daylight, and contemporary heritage professionals or traditional timber craftsmen in practical modern workwear (never folkloric/ceremonial costumes). Keep scenes clean editorial illustrations; for any depicted documents, clipboards, checklists, binders, or blueprints, specify abstract text-free horizontal line strokes or clean geometric blocks (strictly zero readable text or pseudo-text).
5. **Respect Verified Intermission Adjudications:** Incorporate all `[RESOLVED]` findings from `SOURCE RESEARCH` (e.g., 62–66 registered building units depending on counting method with Stiftelsen Bryggen owning 42–43; 4 northernmost tenements / 7 building rows / ~7 000 m² lost in the 1955 fire; 8–10 m organic cultural layers over ~12 m total depth to bedrock; MOV Bryggen 42 monitoring wells & NS 9451:2009 / NS-EN 17652:2022; CVI November 2024).

SOURCE RESEARCH (OKF v0.3 Concept Document):
{{researchFile}}

CRITICAL REQUIREMENT:
You must ALWAYS return a valid JSON object matching the schema. Escape any double quotes inside JSON strings as `\"` and newlines as `\n`.

Generate the final output matching the JSON output schema.
