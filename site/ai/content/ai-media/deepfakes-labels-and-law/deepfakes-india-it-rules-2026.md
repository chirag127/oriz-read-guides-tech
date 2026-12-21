---
title: "Deepfakes in India: Labels, the 2026 IT Rules and What to Do if You Are Targeted"
description: "What the February 2026 IT Rules amendment says about synthetically generated information, how platforms must label and remove deepfakes, how to spot and report a fake, and how India compares with the EU and US."
slug: deepfakes-india-it-rules-2026
hub: ai
category: ai-media
subcategory: deepfakes-labels-and-law
tags: [deepfakes, it-rules-2026, synthetically-generated-information, meity, cybercrime, c2pa, voice-cloning-scams]
type: supporting
tldr: "MeitY notified the IT Rules amendment on 10 February 2026 and it came into force on 20 February 2026. It defines synthetically generated information, requires platforms to label it prominently and attach hard-to-remove metadata where feasible, and requires large platforms to ask users whether uploads are synthetic. Reported takedown deadlines are 3 hours after a court order or government notice and 2 hours for non-consensual intimate imagery. If you are targeted, save evidence, report on the platform, file a complaint at cybercrime.gov.in or call 1930, and do not pay anyone who threatens you."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: true
sensitive: false
sources:
  - https://www.meity.gov.in/static/uploads/2026/02/49d4c4b42fc2d3dce00e0fdcf7ed1389.pdf
  - https://www.meity.gov.in/static/uploads/2026/02/f55fe52418b03f58b0669f6a8bc03b6d.pdf
  - https://www.dsci.in/resource/content/it-amendment-rules-2026
  - https://cybercrime.gov.in/
  - https://stopncii.org/
  - https://c2pa.org/
  - https://artificialintelligenceact.eu/article/50/
  - https://www.congress.gov/bill/119th-congress/senate-bill/146
---

> [!WARNING]
> **Not legal advice**
>
> This post explains published rules in plain words. It is not legal advice. Laws, rules and court decisions change. If you face a threat, a legal notice or a deadline, talk to a lawyer or the police. Last checked: 11 December 2026.

A deepfake is fake media made with AI to look real: a video of a politician saying something they never said, a voice note from a "relative" asking for money, or an intimate image of a person who never posed for it. In India, deepfakes became a national issue after fake videos of film actors spread widely in late 2023. The government answered with a series of advisories and, in February 2026, with an amendment to the IT Rules.

This post explains what the rules say, what they mean for ordinary users and creators, and what to do if you are targeted. It belongs to the pillar guide [AI images, video and voice](../image-generation/ai-images-video-voice-guide.md). Detailed legal analysis for platforms belongs in the Government and law hub.

## The 2026 amendment in one table

The Ministry of Electronics and Information Technology (MeitY) notified the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Amendment Rules, 2026 on 10 February 2026, as G.S.R. 120(E). They came into force on 20 February 2026. MeitY published the rules and an FAQ.

