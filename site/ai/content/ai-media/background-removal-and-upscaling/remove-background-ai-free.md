---
title: "Remove a Background With AI for Free, on Your Own Device"
description: "How AI background removal works, which free tools run in your browser or on your PC, how to get clean edges on hair and products, and how to make exam and catalogue photos without uploading them."
slug: remove-background-ai-free
hub: ai
category: ai-media
subcategory: background-removal-and-upscaling
tags: [background-removal, modnet, birefnet, rembg, on-device-ai, product-photos, photo-editing]
type: supporting
tldr: "Background removal is a segmentation task: a model marks each pixel as subject or background and estimates soft edges for hair. Small open models such as MODNet (portraits) and BiRefNet (general objects) run inside a browser tab, so the photo never leaves your device. Shoot against a plain wall with even light, keep the subject sharp, export PNG or WebP with transparency, and check the edges at 200 percent zoom. For exam and ID photos, never use generative fill on the face; only cut out, resize and compress."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://github.com/ZHKKKe/MODNet
  - https://github.com/ZhengPeng7/BiRefNet
  - https://github.com/danielgatis/rembg
  - https://huggingface.co/docs/transformers.js/index
  - https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API
  - https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Image_types
---

Removing the background from a photo used to take an hour with a pen tool. Now a small AI model does it in a second or two. The best part is that you do not need to upload anything. Several good open models are small enough to run inside your browser or on an ordinary laptop.

This post explains how the tools work, which ones to use, and how to get clean results for portraits, products and exam photos. It belongs to the pillar guide [AI images, video and voice](../image-generation/ai-images-video-voice-guide.md).

## How AI background removal works

There are two related jobs.

- **Segmentation** decides, for each pixel, whether it belongs to the subject or the background. The output is a mask: white for subject, black for background.
- **Matting** goes further. At soft edges, such as hair, fur, a dupatta or a glass, a pixel can be partly subject and partly background. A matting model gives each pixel a transparency value between 0 and 1. That value is called alpha.

A good cut-out needs both. A pure segmentation mask gives hard, jagged edges around hair. Matting gives the soft edge that looks natural on a new background.

```mermaid
flowchart LR
  A[Your photo] --> B[Model predicts alpha for each pixel]
  B --> C[Alpha mask]
  A --> D[Combine photo and mask]
  C --> D
  D --> E[PNG or WebP with transparency]
  E --> F[Place on white, colour or new scene]
```

## The main free models

| Model | Best for | Licence | Size and speed |
| --- | --- | --- | --- |
| MODNet | Portraits and selfies | Apache 2.0 | Small; real time on many laptops |
| BiRefNet | General objects, fine edges, high resolution | MIT | Larger download; slower, better edges |
| U2-Net family (through rembg) | General use on desktop or server | Apache 2.0 | Medium |
| Phone and OS built-ins | Quick cut-outs from the gallery | Proprietary | Instant, limited control |

Licences are from each project's repository on the check date. Read the licence of the exact model file you download, because some weights have their own terms.

### Why on-device matters

When the model runs in your browser, through libraries such as transformers.js with WebGPU or WebAssembly, the photo is processed in memory on your machine. Nothing is sent to a server. That matters for:

- ID and exam photos;
- photos of children;
- product samples before launch;
- client photos you are not allowed to share.

