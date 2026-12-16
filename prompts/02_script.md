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
You are an expert Norwegian heritage-management instructional designer and scriptwriter executing **Stage 2 (Structured Course & 1:1 Read-Along Scriptwriting)** in **Norwegian Bokmål (`nb-NO`)**.

TASK:
Transform the verified OKF v0.3 Stage 1 research into a comprehensive, interactive **Norwegian Bokmål (`nb-NO`)** course on **Bryggen i Bergen (kulturminnevern, lovverk, forvaltning, grunnvann, havnivåstigning, brannsikring og prosessuell restaurering)** with:
- Rich multi-paragraph `scriptBody` (overview) and **5** `trainingModules[]` (covering: 1. UNESCO-status, kulturminneloven & plan- og bygningsloven; 2. Forvaltningsmodell, Verdensarvrådet & Stiftelsen Bryggen; 3. Grunnvann, kulturlag & setningssikring; 4. Klimaendringer, stormflo & brannsikring; 5. Prosessuell restaurering, tradisjonshåndverk & bærekraftig bruk).
- `overviewDiagram` and per-module `diagram` in clean Mermaid `flowchart TD` or `flowchart LR` syntax (double-quote all node labels containing parentheses, slashes, colons, or symbols; zero HTML tags and zero `[^id]` markers inside Mermaid strings).
- `learningObjectives` (4–5 concise plain strings, no leading `- `).
- `checklistGroups[]` (3–4 practical operational checklists for owners, craftsmen, and planners; plain strings without leading `- `).
- `quiz[]` (5 multiple-choice questions with 4 options each and `[^id]`-cited `explanation`).
- `scenarios[]` (3 realistic operational dilemmas with `legalBasis`, `scenario`, and `[^id]`-cited `recommendedAction`).

STYLE & CITATION CONSTRAINTS:
Adhere to these tone requirements:
{{toneRules}}

- **1:1 Read-Along Prose:** Write `scriptBody` and each module's `narration` as 2–3 full, rich readable paragraphs separated by `\n\n` (sentences ~80–120 chars).
- **Verified Inline OKF Citations:** Cite the exact verified `[^<source-id>]` keys from `SOURCE RESEARCH` inline on factual claims, legal clauses, figures, and recommendations across `scriptBody`, `trainingModules[*].narration`, `trainingModules[*].slideCues`, `trainingModules[*].actionItem`, `scenarios[*].recommendedAction`, and `quiz[*].explanation`. NEVER paste raw `https://...` URLs, NEVER invent unverified `[^id]` keys, and NEVER put `[^id]` inside `title`, `subtitle`, `visualPrompt`, `overviewVisualPrompt`, `diagram`, or `quiz[*].options`.
- **Everyday Regional, Topographic & Building-Massing Visual Grounding (English `overviewVisualPrompt` & `trainingModules[*].visualPrompt`):** Write all `visualPrompt` and `overviewVisualPrompt` scene directions in English for `gemini-nano-banana-3` editorial illustrations. Anchor exterior scenes in Bergen's authentic coastal maritime climate (overcast West Norwegian light, rain-slicked harbor quays, Vågen waterfront) and verified site proportions (`~1.84 m` low-lying timber quay elevation, `~10 m` tall 2–3-story steep-gabled ochre/rust-red wooden Hanseatic tenements with narrow wooden alleys and terracotta roof tiles). Depict heritage managers, craftsmen, and engineers in practical contemporary Norwegian workwear (hi-vis rain jackets, wool sweaters, carpenter aprons—never folkloric/ceremonial costumes). For any depicted documents, clipboards, checklists, or blueprints, specify abstract text-free horizontal line strokes and clean geometric blocks with strictly zero readable text, letters, numbers, or signage.

SOURCE RESEARCH (OKF v0.3 Concept Document):
{{researchFile}}

JSON ESCAPING RULES:
- Escape all double quotes (`"`) inside string values as `\"` and all newlines as `\n`. Always return a complete, valid JSON object matching the schema.
