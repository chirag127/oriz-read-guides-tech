---
title: "Local Speech to Text With Whisper: Free, Offline Transcription for Hindi and English"
description: "How to transcribe audio and video on your own computer with OpenAI's open-source Whisper models: model sizes, whisper.cpp and faster-whisper, Hindi and Hinglish tips, subtitles, speed on a normal laptop and privacy."
slug: whisper-local-speech-to-text
hub: ai
category: local-ai
subcategory: local-speech-to-text
tags: [whisper, speech-to-text, transcription, whisper-cpp, faster-whisper, subtitles, hindi, local-ai, privacy]
type: supporting
tldr: "Whisper is OpenAI's open-source speech recognition model, released under the MIT licence. It runs offline on an ordinary laptop and handles English and Hindi well, with weaker results in smaller Indian languages. Use whisper.cpp or faster-whisper rather than the original Python package for speed. The small model is a good default on a CPU; medium or large models need more memory and time. Set the language explicitly, split long recordings, and always proofread names and numbers. Nothing leaves your machine, which makes it the right choice for interviews, meetings and medical or legal audio."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://github.com/openai/whisper
  - https://arxiv.org/abs/2212.04356
  - https://github.com/ggml-org/whisper.cpp
  - https://github.com/SYSTRAN/faster-whisper
  - https://huggingface.co/openai
  - https://www.w3.org/WAI/media/av/captions/
---

Typing out a one-hour interview takes four to six hours by hand. A speech-to-text model does a first draft in minutes. Most online transcription services upload your audio to their servers, which is a problem for a job interview, a doctor's consultation, a family recording or a client call.

**Whisper** solves that. It is an open-source speech recognition model from OpenAI, released under the MIT licence, that runs entirely on your own computer. This guide shows how to use it well on an ordinary laptop. It belongs to the [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md) pillar and the wider [local AI category](/blog/ai/local-ai/).

## What Whisper is

OpenAI released Whisper in September 2022 with the paper "Robust Speech Recognition via Large-Scale Weak Supervision". It was trained on a very large set of audio paired with transcripts from the web, in many languages. It can:

- transcribe speech in its original language;
- translate speech from other languages into English text;
- detect the spoken language;
- give timestamps, which is how subtitles are made.

The original repository lists several model sizes. Bigger models are more accurate and slower.

| Model | Parameters (from the Whisper README) | Rough use on a laptop CPU |
| --- | --- | --- |
| tiny | 39 million | Very fast drafts; many mistakes |
| base | 74 million | Fast, fine for clear English |
| small | 244 million | Good default for English and Hindi |
| medium | 769 million | Better accuracy, much slower on CPU |
| large (v2, v3) | 1,550 million | Best accuracy; best with a GPU |
| turbo | A faster variant of large-v3 | Near-large accuracy at higher speed; needs more memory than small |

English-only variants (`tiny.en`, `base.en`, `small.en`, `medium.en`) are a little more accurate for English-only audio.

## Pick a runtime: the original, whisper.cpp or faster-whisper

The original Python package works but is slow on a CPU. Two community projects run the same models faster.

| Runtime | Language | Strength | Good for |
| --- | --- | --- | --- |
| openai-whisper | Python, PyTorch | Reference implementation | Testing, GPU machines |
| whisper.cpp | C and C++ | Fast on CPUs, small quantized models, runs on Windows, Mac, Linux, even phones | Laptops without a GPU |
| faster-whisper | Python, CTranslate2 | Several times faster than the original with lower memory, according to its README | Python scripts and batch jobs |

On a 16 GB laptop with no discrete GPU, whisper.cpp with the `small` model is a sensible starting point. The same memory-bandwidth reasoning as for text models applies; see [Run an LLM locally on a 16 GB laptop](../hardware-ram-gpu-and-quantization/run-llm-locally-16gb-laptop.md).

## A step-by-step transcription on Windows

This uses faster-whisper because it is easy to install with Python. whisper.cpp has prebuilt Windows binaries if you prefer no Python.

1. **Install Python 3** and **FFmpeg** (Whisper needs FFmpeg to read audio and video files):

```powershell
winget install --id Python.Python.3.12 -e
winget install --id Gyan.FFmpeg -e
```

2. **Install faster-whisper** in a virtual environment:

```powershell
python -m venv C:\tools\whisper-env
C:\tools\whisper-env\Scripts\pip install faster-whisper
```

3. **Write a small script** `transcribe.py`:

```python
from faster_whisper import WhisperModel
import sys

audio = sys.argv[1]
model = WhisperModel("small", device="cpu", compute_type="int8")
segments, info = model.transcribe(audio, language="hi", vad_filter=True)

print("Detected language:", info.language)
for s in segments:
    print(f"[{s.start:7.1f} - {s.end:7.1f}] {s.text}")
```

