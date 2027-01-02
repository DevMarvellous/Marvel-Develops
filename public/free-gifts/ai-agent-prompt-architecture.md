# Production AI Agent & Tool-Calling Architecture Spec

> **By Marvellous Adepoju — Marvel Develops** (`https://marveldevelops.com`)  
> Engineering spec for reliable, low-cost AI agents: agent loops, JSON Schema tool definitions, structured outputs, context compaction, multi-model fallback routing, and strict grounding rules.

---

## 1. The Plan → Act → Observe → Verify Loop

Single-shot LLM calls guess. Production agents separate reasoning from execution in a bounded loop (`MAX_STEPS` prevents runaway token spend):

```text
User Request
   │
   ▼
[1. PLAN]      Break task into concrete tool steps + acceptance checks
   │
   ▼
[2. ACT]       Emit structured tool call (validated against JSON Schema)
   │
   ▼
[3. OBSERVE]   Execute tool deterministically; capture stdout/stderr or HTTP status
   │
   ▼
[4. VERIFY]    Check result against goal. Pass -> final answer. Fail -> retry (max 2x)
```

### Hard Guardrails
- **Bounded steps:** `MAX_ITERATIONS = 6`. Halt and surface state when exceeded.
- **Read before write:** Enforce read-only discovery before mutating files, rows, or external APIs.
- **Explicit permission gates:** Destructive actions (`DELETE`, `git push`, `email send`, billing) stop for human confirmation.
- **Deterministic tool validation:** Parse every LLM tool argument strictly (Zod / JSON Schema) before invoking the underlying function.

---

## 2. Minimal JSON Schema Tool Definition

Keep tool descriptions crisp and parameter schemas flat — nested unions increase hallucinated fields on smaller fast models.

```json
{
  "type": "function",
  "function": {
    "name": "lookup_order_status",
    "description": "Fetch live shipment status for a single order ID. Never guess status without calling this tool.",
    "parameters": {
      "type": "object",
      "properties": {
        "order_id": {
          "type": "string",
          "description": "Exact order code, e.g. FRG-4092"
        }
      },
      "required": ["order_id"],
      "additionalProperties": false
    }
  }
}
```

### Tool Error Handling Contract
Never throw unhandled exceptions back to the runtime. Return structured error JSON so the agent can self-correct once:

```json
{ "ok": false, "error": "ORDER_NOT_FOUND", "hint": "Ask the user to verify the order code." }
```

---

## 3. Structured Output Enforcement

When feeding AI output into UI, email templates, or Google Sheets, enforce JSON mode + runtime schema validation:

```ts
import { z } from 'zod'

const LeadClassificationSchema = z.object({
  intent: z.enum(['web_dev', 'ai_automation', 'ai_video', 'question', 'opt_out']),
  confidence: z.number().min(0).max(1),
  summary: z.string().max(160),
})

export function parseClassification(raw: string) {
  const json = JSON.parse(raw)
  return LeadClassificationSchema.parse(json)
}
```

---

## 4. Context-Window Compaction (Why Long Chats Degrade)

As conversation history grows, attention dilutes across noisy tool logs and superseded instructions (**context rot**).

- **Separate stable rules from volatile logs:** Put permanent facts in the system prompt; summarize older turns every ~12–15 exchanges.
- **Compaction trigger:** When total tokens approach ~60% of the effective working window, replace raw history with a structured 5-part checkpoint:
  1. `Completed Decisions` (exact values & file paths)
  2. `Open Work / Next Step`
  3. `Verified Errors & Fixes`
  4. `Active Constraints` (rules that must never be dropped)
  5. `Exact Identifiers` (URLs, IDs, commit hashes)
- **One task, one chat:** Attach a compact Markdown context folder rather than running 500-message marathon threads.

---

## 5. Multi-Model Fallback Router (Groq Primary → Gemini Fallback)

Never tie uptime to one free-tier API key. Route latency-sensitive traffic to a fast primary provider and automatically fall back on HTTP `429`, `5xx`, or timeouts:

```ts
export async function generateWithFallback(
  runPrimary: () => Promise<string>,
  runFallback: () => Promise<string>
): Promise<string> {
  try {
    const out = await runPrimary() // e.g., Groq (fast inference, generous free tier)
    if (out.trim()) return out
  } catch (err) {
    console.warn('Primary model failed, switching to fallback:', err)
  }
  return runFallback() // e.g., Google Gemini API
}
```

*Note on reasoning models:* Models that emit internal reasoning tokens (such as `openai/gpt-oss-120b`) consume `max_tokens` during reasoning before emitting final `message.content`. Set `max_tokens >= 200` even for short health-check prompts (`"Reply OK"`), otherwise `content` returns empty.

---

## 6. Anti-Hallucination System-Prompt Rules

```text
- Answer strictly from the verified facts and tool outputs provided in this turn.
- If a price, date, policy, or stock status is not present, say you do not have that detail and route to a human.
- Never invent customer names, testimonials, URLs, or metrics.
- Keep responses concise, plain-English, and free of raw markdown formatting artifacts.
```