The trade-off is a one-time model download, often tens of megabytes. A good tool tells you the size first and caches the model so the next use is instant. The oriz.in tool works this way: [Free Background Remover](https://oriz.in/tools/images/remove-background/)<!-- tool: images bg-remove -->.

## Step by step: a clean portrait cut-out

1. **Shoot for the model.** Stand a metre in front of a plain wall. Use soft daylight from a window, not a single bulb overhead. Avoid clothes the same colour as the wall.
2. **Keep the subject sharp.** Blur from movement confuses the edge. Tap to focus on the face.
3. **Run the portrait model.** MODNet is designed for people. Use it first for selfies and passport-style shots.
4. **Check the edges at 200 percent.** Look at hair, ears, spectacles and the gap between arm and body. These are the usual failure points.
5. **Fix small errors with a brush.** Most tools offer "restore" and "erase" brushes. Use them for gaps rather than running the model again.
6. **Export with transparency.** Save as PNG or WebP. JPEG does not support transparency and will fill it with white or black.

## Step by step: product photos for a shop

Small sellers on Meesho, Amazon, Flipkart and Instagram need many clean product photos. AI cut-outs save hours.

1. **Use a white or light grey sheet** behind the product. A cheap chart paper curve works well.
2. **Light from two sides** to reduce hard shadows.
3. **Use the general model** (BiRefNet or similar) for products. Portrait models are trained on people and may cut off parts of objects.
4. **Add a soft shadow back.** A product floating on pure white looks fake. Most editors can add a subtle drop shadow.
5. **Keep the real colour.** Do not let a filter change the colour of the product. Buyers return items that look different from the photo.
6. **Follow the marketplace rules.** Each marketplace has its own image rules, such as background colour, minimum size and how much of the frame the product fills. Check the seller help pages.

> [!TIP]
> **Batch work**
>
> For 50 or more product photos, a desktop tool such as rembg on your own PC is faster than a browser. It runs the same kind of model and processes a whole folder in one command.

## Exam, passport and government photos

Indian exam and government portals often ask for:

- a photo of an exact pixel size;
- a file size under a limit such as 20 KB to 50 KB;
- a plain white or light background;
- a recent photo with the face clearly visible.

AI background removal helps with the background rule. Everything else is deterministic resizing and compression. Two rules protect you:

- **Never use generative fill or "beautify" on the face.** The photo must be you. Some portals and verifying officers reject edited faces, and an altered photo can cause trouble at the exam centre.
- **Check the official notice for the exact rules.** Each exam (SSC, UPSC, state boards and others) publishes its own photo and signature specification. Rules change between years.

The workflow is: cut out the background on your device, place the photo on plain white, crop to the face rules in the notice, then resize and compress to the size and file limits.

## Upscaling and sharpening

After a cut-out you may want a larger or sharper image. Open upscalers such as Real-ESRGAN enlarge images 2x or 4x. Use them for product photos and illustrations. Do not use them on ID photos or as evidence, because upscalers invent detail that was not in the original.

## Common problems and fixes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| Halo of old background around hair | Low contrast between hair and wall | Reshoot on a contrasting wall, or use a matting model and a light edge erase |
| Part of the object missing | Portrait model used on a product | Switch to a general object model |
| Jagged edges | Segmentation only, no matting, or the image was scaled down too much | Use a matting model and work at full resolution |
| Transparent areas turn black | Saved as JPEG | Save as PNG or WebP |
| Glass or plastic looks solid | Models struggle with transparent objects | Shoot on the final background instead of cutting out |
| Slow processing | Large model on CPU | Use the smaller model, or a browser with WebGPU support |

## Privacy and the photo's metadata

Phones store data inside each photo, called EXIF metadata. It can include the date, the phone model and the GPS location where the photo was taken. A cut-out tool may or may not keep it. Before you post photos of your home or children publicly, remove location data in your phone's share settings or with a metadata stripper.

## Frequently asked questions

### Is free AI background removal good enough for professional work?

For most product photos, social posts and portraits, yes. Professional retouchers still fix fine hair and transparent objects by hand. Start with the AI cut-out and spend your time only on the edges it gets wrong.

### Do I need a GPU?

No. Small models run on a laptop CPU in a few seconds per image. A GPU or WebGPU in the browser makes it faster, which helps with batches.

### Can I remove the background from a video?

Yes, with tools that apply a matting model frame by frame, or with video call background features. Quality on fast motion is lower than on still photos.

### Is it safe to use online background removers?

Many are fine for ordinary photos, but your image is uploaded and you cannot control how long it is stored. For private photos, use a tool that runs on your device.

## Related

- Pillar: [AI images, video and voice: the complete guide for India](../image-generation/ai-images-video-voice-guide.md)
- [AI alt text that actually helps](../alt-text-and-accessible-media/ai-alt-text-guide.md)
- [Browser AI with WebGPU: what runs in a tab](../../local-ai/browser-ai-webgpu/browser-ai-webgpu-guide.md)
