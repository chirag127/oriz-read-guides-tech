---
title: "ChatGPT Privacy Settings: Training, Temporary Chat, Memory and Deleting Chats"
description: "Which ChatGPT settings control whether your chats train OpenAI models, how Temporary Chat and memory work, how long deleted chats are kept, and what never to paste, with India-specific advice."
slug: chatgpt-privacy-settings-india
hub: ai
category: assistants
subcategory: chatgpt
tags: [chatgpt, privacy, temporary-chat, memory, data-controls, dpdp]
type: supporting
tldr: "Turn off 'Improve the model for everyone' under Settings, Data controls if you do not want saved chats used for training. Use Temporary Chat for one-off sensitive questions: OpenAI says it does not appear in history, does not create or update memories and is not used to improve models while it stays temporary, though a copy may be kept for up to 30 days for safety. Review memory under Personalization. Deleted chats are scheduled for permanent deletion within 30 days unless OpenAI must keep them longer for security or legal reasons. None of this makes it safe to paste Aadhaar, card numbers, passwords or OTPs."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://help.openai.com/en/articles/8914046-temporary-chat-in-chatgpt
  - https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt
  - https://help.openai.com/en/articles/7039943-how-openai-handles-data-in-consumer-services
  - https://help.openai.com/en/articles/8809935-deleting-and-archiving-chats-in-chatgpt
  - https://help.openai.com/en/articles/8983778-chat-and-file-retention-policies-in-chatgpt
  - https://openai.com/policies/privacy-policy/
  - https://www.meity.gov.in/data-protection-framework
---

ChatGPT is the AI assistant most people in India try first. Many of them use it for homework, office emails, résumé help and health questions without ever opening the settings page. That is a mistake. A few switches decide whether your chats help train future models, whether ChatGPT remembers personal details about you, and how long your conversations stay on OpenAI's servers.

This post walks through each setting in plain words. It belongs to the pillar guide [AI assistants in India](../comparisons/ai-assistants-india-guide.md), which compares ChatGPT with Gemini, Claude and Perplexity.

> [!NOTE]
> **Labels change**
>
> OpenAI renames menus from time to time, and labels can differ by account, app and plan. The names below were checked against OpenAI's help centre on 11 December 2026. If you cannot find a switch, search the settings page for the key word, such as "improve" or "memory".

## The four controls that matter

| Control | Where to find it | What it changes |
| --- | --- | --- |
| Improve the model for everyone | Settings, Data controls | Whether your saved chats can be used to train OpenAI models |
| Temporary Chat | The chat menu or the new chat screen | A chat that is not saved to history, does not touch memory and is not used for training while temporary |
| Memory | Settings, Personalization | Whether ChatGPT keeps facts about you across chats, and which facts |
| Delete and archive | The chat list and Settings, Data controls | Removes chats from your account and starts the deletion clock |

Each control does one job. Turning one off does not change the others. That is the most common confusion: people turn off training and assume their chats are no longer stored. They are still stored. They are only excluded from training.

## 1. Training: "Improve the model for everyone"

By default, consumer ChatGPT plans may use your conversations to improve future models. The switch is called **Improve the model for everyone** and lives under **Settings, Data controls**.

When you turn it off:

- New saved chats are not used for training.
- Your chat history still works. You can scroll back and continue old conversations.
- Nothing about speed or answer quality changes.

When to turn it off: if you ever paste work text, client details, drafts you have not published or anything about other people. For most users there is no real cost to turning it off, so it is a sensible default.

Business and education plans usually exclude your data from training by default. If your employer gives you a ChatGPT workspace, the workspace admin's policy decides retention and training, not your personal switch. Read your company's AI policy before using a personal account for work.

## 2. Temporary Chat: the private window

Temporary Chat is the closest thing ChatGPT has to an incognito window. OpenAI's help centre says three things about it:

1. A temporary chat does not appear in your chat history.
2. It does not create or update memories while the chat remains temporary.
3. It is not used to improve OpenAI models while it remains temporary.

There is one catch. OpenAI says it **may keep a copy of a temporary chat for up to 30 days for safety purposes**. So "temporary" means "not in your history and not for training", not "never stored at all".

Another detail: if personalization is on, a temporary chat can still read existing memories, even though it does not add new ones. If you want a completely clean answer that knows nothing about you, turn memory off as well.

### Good uses for Temporary Chat

- A one-off medical, legal or money question you do not want linked to your profile.
- Testing a prompt without it shaping future answers.
- Using ChatGPT on a shared family laptop where others can open your history.
- Drafting a sensitive message, such as a resignation letter, before you decide to send it.

If you save a temporary chat, it becomes a normal chat and follows your normal training setting.

## 3. Memory: what ChatGPT keeps about you

Memory lets ChatGPT remember facts across conversations: your job, your city, that you are vegetarian, that you prefer short answers. It is useful, and it is also the place where personal details quietly pile up.

