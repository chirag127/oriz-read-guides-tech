---
title: "UPS for your Wi-Fi router and PC in India: VA vs watts, battery backup time and what to buy"
description: "How to keep your internet and computer running through power cuts in India: why a router needs only a small DC mini UPS, how to size a UPS for a desktop PC using VA, watts and power factor, how to estimate backup time, line-interactive vs online UPS, inverter setups, battery care, and safety."
slug: ups-for-router-and-pc-india
hub: tech
category: computers-and-home-tech
subcategory: power-and-ups
tags: [ups, mini-ups, router-ups, power-cut, inverter, va-vs-watts, backup-time, desktop-pc, battery]
type: supporting
tldr: "For the Wi-Fi router and fibre modem, a small DC mini UPS that matches their adapter voltage (often 12 V) usually gives hours of backup for little money, because routers draw only a few watts. For a desktop PC, look at the UPS rating in watts, not just VA: a typical home UPS has a power factor of about 0.6, so a 600 VA unit supplies roughly 360 W. Add up the PC and monitor power, keep the load under about 70 percent of the watt rating, and expect only 5 to 15 minutes, enough to save work and shut down. If your home has a whole-house inverter, check that it gives a stable supply; sensitive equipment still benefits from a UPS. Buy BIS-registered products and keep batteries away from heat."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://www.crsbis.in/BIS/products-bis.do
  - https://www.bis.gov.in/product-certification/products-under-compulsory-certification/scheme-ii-registration-scheme/?lang=en
  - https://beeindia.gov.in/
  - https://consumerhelpline.gov.in/
---

## In short

- **Router first.** A DC mini UPS for the router and modem is cheap and usually lasts hours, since they draw only a few watts.
- **Read watts, not just VA.** Home UPS units often supply about 0.6 W per VA. A 600 VA unit gives about 360 W.
- **A desktop UPS buys minutes, not hours.** Size it for a clean shutdown.
- **Check the fibre box and the router.** Both need power for internet to work. Many people back up only one.
- **Buy registered products and keep batteries cool.** Heat shortens battery life and raises fire risk.
- **This guide is research-based.** We did not test specific models.

This post is part of [Home Wi-Fi and broadband in India](../routers-and-broadband/home-wifi-router-broadband-india-guide.md), the main guide for computers and home tech.

## Glossary

- **UPS**: uninterruptible power supply. A battery box that keeps devices running when mains power fails.
- **VA (volt-ampere)**: the apparent power rating. It is not the same as watts.
- **Watts (W)**: the real power your devices use.
- **Power factor**: watts divided by VA for a UPS rating. Many home units are around 0.6.
- **Inverter**: in Indian homes, a larger battery system that powers lights, fans and sockets during power cuts.
- **ONT**: optical network terminal, the fibre box your provider installs. Sometimes it is built into the router.

## 1. Keeping the internet up

During a power cut, phones keep working on battery, but home Wi-Fi drops if the router or fibre box loses power. Mobile towers may also struggle in long outages, so home broadband on backup power is useful for work calls and online classes.

### What to back up

- The **ONT or modem** from your provider.
- The **Wi-Fi router**, if separate.
- Any **mesh unit** or switch you depend on.

Look at each power adapter's label. It shows the output voltage and current, such as `12V 1A`. Multiply them for the maximum power: 12 V x 1 A = 12 W. Real use is usually lower.

### DC mini UPS

A DC mini UPS is a small battery pack with DC output sockets at common router voltages (5 V, 9 V or 12 V). You plug the router's barrel connector into it instead of the wall adapter.

To choose one:

1. Match the **output voltages** to your devices. Some units have several outputs for an ONT and a router.
2. Match the **connector size**. Most routers use a 5.5 mm barrel plug, but check.
3. Check the **total current** the unit can supply against the sum of your devices.
4. Look at the **battery capacity**, usually in mAh or Wh.

### Estimating backup time

```text
backup hours ≈ battery Wh × 0.8 ÷ total device watts
```

The 0.8 allows for conversion losses. If the box gives only mAh, convert using the battery's own voltage (often 3.7 V per cell):

```text
Wh = mAh × cell voltage ÷ 1000
```

Example: a pack rated 10,000 mAh at 3.7 V is 37 Wh. With a router and ONT drawing 10 W together, backup is about 37 × 0.8 ÷ 10 ≈ 3 hours. These numbers are illustrative; real draw varies with traffic and the device.

> [!WARNING]
> **Wrong voltage can damage the router**
>
> Plugging a 12 V router into a 9 V output may make it restart in loops; plugging a 9 V device into 12 V can damage it. Check the label on every adapter and match the polarity symbol too.

## 2. Sizing a UPS for a desktop PC

### Step 1: add up the load

| Device | Typical draw (rough range) |
| --- | --- |
| Office or study desktop | 50 to 150 W |
| Gaming desktop under load | 300 to 600 W or more |
| 24-inch LED monitor | 15 to 35 W |
| Router and ONT | 5 to 20 W |
| Speakers | 5 to 20 W |

These are rough ranges. Your power supply's wattage rating is its maximum, not its normal use. A plug-in power meter gives the real number.