| Topic | What changed (as summarised by MeitY's FAQ and legal commentaries) |
| --- | --- |
| Definition | "Synthetically generated information" covers content created or altered by computer tools in a way that appears real or authentic |
| Labels | Platforms that let users create or share such content must label it prominently |
| Metadata | Where technically feasible, synthetic content should carry metadata or a unique identifier that is hard to remove |
| User declaration | Significant social media intermediaries must ask users to declare whether an upload is synthetic, and use reasonable checks |
| Takedown speed | Reported as 3 hours after a court order or a reasoned government notice, down from 36 hours |
| Intimate imagery | Reported as 2 hours for non-consensual intimate content, down from 24 hours |
| Grievances | Reported shorter windows for resolving user complaints |

Times in the last three rows come from legal commentaries summarising the rules. Read the gazette text for exact wording before you rely on a deadline.

## What it means for you as a user

You are not the main target of these rules. They put duties on **intermediaries**: social media platforms, messaging services, hosting sites and AI tools that let people create or share content. But they affect you in three ways.

1. **You will see more labels.** Expect "AI-generated" or similar tags on posts, reels and images. A missing label does not prove a post is real.
2. **Uploads may ask you a question.** Big platforms may ask whether your post contains AI-made or altered content. Answer honestly. A false declaration can get your post removed or your account restricted.
3. **Complaints should move faster.** If a deepfake of you appears, the platform is under a much shorter clock once the right complaint or order reaches it.

## What it means for creators and small businesses

- **Label AI content.** If you post AI images, AI voice-overs or AI video, say so in the post. Keep the C2PA Content Credentials that tools such as ChatGPT and Google add, rather than stripping them.
- **Do not fake real people.** Using a real person's face or voice without consent can break platform rules, the IT Act, criminal law on impersonation and defamation, and personality rights that Indian courts have protected.
- **Keep your source files.** If someone claims your real video is a fake, the original files and their metadata help you.

## How to spot a deepfake

Detection by eye is getting harder. Use these checks together, not alone.

- **Source first.** Who posted it first? A verified news outlet, the person's own account, or a forward with no origin?
- **Context.** Does the claim fit what you already know? Extraordinary claims during elections, riots or market swings deserve extra doubt.
- **Reverse search.** Search for key frames with a reverse image search. Many fakes reuse real footage.
- **Content Credentials.** Check whether the file has C2PA data with a reader tool.
- **Audio clues.** Cloned voices can sound flat, oddly paced, or too clean for a phone call.
- **Visual clues.** Mismatched lighting, odd teeth or earrings, warped backgrounds and lips that do not match sounds. Good fakes may have none of these.

```mermaid
flowchart TB
  A[You receive a shocking video or voice note] --> B{Do you know the original source?}
  B -- no --> C[Do not forward. Search for the claim in trusted news]
  B -- yes --> D{Does the source confirm it?}
  D -- no --> C
  D -- yes --> E[Probably real. Still check the date]
  C --> F{Is it asking for money or urgent action?}
  F -- yes --> G[Stop. Call the person on a known number. Report at 1930]
  F -- no --> H[Report it on the platform if it is harmful]
```

## Voice-cloning scams

The most common deepfake harm for ordinary Indian families is not a video. It is a phone call or voice note that sounds like a son, daughter or friend in trouble, asking for urgent money by UPI.

- Agree a family code word for real emergencies.
- If a call asks for money, hang up and call back on the number you have saved.
- Never share OTPs or approve a UPI collect request because a voice told you to.
- Report fraud quickly on the national cybercrime helpline **1930** or at cybercrime.gov.in. Speed matters for freezing money.

## If you are targeted

> [!WARNING]
> **If intimate images are involved**
>
> Do not pay anyone who threatens to share fake or real intimate images. Payment rarely ends the threat. Report it. Adults can use StopNCII.org to create hashes of images so that participating platforms can block them, without uploading the images themselves.

1. **Save evidence.** Take screenshots showing the content, the account name, the URL, the date and time. Save links. Do not forward the content to others.
2. **Report on the platform.** Use the platform's reporting tool for impersonation, non-consensual intimate imagery or manipulated media. Note any complaint number.
3. **Complain to the platform's grievance officer.** Indian rules require significant platforms to have one, with contact details on their site.
4. **File a cybercrime complaint.** Use cybercrime.gov.in, which has a category for women and child related crimes, or call 1930. You can also go to your local police station.
5. **Get support.** Tell someone you trust. If you are a student, your institution may have a grievance or support cell.
6. **Consider legal help.** For serious harm, a lawyer can seek court orders, including against unknown accounts.

## India compared with the EU and US

| | India | European Union | United States |
| --- | --- | --- | --- |
| Main instrument | IT Rules amendment, 2026, under the IT Act, 2000 | AI Act transparency rules (Article 50) and the Digital Services Act | No single federal deepfake law; the TAKE IT DOWN Act covers non-consensual intimate images; many state laws |
| Who must label | Platforms and tools that create or carry synthetic content | Deployers of deepfakes must disclose; providers must mark AI output in a machine-readable way | Varies by state and platform policy |
| Takedown speed | Hours, after an order or notice (as reported) | Notice and action under the DSA | 48 hours under the TAKE IT DOWN Act for covered intimate images |

The direction is the same everywhere: label synthetic content, remove harmful fakes quickly, and protect intimate privacy. The details and the speed differ.

## Frequently asked questions

### Is making a deepfake illegal in India?

Making AI media is not illegal in itself. Using it to impersonate, defraud, defame, harass or share intimate images without consent can break several laws, including the IT Act and criminal law. Platforms must also act against unlawful synthetic content under the IT Rules.

### Do I have to label every AI-edited photo?

The labelling duty in the rules falls mainly on platforms and tools. Good practice for creators is to label anything that could make a viewer believe something false, such as a realistic AI photo or voice. A simple brightness filter is not what the rules target.

### How do I report a deepfake of myself?

Report on the platform, write to its grievance officer, and file a complaint at cybercrime.gov.in or by calling 1930. Keep screenshots and links as evidence.

### Can detection tools tell me for sure that a video is fake?

No. Detection tools give probabilities and can be wrong both ways. Use them as one signal alongside source checks and context.

## Related

- Pillar: [AI images, video and voice: the complete guide for India](../image-generation/ai-images-video-voice-guide.md)
- [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md): privacy settings for your chats
- [Fact-checking AI answers](../../prompts/fact-checking-and-hallucinations/ai-hallucinations-fact-checking.md)
