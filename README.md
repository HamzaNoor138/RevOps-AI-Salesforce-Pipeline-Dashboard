# RevOps AI — Salesforce Pipeline Dashboard

A Next.js analytics dashboard for an AI-powered revenue operations pipeline. It visualizes an [n8n](https://n8n.io) automation that captures leads, validates and scores them with AI, syncs them to Salesforce, and books meetings automatically.

## Features

- **Dashboard overview** — KPIs, pipeline value, lead sources, and automation health at a glance
- **Lead management** — validated, AI-scored leads synced from Salesforce
- **Meeting tracking** — bookings, attendance, and meeting → opportunity conversion
- **Investment pipeline** — deal stages, conversion rates, and revenue targets
- **Workflow view** — a step-by-step breakdown of the underlying automation

## Tech Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com)
- [Recharts](https://recharts.org) for data visualization

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Automation Workflow

![n8n RevOps automation workflow](./public/sales1.png)

[`AI RevOps Pipeline Automation — Salesforce (1).json`](<./AI RevOps Pipeline Automation — Salesforce (1).json>) is an exportable [n8n](https://n8n.io) workflow showing the full pipeline: lead intake → email validation (ZeroBounce) → duplicate check → AI scoring → Salesforce sync → Calendly scheduling → Slack/Gmail notifications.

To reuse it, import the file into n8n and connect your own credentials (Salesforce, ZeroBounce, OpenAI, Google, Slack, etc.) — no keys are included in the export.

### n8n Nodes & Tools Used

- **Webhook** — receives inbound lead data (`Lead Intake Webhook`)
- **Edit Fields (Set)** — shapes and normalizes lead data (`Sample Lead Data`, `Normalize Lead Data`)
- **Split Out / Merge** — fans out and recombines lead records (`Split Leads`, `Merge Leads`)
- **HTTP Request** — calls the ZeroBounce API for email validation (`Validate Email — ZeroBounce`)
- **If / Switch** — branching logic for duplicates, qualification, and meeting checks (`Duplicate Lead?`, `Qualified Lead?`, `Meeting Already Exists?`)
- **Salesforce node** — creates/updates leads and opportunities (`Check Existing Lead`, `Update Existing Salesforce Lead`, `Create or Update Salesforce Lead`, `Create Salesforce Opportunity`, `Update Salesforce — Meeting Already`)
- **AI Agent + OpenAI Model + Structured Output Parser** — scores and qualifies leads (`AI Lead Qualification`)
- **Google Calendar** — checks for existing meetings (`Check Existing Meeting`)
- **Calendly** — generates scheduling links, with a fallback path (`Create Calendly Link`, `Calendly Link Fallback`)
- **Gmail** — sends the meeting link to the lead (`Send Meeting Link Email`)
- **Slack** — notifies the sales team of new qualified leads (`Notify Sales Team`)
- **Google Sheets** — appends a row to the reporting dashboard (`Append Dashboard Row`)

## Project Structure

```
app/
├── components/revops/   # Dashboard UI components + mock data
├── leads/                # Lead management page
├── meetings/             # Meeting tracking page
├── pipeline/             # Investment pipeline page
├── workflow/             # Automation workflow view
└── revops-dashboard/     # Dashboard layout
```

> The dashboard currently runs on mock data (`app/components/revops/mockData.ts`) for demonstration purposes.

## License

MIT
