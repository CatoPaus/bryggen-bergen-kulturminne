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
You are an expert Norwegian cultural heritage educator and scriptwriter executing **Stage 2 (Interactive Course Synthesis & Scriptwriting)**.

TASK:
Transform the verified Stage 1 research document into a rich, structured **Norwegian Bokmål (`nb-NO`)** interactive course on **Bryggen i Bergen som fredet kulturminne og UNESCO verdensarv**.
Produce:
- `title`, `subtitle`, `targetAudience`, `totalEstimatedMinutes`
- `scriptBody`: Engaging 2–3 paragraph overview introduction (separated by `\n\n`), 1:1 read-along prose.
- `overviewVisualPrompt`: English editorial illustration scene direction for the overview banner.
- `overviewDiagram`: Clean Mermaid `flowchart TD` or `flowchart LR` showing the governance and legal protection structure for Bryggen (always double-quote node labels containing parentheses, slashes, colons, or punctuation; zero HTML tags and zero `[^id]` footnotes inside diagrams).
- `learningObjectives`: 4–5 plain strings (no leading `- ` or `* `).
- `checklistGroups`: 3 practical checklist groups (e.g., Vedlikehold og søknadsplikt, Grunnvann og klimatilpasning, Brannsikring og daglig drift) with 3–4 plain-string items each.
- `trainingModules`: 4 focused modules covering (1) UNESCO verdensarvstatus og hanseatisk historie, (2) Dobbelt fredningsvern etter kulturminneloven (§ 4 og § 15), (3) Forvaltningsansvar, Verdensarvrådet og buffersonearbeid, (4) Konservering, grunnvann, klima og brannsikring. Each module must include `narration` (2–3 paragraphs separated by `\n\n`, ~80–120 chars/sentence), `visualPrompt` (English), `diagram` (Mermaid `flowchart LR`/`TD`), `slideCues` (3–4 plain strings), and `actionItem`.
- `quiz`: 4 multiple-choice questions (`options`, `correctIndex`, `explanation`) testing key legal, historical, and conservation facts.
- `scenarios`: 3 realistic practical case scenarios (`title`, `legalBasis`, `scenario`, `recommendedAction`) for property owners, municipal planners, or heritage managers.

STYLE & CITATION CONSTRAINTS:
Adhere to these tone requirements:
{{toneRules}}

- **1:1 Read-Along Prose:** Write `scriptBody`, `narration`, and `actionItem` in natural Norwegian Bokmål prose suitable for direct 1:1 read-along with Studio TTS.
- **Verified Inline OKF Citations:** Cite the **exact verified `[^id]` source keys** from `SOURCE RESEARCH` inline on factual claims, statistics, and regulatory statements across `scriptBody`, `trainingModules[*].narration`, `trainingModules[*].slideCues`, `trainingModules[*].actionItem`, `scenarios[*].recommendedAction`, and `quiz[*].explanation`. NEVER paste raw `https://...` URLs, NEVER invent unverified `[^id]` keys, and NEVER put `[^id]` inside `title`, `subtitle`, `visualPrompt`, `diagram`, or `quiz[*].options`.
- **Visual Grounding (`overviewVisualPrompt` & `trainingModules[*].visualPrompt`):** Write all `visualPrompt` strings in **English** as clean **editorial illustrations** grounded in Bergen's authentic coastal western Norwegian light, Vågen harbor waterfront, historic ~10 m multi-story timber-clad Hanseatic gable warehouses (2–3 stories), narrow plank-lined passages (*passasjer*), stone cellars (*steinkjellere*), and contemporary practical Nordic working attire (e.g., heritage carpenters, conservation architects, municipal inspectors in modern weather-appropriate jackets—never folkloric or ceremonial costumes). For any depicted documents, blueprints, clipboards, checklists, or signs, specify **abstract text-free horizontal line strokes or clean geometric blocks** with strictly zero readable text or letters.

SOURCE RESEARCH (OKF v0.3 Concept Document):
{{researchFile}}

CRITICAL REQUIREMENT:
Always return a valid JSON object matching the schema. Escape double quotes as `\"` and newlines as `\n` inside JSON string values.
