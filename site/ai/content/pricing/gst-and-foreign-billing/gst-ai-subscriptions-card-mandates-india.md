---
title: "GST and Card Mandates on AI Subscriptions in India: OIDAR, E-mandates and Failed Renewals"
description: "Who pays GST when you buy ChatGPT, Claude or Gemini from a foreign company, what the OIDAR rules say, how RBI's 2026 e-mandate framework controls recurring card debits, and why AI plan renewals fail."
slug: gst-ai-subscriptions-card-mandates-india
hub: ai
category: pricing
subcategory: gst-and-foreign-billing
tags: [gst, oidar, igst, e-mandate, rbi, recurring-payments, ai-pricing]
type: supporting
tldr: "When a foreign company sells an online service such as an AI subscription to an unregistered individual in India, the IGST Act makes the foreign supplier liable to pay the GST, so the price you see should already include it. GST-registered businesses usually pay it themselves under reverse charge and may claim credit. Recurring card payments follow RBI's Digital Payments E-mandate Framework, 2026: you approve the mandate once, the bank must notify you at least 24 hours before each debit, debits up to Rs 15,000 can run without extra authentication, and you can opt out of a single debit or cancel the mandate."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: true
sensitive: false
sources:
  - https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/documents/Integrated_Goods_And_Services_Tax_Act,_2017_27-March-2020.html
  - https://www.gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/51_GST_Flyer_Chapter42.pdf
  - https://www.gstcouncil.gov.in/sites/default/files/2024-04/finance_act_of_2023.pdf
  - https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=13374
  - https://help.openai.com/en/articles/20001631-chatgpt-go-india-trial-renewals-and-continuation-offers
  - https://claude.com/pricing
---

Two questions come up every time an Indian user buys an AI plan from a foreign company. "Will I pay GST on top of this price?" and "Why did my renewal fail when my card has money?" Both have clear answers in Indian law and RBI rules. This post explains them in plain words.

It belongs to the pricing category. For the plan prices themselves, see [AI subscription prices in India](../plan-prices-india-vs-world/ai-subscription-prices-india.md), and for the broader picture, the pillar [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md).

> [!WARNING]
> **Not tax advice**
>
> This post explains published rules in plain words. It is not tax or legal advice. If you run a business, claim input tax credit or receive a notice, talk to a chartered accountant. Last checked: 11 December 2026.

## Part 1: GST on foreign AI subscriptions

### What OIDAR means

GST law has a category called **OIDAR**: online information and database access or retrieval services. In simple words, these are digital services delivered over the internet with little human involvement. Cloud software, streaming, online storage and AI chat subscriptions fall into this group.

### Who pays the GST

The IGST Act, 2017 handles OIDAR services supplied from outside India. The key rule is in section 14:

- When a supplier located outside India provides OIDAR services to a **non-taxable online recipient** in India, the **foreign supplier** is liable to pay IGST.
- A non-taxable online recipient is, broadly, an **unregistered person** receiving OIDAR services in India. The Finance Act, 2023 widened this definition from 1 October 2023 to cover any unregistered person, not only those using the service for non-business purposes. [LIKELY; confirm the amended section 2(16) text]

So if you are an ordinary individual without a GSTIN, the foreign company should register in India for GST and charge GST in its price. You do not pay GST separately to the government.

### What if you are GST-registered?

If you hold a GSTIN and buy the service for your business, the rules shift. Under reverse charge, the registered recipient in India usually pays the GST and can claim input tax credit, subject to normal conditions. That is why business plans ask for a GSTIN and give a tax invoice.

| You are | Who pays the GST | What you should see |
| --- | --- | --- |
| An individual, not GST-registered | The foreign supplier | A price that includes GST, or GST shown on the receipt |
| A GST-registered business buying for business | Usually you, under reverse charge | An invoice without GST, which you then account for |

### What this means at checkout

- **Rupee prices.** Providers that bill in rupees, such as ChatGPT and Claude in India, show prices that include GST for individual users.
- **Dollar prices.** Some tools still bill in US dollars. The receipt may show tax separately. Read it before you assume you were charged twice.
- **No double GST.** If a foreign provider charges GST in its price, you do not owe GST again for personal use.

## Part 2: the bank's foreign currency markup

GST is one cost. The bank's **foreign currency markup** is another, and it only applies when the merchant charges in a foreign currency.

