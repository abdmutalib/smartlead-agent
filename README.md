# SmartLead Agent 🤖

> An AI-powered sales qualification agent built with the Botpress ADK. SmartLead engages website visitors in natural conversation, qualifies them using the BANT framework, books sales calls, and hands off qualified leads to your human sales team — all autonomously.

---

## What It Does

SmartLead replaces the cold, form-based lead capture experience with a warm, intelligent conversation. It asks the right questions at the right time, scores each lead behind the scenes, and takes action based on that score — no human required until the lead is ready.

**Full conversation flow:**

1. Visitor starts a chat
2. SmartLead engages naturally, asking qualifying questions one at a time
3. Once enough info is gathered, it scores the lead using BANT (Budget, Authority, Need, Timeline)
4. Based on the score:
   - **Hot lead (70+):** Offers available booking slots, confirms the call, logs the lead, and fires a full handoff brief to the sales team
   - **Warm lead (40–69):** Logs the lead, offers helpful resources, keeps the door open
   - **Cold lead (<40):** Logs the lead graciously, encourages them to return when ready
5. Every lead is saved to a Botpress Table regardless of score

---

## ADK Features Used

| Feature | Usage |
|---|---|
| `Autonomous.Tool` | 4 custom tools the AI calls during conversation |
| `Conversation` | Main conversation handler with full system prompt |
| `Table` | Persistent lead storage in Botpress Cloud |
| `agent.config.ts` | Agent config with model selection and integration dependencies |
| Webchat integration | Live chat channel for website embedding |

---

## Tools

### `scoreLead`
Calculates a BANT qualification score (0–100) based on the lead's budget, authority level, need strength, and timeline. Returns a score, grade (hot/warm/cold), summary, and a `readyForHandoff` boolean.

### `checkAvailability`
Generates available booking slots for the next 5 business days (two slots per day). Returns formatted slot labels and a ready-to-send booking message.

### `logLead`
Saves all lead data and qualification results to the `LeadsTable` in Botpress Cloud. Called for every lead regardless of score.

### `triggerHandoff`
Generates a complete sales rep brief in Markdown format including contact details, BANT score, booked slot, and key insights. Sends the handoff confirmation message to the lead.

---

## Project Structure

```
smartlead-agent/
├── src/
│   ├── conversations/
│   │   └── index.ts          # Main conversation handler
│   ├── tools/
│   │   ├── scoreLead.ts      # BANT scoring engine
│   │   ├── checkAvailability.ts  # Booking slot generator
│   │   ├── logLead.ts        # Lead persistence to Botpress Table
│   │   └── triggerHandoff.ts # Sales rep handoff + brief generator
│   └── tables/
│       └── leadsTable.ts     # Lead storage schema
├── agent.config.ts           # Agent configuration
└── package.json
```

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) v22+
- [Botpress account](https://sso.botpress.cloud)
- Botpress ADK CLI

### Install the ADK CLI

**macOS/Linux:**
```bash
curl -fsSL https://github.com/botpress/adk/releases/latest/download/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://github.com/botpress/adk/releases/latest/download/install.ps1 | iex
```

### Run Locally

```bash
# Clone the repo
git clone https://github.com/abdmutalib/smartlead-agent.git
cd smartlead-agent

# Install dependencies
npm install

# Link to your Botpress workspace
adk dev
```

In a second terminal:
```bash
adk chat
```

### Deploy to Botpress Cloud

```bash
adk deploy
```

---

## Example Conversation

```
👤 hey
🤖 Hi there! I'm SmartLead. What kind of business do you run, and what challenge are you looking to solve?

👤 I run a dental clinic and I'm struggling to respond to patient inquiries fast enough
🤖 That's a common pain point for busy clinics! Are you mainly dealing with new patient inquiries, appointment requests, or a mix of both?

👤 mostly new patient inquiries and appointment bookings
🤖 Got it. When it comes to solving this, do you have a rough monthly budget in mind for a tool like this?

👤 somewhere around 2-3k a month
🤖 That works well for what we offer. Are you the person who would make the final call on this, or would others need to be involved?

👤 yes its my clinic, I make the decisions
🤖 Perfect. How soon are you looking to get something in place — is this urgent or more exploratory at this stage?

👤 I need something within the next month
🤖 Great, that's very doable. Here are the next available slots for a quick 30-minute call:

  1. Monday March 23 at 10:00 AM UTC
  2. Monday March 23 at 2:00 PM UTC
  ...

👤 number 2
🤖 Could you share your name and email so I can confirm the booking?

👤 Dr. Sarah Chen, sarah@dentalclinic.com
🤖 You're all set, Dr. Chen! A member of our team will be in touch before your call on Monday March 23 at 2:00 PM UTC. Looking forward to connecting!
```

---

## Built With

- [Botpress ADK](https://botpress.com/docs/adk/introduction) — Agent Development Kit
- [Botpress Runtime](https://www.npmjs.com/package/@botpress/runtime) — TypeScript runtime
- [Zod](https://zod.dev) — Schema validation for tool inputs/outputs

---

## Author

Built for the Botpress ADK Competition by [Abdul Mutalib](https://github.com/abdmutalib).

> SmartLead is a real-world agent concept from [Revamp Agents](https://github.com/abdmutalib) — a startup helping small businesses deploy AI sales agents.