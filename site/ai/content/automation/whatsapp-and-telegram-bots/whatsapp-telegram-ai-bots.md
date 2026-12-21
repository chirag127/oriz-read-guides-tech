---
title: "WhatsApp and Telegram AI Bots: APIs, Rules and Costs in India"
description: "How to build an AI chatbot on Telegram and the official WhatsApp Business Platform: setup, webhooks and polling, per-message WhatsApp pricing, the 24-hour window, templates, safe AI replies and DPDP rules."
slug: whatsapp-telegram-ai-bots
hub: ai
category: automation
subcategory: whatsapp-and-telegram-bots
tags: [whatsapp-bot, telegram-bot, whatsapp-cloud-api, chatbots, automation, n8n, webhooks]
type: supporting
tldr: "Telegram bots are free: create one with BotFather, then poll for updates or set an HTTPS webhook on port 443, 80, 88 or 8443. WhatsApp business bots should use Meta's official WhatsApp Business Platform (Cloud API). It charges per message by category and country; replies inside the 24-hour window after a customer writes are free service messages, while conversations you start need pre-approved paid templates. Unofficial WhatsApp libraries break the terms and risk a ban. For AI replies, pick an intent from a fixed list, look up real data, let the model only phrase the answer, and always offer a human."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://core.telegram.org/bots/api
  - https://core.telegram.org/bots/api#setwebhook
  - https://core.telegram.org/bots/features#botfather
  - https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing
  - https://developers.facebook.com/docs/whatsapp/cloud-api
  - https://developers.facebook.com/docs/whatsapp/message-templates
  - https://whatsappbusiness.com/products/platform-pricing/
  - https://www.whatsapp.com/legal/business-policy/
  - https://www.meity.gov.in/data-protection-framework
---

In India, customers do not fill in contact forms. They send a WhatsApp message. Schools send fee reminders on WhatsApp, clinics confirm appointments on it and shops share catalogues through it. Telegram is smaller but popular with communities, coaching classes and tech groups.

A bot that answers the routine questions on these apps can save a small business hours a day. Adding AI lets it understand messy, mixed-language messages such as "bhaiya mera parcel kab tak aayega". This post explains how to build one properly. It belongs to the pillar guide [AI automation and workflows](../zapier-and-make/ai-automation-workflows-guide.md).

## Telegram vs WhatsApp at a glance

| | Telegram Bot API | WhatsApp Business Platform (Cloud API) |
| --- | --- | --- |
| Cost to run | Free | Per message for templates; service replies in the 24-hour window are free |
| Setup | Minutes with BotFather | Meta Business account, phone number, app setup, business verification for higher limits |
| Receiving messages | Polling or webhook | Webhook only (public HTTPS URL) |
| Starting a conversation | Only after the user starts the bot | Only with an approved template message |
| Rich features | Inline keyboards, commands, files, groups | Buttons, lists, catalogues, media, flows |
| Audience in India | Communities, students, tech users | Almost everyone |

## Building a Telegram bot

### Step 1: create the bot

Open Telegram, message **@BotFather**, send `/newbot`, pick a name and a username ending in `bot`. BotFather gives you a **token**. Treat it like a password. Anyone with the token controls your bot.

### Step 2: choose polling or webhook

- **Polling** (`getUpdates`): your program asks Telegram for new messages every few seconds. It needs no public URL, so it works on a home PC behind a router. This is the easiest start.
- **Webhook** (`setWebhook`): Telegram sends each update to your HTTPS URL. Telegram's documentation says the URL must use port 443, 80, 88 or 8443. It is more efficient and suits servers.

You cannot use both at once. If a webhook is set, polling returns an error until you delete the webhook.

### Step 3: reply

Your program reads the message text and chat ID, decides on a reply, and calls `sendMessage`. With n8n, the Telegram Trigger and Telegram nodes do this without code. See [Self-host n8n on Windows without Docker](../n8n/self-host-n8n-windows.md).

## Building a WhatsApp bot the official way

### Why official matters

There are open-source libraries that control a normal WhatsApp or WhatsApp Business app account by pretending to be WhatsApp Web. They are tempting because they are free and quick. They also break WhatsApp's terms, and numbers using them can be banned without warning. For a business, losing the number customers know is a serious cost. Use the **WhatsApp Business Platform** through Meta's Cloud API, directly or through a Meta business partner.

### The setup steps

1. Create a Meta Business account and a developer app with the WhatsApp product.
2. Add a phone number that is not already active on the WhatsApp app (or migrate one).
3. Set a **webhook URL** (public HTTPS) to receive incoming messages and status updates.
4. Create **message templates** for anything you will send outside the 24-hour window, and submit them for approval.
5. Complete business verification to raise your messaging limits.

For a home server, a tunnel such as Cloudflare Tunnel gives you a public HTTPS webhook URL without opening router ports.

### How WhatsApp pricing works