OpenAI's help pages describe memory controls under **Settings, Personalization**. Depending on your account, you may see more than one switch, such as one for saved memories and one for referencing past chat history. You can:

- Turn memory off completely.
- Open the list of saved memories and delete single items.
- Tell ChatGPT in a chat to forget something, then check the list to confirm it did.

A practical routine: once a month, open the memory list and delete anything you would not want a stranger to read. Phone numbers, family members' health conditions, salary figures and addresses do not need to live in an AI's memory.

## 4. Deleting chats and how long data stays

Deleting a chat removes it from your sidebar. It does not vanish from OpenAI's systems that second. OpenAI's help centre says deleted chats are scheduled for permanent deletion within **30 days**, unless OpenAI must keep them longer for security or legal reasons, or the data has been de-identified.

Archived chats are different. Archiving only hides a chat from the sidebar. The chat stays in your account until you delete it.

| Action | Visible to you | Stored by OpenAI |
| --- | --- | --- |
| Normal chat | Yes | Until you delete it |
| Archived chat | In the archive | Until you delete it |
| Deleted chat | No | Scheduled for deletion within 30 days, with legal and safety exceptions |
| Temporary chat | No (not in history) | A copy may be kept up to 30 days for safety |

If you want to see what OpenAI holds, use the **export data** option under Data controls. You receive a download link by email with your chats in a file.

## What never to paste, whatever your settings

Settings reduce risk. They do not remove it. Some data should never go into any cloud assistant:

- Passwords, OTPs, UPI PINs, card numbers, CVVs and recovery codes.
- Full Aadhaar, PAN, passport or bank account numbers.
- Other people's personal data, such as a colleague's salary or a patient's records.
- Client source code or documents your employer has not approved for AI tools.

You can almost always mask the sensitive part and still get help. "My PAN is ABCDE1234F and my income is Rs 14 lakh" becomes "my PAN is [PAN] and my income is about Rs 14 lakh". The answer does not change.

## The Indian legal picture

India's Digital Personal Data Protection Act, 2023 sets duties for organisations that process personal data, and its rules are being phased in. It gives you rights such as access, correction and erasure against those organisations. In practice, for a global assistant, the fastest way to act on those rights is still the provider's own settings and export and delete tools. Use them first. Keep screenshots if you later need to complain.

For a family member who is not comfortable with settings menus, a simpler rule works: use Temporary Chat for anything personal, and never type numbers that unlock money or identity.

## A five-minute privacy setup

1. Open **Settings, Data controls** and turn off **Improve the model for everyone**.
2. Open **Settings, Personalization** and review memory. Delete items you do not need, or turn memory off.
3. Delete old chats that contain personal details. Remember the 30-day deletion window.
4. Turn on two-factor authentication for your account, so nobody else can read your history.
5. Learn where the Temporary Chat button is, so using it becomes a habit.

> [!TIP]
> **Try a more private option**
>
> For text you would rather not send to any company, use an on-device tool. The oriz.in text tools can run small models in your browser after one tap: [Text Summariser](https://oriz.in/tools/ai/summarize/)<!-- tool: text summarize --> or [Text Rewriter](https://oriz.in/tools/ai/rewrite/)<!-- tool: text rewrite -->. See also [Free AI tools you can use without logging in](../free-and-no-login-ai/free-ai-tools-no-login.md).

## How ChatGPT compares with the others

Every major assistant has a training switch, and each names it differently:

| Assistant | Training switch (December 2026) |
| --- | --- |
| ChatGPT | Settings, Data controls, "Improve the model for everyone" |
| Gemini | Gemini Apps Activity (Keep Activity) |
| Claude | Settings, Privacy, "Help improve Claude" |
| Perplexity | Settings, Preferences, "AI data retention" |

The ideas are the same everywhere: a training switch, a private chat mode, memory controls and a deletion window. Learn them once for ChatGPT and you will recognise them in the others.

## Frequently asked questions

### Does turning off training delete my chats?

No. It only stops new saved chats from being used to train models. Your history stays until you delete it.

### Is Temporary Chat completely private?

It is not saved to your history, does not update memory and is not used for training while temporary. OpenAI says it may keep a copy for up to 30 days for safety purposes, so do not treat it as a vault.

### Can my employer see my personal ChatGPT chats?

Not through ChatGPT itself, unless you use a workspace your employer manages. On a work laptop, however, your company's own monitoring software may see what you type. Keep work and personal accounts separate.

### How do I download everything ChatGPT has about me?

Use the export option under Settings, Data controls. OpenAI emails you a link to a file with your conversations.

## Related

- Pillar: [AI assistants in India: the complete guide](../comparisons/ai-assistants-india-guide.md)
- [Free AI tools you can use without logging in](../free-and-no-login-ai/free-ai-tools-no-login.md)
- [AI subscription prices in India](../../pricing/plan-prices-india-vs-world/ai-subscription-prices-india.md)
- [Fact-checking AI answers: why models hallucinate](../../prompts/fact-checking-and-hallucinations/ai-hallucinations-fact-checking.md)