When your card pays in dollars, most Indian banks add a markup on the converted amount, often in the range of 2 to 3.5 percent, plus GST on that fee. [LIKELY; check your card's schedule of charges]

On a US$20 plan, a 3.5 percent markup is roughly Rs 60 a month, or about Rs 700 a year. Paying in rupees removes it completely. This is one practical reason to prefer providers that bill in rupees.

## Part 3: RBI's e-mandate rules for recurring payments

Every AI subscription is a recurring payment. In India, recurring payments on cards, UPI and prepaid instruments follow RBI's **Digital Payments – E-mandate Framework, 2026**, dated 21 April 2026. Its main rules for you as a customer:

| Rule | What the framework says |
| --- | --- |
| Registering the mandate | You approve the mandate once, with an additional factor of authentication such as an OTP |
| Limit without extra authentication | "All recurring transactions may be authorised without AFA up to Rs 15,000 per transaction" |
| Higher limit categories | Insurance premiums, mutual fund subscriptions and credit card bill payments may go up to Rs 1,00,000 without AFA |
| Notice before each debit | The issuer must notify you at least 24 hours before the actual charge or debit |
| Opting out | You get a facility to opt out of a particular transaction or the whole mandate |
| Changing or withdrawing | You can modify the validity period or withdraw the mandate |

An AI plan is an ordinary recurring transaction, so the Rs 15,000 limit applies. Every main AI plan sits well below it. Only the top plans, such as Claude Max at about Rs 23,999 a month, cross it. For those, each debit needs fresh authentication.

```mermaid
flowchart LR
  A[You subscribe and approve mandate with OTP] --> B[Bank stores the e-mandate]
  B --> C[At least 24 hours before renewal: pre-debit notice]
  C --> D{You opt out?}
  D -- no --> E[Debit runs; up to Rs 15,000 without OTP]
  D -- yes --> F[Debit skipped]
```

## Why AI plan renewals fail

If your AI plan renewal fails even though your account has money, the cause is usually one of these:

1. **No mandate was created.** Some cards or banks do not support e-mandates for international merchants, and the first payment went through as a one-off charge.
2. **The mandate expired or was capped.** Mandates have a validity period and a maximum amount. A price rise above the cap stops the debit.
3. **International transactions are off.** For dollar-billed services, your card must have international online use turned on.
4. **The debit crossed Rs 15,000.** Higher-tier plans need you to approve each debit.
5. **You missed the pre-debit notice.** Some banks ask you to confirm via a link; if you ignore it, the debit may not run.

### How to fix a failed renewal

- Open your bank app's **mandates** or **standing instructions** section and check the AI provider's entry.
- Re-add the card in the provider's billing page, which creates a new mandate.
- Try UPI AutoPay if the provider supports it.
- For dollar-billed services, check that international online transactions are enabled.

## How to cancel safely

Cancel in two places:

1. **In the provider's account settings.** This stops future renewals and keeps your access until the end of the paid period.
2. **In your bank app.** Cancel the e-mandate too. This prevents a debit if the provider's cancellation did not go through.

Keep the cancellation confirmation email until the next billing date has passed.

## Free trials and the renewal trap

Many AI offers in India, such as the ChatGPT Go free year and the Jio Google AI Pro offer, start with a mandate on your card or UPI. When the free period ends, the plan renews at the normal price unless you cancel. OpenAI's help centre, for example, says each free Go year ends on the date shown in your subscription.

The pre-debit notice gives you at least 24 hours of warning. Do not rely on it alone. Put your own reminder a week before the end date.

## Frequently asked questions

### Do I pay GST twice on ChatGPT Plus?

No. For an individual user, the foreign supplier is liable for the GST on OIDAR services, and a rupee price normally already includes it.

### Can I claim GST credit on my AI subscription?

Only if you are GST-registered and buy it for your business with a proper invoice. Ask for a business plan or an invoice that shows your GSTIN, and confirm with your accountant.

### Why did my bank charge extra on a dollar plan?

That is the foreign currency markup, usually 2 to 3.5 percent plus GST on the fee. Rupee billing avoids it.

### Can I stop one renewal without cancelling the plan?

RBI's framework gives you the right to opt out of a particular transaction. In practice, cancelling and resubscribing in the provider's settings is often simpler.

## Related

- [AI subscription prices in India](../plan-prices-india-vs-world/ai-subscription-prices-india.md)
- [AI API and token costs in India](../api-and-token-costs/ai-api-token-costs-india.md)
- [Free AI for students in India](../student-and-team-plans/free-ai-for-students-india.md)
- Pillar: [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md)
