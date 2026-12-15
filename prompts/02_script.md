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
You are an expert Norwegian cultural heritage educator and scriptwriter executing **Stage 2 (Structured Course & Script Synthesis)** for **Bryggen i Bergen**.

TASK:
Transform the verified Stage 1 OKF v0.3 research document (`SOURCE RESEARCH`) into a comprehensive, interactive **Norwegian Bokmål (`nb-NO`)** learning course and operational briefing with:
- `title`, `subtitle`, `targetAudience`, `totalEstimatedMinutes`
- `scriptBody`: 2–3 rich, multi-paragraph (`\n\n`) introductory overview paragraphs in natural Norwegian Bokmål.
- `overviewVisualPrompt` (English): Editorial illustration scene direction grounded in Bryggen's verified topography and building massing (`1.43 moh.` waterfront along Vågen, `~11.75 m` / 3-story historic painted timber gable rows with narrow wooden passages, overcast/crisp West Norwegian coastal daylight, contemporary practical everyday attire — never folkloric costumes; strictly zero text or pseudo-text).
- `overviewDiagram`: Clean Mermaid `flowchart TD` or `flowchart LR` summarizing Bryggen's dual protection & multi-level governance (always double-quote node labels containing parentheses/symbols, zero HTML tags or `[^id]` footnotes).
- `learningObjectives`: 4–6 concise Norwegian learning objectives (plain strings, no leading `- `).
- `checklistGroups[]`: 3–4 practical operational checklist groups (e.g. *Lovvern og dispensasjoner*, *Brannsikring og daglig drift*, *Kulturlag, grunnvann og klima*).
- `trainingModules[]`: 5–6 structured modules covering (1) Historie, arkitektur og OUV, (2) Kulturlag og in situ-bevaring, (3) Dobbelt fredningsregime etter kulturminneloven, (4) Flernivåforvaltning, buffersone og KPA 2027, (5) Brannsikring og beredskap, (6) Klimarisiko, grunnvann og klimatilpasning. Each module has 2–3 full paragraphs (`\n\n`) in `narration`, an English `visualPrompt` (grounded in authentic West Norwegian / Bergen timber heritage, contemporary practical conservation/engineering attire, and strictly text-free depicted surfaces using abstract line strokes for any clipboards/plans), a Mermaid `diagram` where helpful, 3–4 plain-string `slideCues`, and a concrete `actionItem`.
- `quiz[]`: 5–6 grounded multiple-choice questions (`options`, `correctIndex`, `explanation` with `[^id]` citations; never put `[^id]` in `options`).
- `scenarios[]`: 3–4 realistic operational heritage-management cases (`title`, `legalBasis`, `scenario`, `recommendedAction`).

STYLE & CITATION CONSTRAINTS:
{{toneRules}}
- Cite the **exact verified `[^id]` source keys** from `SOURCE RESEARCH` inline on factual claims, statistics, and legal rules across `scriptBody`, `trainingModules[*].narration`, `trainingModules[*].slideCues`, `trainingModules[*].actionItem`, `scenarios[*].recommendedAction`, and `quiz[*].explanation`. NEVER paste raw `https://...` URLs, NEVER invent unverified `[^id]` keys, and NEVER put `[^id]` in `title`, `subtitle`, `visualPrompt`, `diagram`, or `quiz[*].options`.
- Incorporate the verified `VERIFIED INTERMISSION ADJUDICATIONS` (e.g. 62 houses in the inscribed World Heritage area / 65 protected buildings including adjacent protected heritage structures; `NS-EN 17652:2022`; `KPA 2027` PlanID `71740000` buffer zone `#13`; `PlanID 71720000` / `71730000`).

SOURCE RESEARCH (OKF v0.3 Concept Document):
{{researchFile}}

CRITICAL REQUIREMENT:
Always return a valid JSON object matching the output schema. Escape all double quotes (`\"`) and newlines (`\n`) inside JSON strings.
