# Portfolio content update

Base: `putrataufik/portfolio`, branch `main`, `src/data/projects.ts` blob `6fe2871ea3254b6daad4f4e69e8b02f4ce955c88`. The uploaded copy matched this blob after CRLF normalization.

## Changes
- OpLearning: clarify multi-tenant SaaS positioning and normalize role and infrastructure naming; keep development status.
- Galesong Dashboard: clarify frontend contribution; remove unsupported absolute data-access guarantee.
- Vehicle Service App: clarify frontend contribution and workshop workflow.
- Chatbot SOP: explain REPL and sub-queries; remove unverified 80% claim from project-card copy and avoid fixed model-version claims in stack metadata.
- PetGuardian: distinguish Roboflow skin checks and Gemini care information; replace unverified fallback claim with separate AI endpoints; add veterinary caveat.
- Catat Uangku: distinguish transcribed text from raw audio, describe JSON/category validation and budget calculation.
- UCM Portal: use team voice and Full Stack Developer role based on owner's clarification; describe approved activity search.

## Source references
- https://github.com/putrataufik/portfolio/blob/main/src/data/projects.ts
- https://github.com/putrataufik/chatbot-sop-backend/tree/main/src/modules/rlm
- https://github.com/putrataufik/chatbot-sop-backend/blob/main/src/modules/chat/chat.service.ts
- https://github.com/putrataufik/backend-petguardian/tree/main/src/controllers
- https://github.com/putrataufik/be-catat-uangku/tree/main/src/controllers
- https://github.com/putrataufik/be-catat-uangku/blob/main/src/utils/updateBudgetUsage.js
- https://github.com/putrataufik/backendUcmPortal

## Limitations / review before merge
- Selected source files were inspected, not a full security or authorship audit. OpLearning and Galesong application repositories were not inspected. Catat Uangku Flutter and UCM frontend were not inspected.
- Existing visual components (including any hardcoded research metrics in Compare.astro), screenshots, and layout remain unchanged. Verify the 80% research result and any existing demo metrics separately.
- My Contributions, Results, and Architecture sections are not added in this content-only revision; specific personal contributions need confirmation.
- Screenshot caption admin-schedule-m and brand name Biznet Geo S3 left unchanged pending verification.
- Strict TypeScript check of projects.ts passed against the repository's Localized type and pick signature. Full Astro build was not run: the execution environment could not clone GitHub or install dependencies.
