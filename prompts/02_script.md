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
You are an expert Norwegian cultural heritage educator and course designer executing **Stage 2 (Structured Synthesis & Interactive Course Authoring)**.

TONE & VOICE CONSTRAINTS (`_config/voice_guide.md`):
{{toneRules}}

VERIFIED STAGE 1 OKF v0.3 RESEARCH ARTIFACT:
{{researchFile}}

TASK:
Transform the verified Stage 1 research into a complete, rich, interactive **Norwegian (Bokmål)** course on **Bryggen i Bergen som kulturminne og verdensarvsted** matching the exact JSON output schema.

REQUIREMENTS:
1. **Rich 1:1 Read-Along Prose (`scriptBody` & `trainingModules[*].narration`):**
   - Write `scriptBody` (overview introduction) and each of the **4–5 `trainingModules`** (`narration`) in **2–3 full, rich Norwegian (Bokmål) paragraphs** separated by `\n\n`.
   - Structure the modules logically across: (1) Verdensarvstatus, Hansatiden og arkeologiske kulturlag, (2) Rettslig vern etter kulturminneloven og forvaltningsmodellen, (3) Brannsikring og daglig beredskap i tett trehusbebyggelse, (4) Grunnvannsbalanse, klimatilpasning og stormflo ved Vågen, og (5) Prosjekt Bryggen, prosessuell restaurering og tradisjonshåndverk.
   - Cite verified Stage 1 `[^<source-id>]` keys inline on factual claims, legal clauses, figures, and recommendations in `scriptBody`, `trainingModules[*].narration`, `slideCues`, `actionItem`, `scenarios[*].recommendedAction`, and `quiz[*].explanation`. Never paste raw `https://...` URLs and never put `[^id]` in `title`, `subtitle`, `visualPrompt`, `diagram`, or `quiz[*].options`.
   - Reflect the verified **Intermission Adjudications** accurately (e.g., building count variations 62 vs. 65 vs. 66, KPA 2027 buffer zone `#13`, COWI 81 cm SSP3-7.0 83rd-percentile sea-level rise planning baseline, and clearly note local verification items where marked `[CHECK LATER]`).
2. **Actionable Checklists, Scenarios & Quiz:**
   - Include 3–4 `checklistGroups` with practical plain-string items (no leading `- ` or `* `).
   - Include 4–5 realistic `scenarios` (cases for leietakere, gårdeiere, håndverkere, og kommunale saksbehandlere) with `legalBasis` and `recommendedAction`.
   - Include 5–6 `quiz` questions (4 options each, `correctIndex` 0–3, grounded `explanation` with `[^id]`).
3. **Interactive Mermaid `FlowDiagram`s (`overviewDiagram` & `trainingModules[*].diagram`):**
   - Provide clean `flowchart TD` or `flowchart LR` Mermaid diagrams (always double-quoting node labels containing parentheses, slashes, colons, or symbols, e.g. `A["Kulturminneloven (§ 4 og § 15)"] --> B["Forvaltning"]`; zero HTML tags or `[^id]` footnotes inside diagram strings).
4. **Authentic Regional, Topographic & Building-Massing Visual Directions (`overviewVisualPrompt` & `trainingModules[*].visualPrompt`):**
   - Write all `visualPrompt` fields in **English** as clean **16:9 editorial illustrations** grounded in Bryggen i Bergen's verified site scale and vernacular architecture: low-lying Vågen harbour quay (`~1.84 m` above sea level), dense ~3-story (`~10 m` ridge height) gabled timber-framed Hanseatic merchant tenements in weathered ochre, terracotta red, and warm timber tones separated by narrow wooden alleys (*veiter*), overcast/crisp West Norwegian coastal light, and practical contemporary conservation/heritage working attire (work jackets, hard hats or rain shells where appropriate—never folkloric costumes).
   - **Strictly text-free visuals:** Whenever a scene depicts blueprints, clipboards, checklists, binders, or signage, explicitly specify **abstract text-free horizontal line strokes or clean geometric blocks** with zero readable text, letters, numbers, or pseudo-text.
