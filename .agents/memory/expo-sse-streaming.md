---
name: Expo SSE streaming pattern
description: How to correctly implement SSE streaming from Express to Expo mobile using expo/fetch
---

## Pattern

Use `import { fetch } from 'expo/fetch'` (not native fetch) for SSE streaming on mobile — it supports `getReader()` on all platforms.

## Error handling (critical)

Do NOT wrap the entire SSE parse + error-check in one try/catch — it swallows intentional throws:

**BAD:**
```ts
try {
  const data = JSON.parse(line.slice(6));
  if (data.error) throw new Error(data.error); // swallowed!
} catch {}
```

**GOOD:**
```ts
let data = null;
try {
  data = JSON.parse(line.slice(6));
} catch { continue; } // only swallow JSON parse errors

if (data?.error) throw new Error(data.error); // propagates correctly
```

**Why:** The inner catch must only guard JSON.parse, not the error check. Otherwise server-sent error events never surface to UI state.

**How to apply:** Any time SSE streaming is implemented in an Expo app talking to an Express backend.