4. **Run it**:

```powershell
C:\tools\whisper-env\Scripts\python transcribe.py interview.m4a > interview.txt
```

The first run downloads the model from Hugging Face. After that it works offline.

`compute_type="int8"` uses an 8-bit quantized model, which is faster and lighter on a CPU with little loss of accuracy. `vad_filter=True` skips silent parts, which saves time and reduces made-up text in silences.

## Hindi, Hinglish and other Indian languages

Whisper's paper reports that accuracy varies widely by language and tracks how much training audio each language had. In practice:

- **English** (including Indian English accents) works well.
- **Hindi** works reasonably well from the small model upward.
- **Bengali, Tamil, Telugu, Marathi, Urdu** and others work, with more errors. Use medium or large for better results.
- **Odia, Assamese, Punjabi** and smaller languages are weaker. Indian models such as Sarvam's Saaras or the BHASHINI speech services may do better; see [Indian-language AI](../../indian-language-ai/bhashini-and-government-ai/indian-language-ai-bhashini-sarvam-guide.md).

Tips that make a real difference:

- **Set the language** (`language="hi"`). Auto-detection on a short clip of Hinglish can pick the wrong language.
- **Decide the script you want.** Hindi output comes in Devanagari. For Romanised Hinglish, transcribe in Hindi and transliterate afterwards, or try English mode; results vary.
- **Use the translate task** (`task="translate"`) if you only need an English version of Hindi speech.
- **Give a prompt with names.** The `initial_prompt` option accepts a few words that appear in the audio, such as names of people, places or products. Whisper then spells them more consistently.

## Making subtitles

Whisper's timestamps turn directly into SRT or VTT subtitle files. whisper.cpp has an `--output-srt` option; the original package writes `.srt` and `.vtt` with `--output_format`. Subtitles help viewers who are deaf or hard of hearing, people watching on mute and search engines. The W3C's captioning guidance asks for accurate captions that include important sounds.

Always proofread before publishing:

- names of people and places;
- numbers, prices and dates;
- technical terms and brand names;
- places where speakers talk over each other.

The [AI alt text guide](../../ai-media/alt-text-and-accessible-media/ai-alt-text-guide.md) covers the wider accessibility side.

## Known failure modes

| Problem | Why it happens | Fix |
| --- | --- | --- |
| Repeated sentences or invented text in silent parts | The model "fills" silence | Use voice activity detection (VAD) and trim silence |
| Wrong language detected | Short or mixed-language clip | Set the language explicitly |
| Names misspelt | Rare words | Use `initial_prompt` with the names |
| Two speakers merged | Whisper does not separate speakers by itself | Use a diarization tool alongside, or label speakers by hand |
| Very slow | Large model on a CPU | Use small or turbo, int8, or whisper.cpp |
| Poor quality on phone recordings | Noise, echo, low volume | Record closer to the speaker; reduce background noise |

## Privacy

Running Whisper locally means the audio never leaves your computer. That matters for:

- job interviews and HR discussions;
- doctor and therapy sessions, with consent;
- legal and financial calls;
- recordings of children.

Recording someone without their knowledge can break the law and trust. Ask for consent before you record, and tell people how the recording will be used and stored.

## When to use a cloud service instead

Cloud transcription APIs can be faster, offer speaker labels and handle very long files. They make sense for public content, such as a published podcast, where privacy is not the concern. For everything private, start local.

For quick dictation in the browser without installing anything, try [Browser Speech to Text](https://oriz.in/tools/audio/speech-to-text/)<!-- tool: text dictate -->. It uses the browser's speech recognition where available and can fall back to a small Whisper model in the tab after a download you approve.

## Frequently asked questions

### Is Whisper free for commercial use?

The code and model weights are released under the MIT licence, which allows commercial use. Check the licence of any third-party runtime or fine-tuned model you use.

### Can Whisper run on a phone?

Yes, through whisper.cpp builds and apps that use it, with the smaller models. Expect slower results than on a laptop.

### Which model should I use for Hindi?

Start with small. If accuracy is not good enough and you have time or a GPU, try medium or turbo.

### Does Whisper separate speakers?

No. Use a separate speaker diarization tool, or add speaker labels when you proofread.

## Related

- Pillar: [AI assistants in India: the complete guide](../../assistants/comparisons/ai-assistants-india-guide.md)
- [AI images, video and voice](../../ai-media/image-generation/ai-images-video-voice-guide.md)
- [Browser AI with WebGPU: what runs in a tab](../browser-ai-webgpu/browser-ai-webgpu-guide.md)
- [Run an LLM locally on a 16 GB laptop](../hardware-ram-gpu-and-quantization/run-llm-locally-16gb-laptop.md)
