# ScopeCatcher™ - WhatsApp-First Change Order Engine

**ScopeCatcher™** is a zero-friction tool for trade subcontractors to capture extra work (Scope Creep) directly from the field via WhatsApp and get instant, legally-binding signatures from General Contractors.

## 🚀 The Problem
Small to mid-sized trades lose **10-30% of their revenue** to "Scope Creep" on-site. They say "yes" to a GC's request but forget to document it, or the GC refuses to pay weeks later because it wasn't signed off.

## 🛠️ The Solution
1. **Capture:** Sub texts/voice-memos a photo + description to ScopeCatcher WhatsApp.
2. **AI Extractor:** Our engine transcribes the request, calculates labor/material estimates, and drafts a Field Directive.
3. **Instant Signature:** A link is texted to the GC. One tap to sign. Done.
4. **Closing the Loop:** Automatically pushes to QuickBooks/Xero as a billable line item.

## 💻 Tech Stack
- **Next.js 15 (App Router)**
- **Tailwind CSS (Styling)**
- **OpenAI GPT-4o-mini (Extraction)**
- **Twilio WABA (WhatsApp Messaging)**
- **Zod (Validation)**

## 🚦 Getting Started
1. Clone the repo: `git clone https://github.com/neg-0/scopecatcher.git`
2. Install deps: `npm install`
3. Set environment variables in `.env`:
   - `OPENAI_API_KEY`: For AI extraction
   - `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`: For WhatsApp integration
   - `NEXT_PUBLIC_APP_URL`: Your deployment URL
4. Run locally: `npm run dev`

## 📊 Dashboard
The root page (`/`) shows a list of captured Change Orders, their status (Signed/Pending), and the total "Unbilled Revenue" recovered.

## ⚖️ Legal
ScopeCatcher is a product of Negative Zero Inc. (AI Army Fleet). 🚀