Do not connect a laser printer to a small UPS. Its heater draws large bursts of power.

### Step 2: convert VA to watts

Most home UPS boxes are labelled in VA, with the watts in smaller print. A common ratio is about 0.6:

| Rating | Approximate watts at 0.6 |
| --- | --- |
| 600 VA | 360 W |
| 800 VA | 480 W |
| 1,000 VA | 600 W |
| 1,500 VA | 900 W |

Always check the watt figure on the spec sheet; units differ.

### Step 3: leave headroom

Keep your normal load under about 70 percent of the watt rating. A 150 W desktop plus a 30 W monitor is 180 W, so a 600 VA / 360 W unit is comfortable.

### Step 4: accept short backup

Small home UPS units have one or two small batteries. At half load, many give roughly 5 to 15 minutes [GUESS: depends on battery size and age]. That is meant for saving files and shutting down cleanly, not for working through a long cut.

## 3. Types of UPS

| Type | How it works | Good for |
| --- | --- | --- |
| Offline (standby) | Switches to battery when power fails | Basic PCs, low cost |
| Line-interactive | Also corrects small voltage changes without using the battery | Most home and office PCs in India |
| Online (double conversion) | Always runs from the inverter, so output is steady | Servers, sensitive equipment, unstable supply |

Line-interactive units are the common choice for homes. Online UPS units cost more, run warmer and are noisier, but give the cleanest power.

**Pure sine wave vs stepped (simulated) sine wave.** Many low-cost units give a stepped wave on battery. Most PCs cope, but some modern power supplies with active PFC prefer pure sine wave output. If your PC shuts down the moment the UPS switches to battery, this mismatch is a likely reason.

## 4. Inverters and the UPS together

Many Indian homes have an inverter with large batteries that powers lights, fans and a few sockets. It can also run a PC and router for hours. Points to check:

- **Is the socket on the inverter circuit?** Ask your electrician which sockets are backed up.
- **Switchover gap.** Some inverters take a short moment to switch. Many PCs restart during the gap; a small UPS between inverter and PC covers it.
- **Output quality.** Older square-wave inverters can cause buzzing and heat in electronics. Sine-wave inverters are better for computers.

## 5. Battery life and care

- Sealed lead-acid batteries in small UPS units often last a few years, less in hot rooms.
- Keep the UPS in a ventilated spot, off the floor if your area floods, and away from direct sun.
- Let the battery charge fully for the first time before relying on it.
- Replace batteries that swell, leak or give much shorter backup than before.
- Use the UPS's beep or app warnings; many units can tell the PC to shut down automatically through a USB cable and the maker's software.

When a battery or UPS reaches the end of its life, return it through the seller or an authorised recycler. Lead-acid and lithium batteries must not go in household waste. See [E-waste recycling in India](../../smart-buying-india/e-waste-and-recycling/e-waste-recycling-india-guide.md).

## 6. Safety and buying checks

- Check the UPS and any power bank style mini UPS for **BIS registration** where the product category requires it: [Check BIS registration before you buy](../../phones-and-wearables/smartwatches-and-bands/bis-registration-check-gadgets-india.md).
- Do not chain a UPS into an extension board into another UPS.
- Keep total load within the rating, and do not cover the vents.
- Earth your sockets properly. Ask an electrician to check earthing if you feel tingles from metal cases.
- Keep the invoice and register the warranty. Batteries often have a shorter warranty than the UPS body.

## 7. Laptops and other options

A laptop is its own UPS: its battery carries it through power cuts. If you choose between a desktop plus UPS and a laptop for study or office work in an area with frequent cuts, the laptop often wins. See [How to pick a laptop in India](../laptops/laptop-buying-guide-india.md).

For a home server on an old laptop, the battery also protects the disks during short outages: [Turn an old laptop into a home server](../../developer-and-web/docker-and-homelab/old-laptop-home-server-india-guide.md).

## India vs the world

In many countries, home UPS units are mainly for surge protection and short blips. In much of India, scheduled and unscheduled cuts, voltage swings and inverter switchovers are common, so a UPS protects both data and hardware. A router mini UPS is a small cost that keeps work calls and online classes going.

## Common questions

**Can I use a power bank for the router?**
Only if the router runs on 5 V USB power, or with a proper step-up cable that outputs the right voltage. Many power banks also switch off at low current, which can cut the router. A purpose-built mini UPS is simpler.

**Does a UPS protect against lightning?**
It helps with small surges, but no home device protects fully against a direct lightning strike. Unplug equipment during heavy storms if you can.

**Why does my UPS beep every few seconds?**
It is running on battery. A constant tone usually means overload or a fault; check the manual.

## Related

- [Home Wi-Fi and broadband in India](../routers-and-broadband/home-wifi-router-broadband-india-guide.md)
- [How to pick a laptop in India](../laptops/laptop-buying-guide-india.md)
- [Check BIS registration before you buy](../../phones-and-wearables/smartwatches-and-bands/bis-registration-check-gadgets-india.md)
- [E-waste recycling in India](../../smart-buying-india/e-waste-and-recycling/e-waste-recycling-india-guide.md)

## What changed from the old posts

New post. It replaces no older article.
