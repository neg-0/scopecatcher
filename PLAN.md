# ScopeCatcher™ MVP Implementation Plan

## 1. Acceptance Criteria
- [ ] WhatsApp Webhook (`/api/whatsapp`) receives incoming messages.
- [ ] AI Logic extracts: `work_description`, `labor_hours`, `material_costs`, `total_estimate`.
- [ ] Signature Link service generates a unique URL for approval.
- [ ] Mobile-responsive signing page for GCs.
- [ ] basic GTM.md with launch strategy.
- [ ] Repository pushed to GitHub.

## 2. Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS
- **AI:** OpenAI (GPT-4o) / Gemini 1.5 Pro
- **Persistence:** Simple JSON-based store (for MVP speed)
- **API:** Twilio-compatible webhook interface

## 3. Decomposed Tasks
1. **Setup Shared Types:** Define the `ChangeOrder` and `LineItem` interfaces.
2. **Implement AI Extraction:** Create a service that takes a string/transcript and returns structured JSON.
3. **WhatsApp Webhook:** Build the POST route that triggers the extraction and saves the draft.
4. **GC Signature Route:** Build the dynamic route for signing.
5. **Dashboard:** Simple list of orders.
6. **Documentation:** GTM.md and README.md.