Meta's pricing documentation, on the check date, describes **per-message** pricing:

- Each delivered template message is charged by its **category**: marketing, utility or authentication.
- The rate depends on the **recipient's country code**. India has its own rate card, and Meta has introduced local billing for India.
- **Service messages**, meaning free-form replies within 24 hours after the customer's last message, are free.
- Utility templates sent inside an open customer service window are also treated favourably; check Meta's current page for the exact rule.

Business partners publish India rates in rupees, often with their own platform fee on top. Secondary summaries in 2026 put Indian utility and authentication messages at a small fraction of a rupee each, with marketing higher. Use Meta's official rate card for budgeting.

```mermaid
flowchart TB
  A[Customer sends a message] --> W[24-hour customer service window opens]
  W --> R[Your replies in the window: service messages, free]
  W --> X[Window closes 24 hours after the customer's last message]
  X --> T[To message again: send an approved template, charged by category]
  T --> A
```

### What this means for a bot

- Design the bot to answer **when the customer writes**. Those replies cost nothing.
- Use paid templates only for messages customers want: order confirmations, delivery updates, appointment reminders.
- Get clear **opt-in** before sending templates. WhatsApp's business policy requires it, and spammy marketing gets numbers rated down or blocked.

## Adding AI safely

The naive bot sends every message to a model and sends the model's reply back. That fails in predictable ways: the model invents a delivery date, promises a refund, or gets talked into saying something rude.

A safer design has four steps.

1. **Detect the intent from a fixed list.** For a shop: `order_status`, `price`, `timings`, `return_request`, `talk_to_human`, `other`. Ask the model for JSON with one of these values. See [Structured output and JSON from LLMs](../../prompts/structured-output-and-json/llm-structured-output-json.md).
2. **Fetch real data with code.** For `order_status`, look up the order by phone number in your database or sheet.
3. **Let the model phrase the reply** using only the fetched facts, in the customer's language and tone. Tell it not to add facts.
4. **Validate before sending.** Check the reply length and that any numbers in it match the data. For `return_request`, send to a person.

```mermaid
flowchart LR
  M[Incoming message] --> I[AI picks intent from a fixed list]
  I --> D[Code fetches real data]
  D --> P[AI writes reply from that data only]
  P --> V{Checks pass?}
  V -- yes --> S[Send reply]
  V -- no --> H[Hand over to a person]
```

### Indian-language messages

Customers write in Hinglish, in Devanagari, in Tamil script or in a mix. Modern models understand these well. Two tips:

- Reply in the language the customer used. Most models can detect it reliably; a browser or library language detector can confirm.
- For fixed facts (prices, timings, policies), keep approved translations in your data instead of letting the model translate each time.

The [Indian-language AI guide](../../indian-language-ai/bhashini-and-government-ai/indian-language-ai-bhashini-sarvam-guide.md) covers quality by language.

## Privacy and the DPDP Act

A bot collects phone numbers, names and order details. Under India's Digital Personal Data Protection Act, 2023, businesses processing such data have duties around notice, consent, purpose and security.

- Tell customers that an automated assistant answers first, and how to reach a person.
- Send the model only what it needs. The intent step needs the message text, not the phone number.
- Mask or remove Aadhaar, PAN, card and bank details if customers paste them. Tell customers not to share them.
- Do not use a free AI API tier that may use inputs for training for customer messages. Check the provider's terms.
- Keep logs short-lived and protected.

## Costs for a small business

| Item | Typical cost |
| --- | --- |
| Telegram bot | Free |
| WhatsApp service replies within 24 hours | Free |
| WhatsApp templates (confirmations, reminders) | Per message, by category, from Meta's India rate card |
| Hosting | Rs 0 on a home PC with n8n; a small VM if you need 24x7 uptime |
| AI calls | Often within a free tier for low volumes; small models cost little per short message |

## Frequently asked questions

### Can I make a WhatsApp bot for free?

The software can be free, and replies inside the 24-hour customer window are free on the official platform. Sending template messages costs money per message. Business partners may also charge platform fees.

### Can my bot message customers first?

On WhatsApp, only with an approved template and the customer's opt-in. On Telegram, a bot can message a user only after that user has started the bot.

### Do I need a public server for a Telegram bot?

No. Polling works from any computer with internet access. Webhooks need a public HTTPS URL on an allowed port.

### Will the AI give wrong answers to customers?

It can if it is allowed to answer from memory. Make it choose an intent, fetch facts with code, and phrase only those facts. Send money and complaints to a person.

## Related

- Pillar: [AI automation and workflows: the complete guide](../zapier-and-make/ai-automation-workflows-guide.md)
- [Self-host n8n on Windows without Docker](../n8n/self-host-n8n-windows.md)
- [Zapier vs Make vs n8n](../zapier-and-make/zapier-vs-make-vs-n8n.md)
- [Structured output and JSON from LLMs](../../prompts/structured-output-and-json/llm-structured-output-json.md)
