---
title: "Home Wi-Fi and broadband in India: picking a plan, a router and a layout that actually covers your home"
description: "A complete guide to fast, reliable home internet in India. It covers fibre, cable and 5G home broadband, what speed you really need, ONTs and ISP routers, Wi-Fi 5, 6, 6E and 7, the 6 GHz band in India, mesh vs extenders vs wired access points, router placement in concrete homes, security settings, CGNAT and static IPs, power cuts, and how to complain when the ISP falls short."
slug: home-wifi-router-broadband-india-guide
hub: tech
category: computers-and-home-tech
subcategory: routers-and-broadband
tags: [wifi, router, broadband, fibre, ftth, mesh-wifi, wifi-6, wifi-7, 6ghz, cgnat, ont, ups, trai]
type: pillar
tldr: "For most Indian homes, a fibre (FTTH) plan of 100 to 300 Mbps is plenty; the bottleneck is usually Wi-Fi coverage, not the plan. Put the router high and central, away from the kitchen and steel almirahs, and use the 5 GHz band for nearby devices. Concrete walls and floors stop Wi-Fi fast, so for a 2BHK or larger, or a duplex, use a wired access point or a mesh system with wired backhaul where you can, and extenders only as a last resort. Wi-Fi 6 is the sensible buy in 2026; Wi-Fi 7 helps only if your devices support it. India delicensed the lower 6 GHz band (5925 to 6425 MHz) for indoor Wi-Fi in early 2026, so Wi-Fi 6E and 7 routers can use it. Change the default admin password, use WPA3 or WPA2-AES, update firmware, and keep the ONT and router on a small UPS for power cuts."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://egazette.gov.in/WriteReadData/2023/243333.pdf
  - https://tec.gov.in/public/mandatory-testing-and-certification-of-telecom-equipments-mtcte
  - https://tec.gov.in/Equipment-certified-under-MTCTE
  - https://www.ieee802.org/11/
  - https://www.wi-fi.org/discover-wi-fi/wi-fi-certified-7
  - https://www.trai.gov.in/
  - https://consumerhelpline.gov.in/
---

## In short

- **Speed is rarely the problem; coverage is.** A 100 to 300 Mbps fibre plan covers a family streaming, studying and working at once. Most "slow internet" complaints are weak Wi-Fi in the far bedroom.
- **Fibre first.** Fibre to the home (FTTH) is the most stable option in most Indian cities. 5G home broadband and air fibre help where fibre has not reached.
- **Placement beats price.** A mid-range router placed high and central beats an expensive one hidden behind the TV in a corner.
- **Concrete needs a plan.** Indian RCC walls and floors block Wi-Fi. Use a wired access point, or mesh with wired backhaul, for big flats and duplexes.
- **Wi-Fi 6 is the sensible buy.** Wi-Fi 6E and Wi-Fi 7 add the 6 GHz band, which India opened for indoor Wi-Fi in early 2026, but you need devices that support it.
- **Lock it down.** New admin password, WPA3 or WPA2-AES, updated firmware, guest network for visitors.
- **Plan for power cuts.** A small UPS for the ONT and router keeps you online, and lets a home server stay reachable.

This is the main guide for the computers and home tech category.

## Glossary

- **FTTH**: fibre to the home. An optical fibre runs to a small box in your home.
- **ONT**: optical network terminal. The box that turns the fibre signal into Ethernet. Many ISPs give a combined ONT and Wi-Fi router.
- **Router**: the device that shares one internet connection across your devices and runs Wi-Fi.
- **Access point (AP)**: a device that adds Wi-Fi coverage using a cable back to the router.
- **Mesh**: several Wi-Fi units that work as one network and hand devices between them.
- **Backhaul**: the link between mesh units. Wired backhaul (Ethernet) is far better than wireless.
- **Band**: a range of radio frequencies. Wi-Fi uses 2.4 GHz, 5 GHz and, on newer gear, 6 GHz.
- **CGNAT**: carrier-grade NAT. Many customers share one public IPv4 address, so you cannot accept incoming connections directly.
- **MTCTE**: India's Mandatory Testing and Certification of Telecom Equipment, run by the Telecommunication Engineering Centre (TEC).

## 1. Choosing the connection

| Type | Good for | Watch out for |
| --- | --- | --- |
| Fibre (FTTH) | Most city homes; stable, low latency | Installation needs a cable route into the flat; society permissions |
| Cable or copper broadband | Older buildings where fibre has not arrived | Slower, more outages in rain |
| 5G home broadband / fixed wireless | Areas without fibre; renters who move often | Speed depends on signal and tower load; data policies vary |
| Mobile hotspot | Backup, travel | Battery, heat, daily data caps |
| Satellite | Remote areas | Cost and availability; check current rules and plans |

The Department of Telecommunications' official definition of broadband in India, revised in January 2023, is a minimum download speed of **2 Mbps**. That is a floor, not a target. A typical household today buys far more.

### How much speed do you need?

| Household | Suggested plan | Why |
| --- | --- | --- |
| 1 to 2 people, browsing, video calls, HD streaming | 40 to 100 Mbps | Several HD streams and calls at once |
| Family of 3 to 5, online classes, 4K TV, work from home | 100 to 300 Mbps | Headroom for simultaneous calls and streaming |
| Heavy uploads, home server, large game downloads | 300 Mbps to 1 Gbps | Faster backups and downloads; check upload speed too |

Look at **upload speed** if you take video calls, upload to the cloud, or run a home server. Fibre plans often offer equal upload and download, but check the plan sheet.

Look at the **fair usage** or data policy, the **installation and router charges**, the **lock-in period**, and whether a **static IP** is available if you need one.

> [!NOTE]
> **Why this guide has no plan price table**
>
> ISP plans and offers change monthly and vary by city and building. We point you to the ISP's own plan pages instead of a table that would be wrong by the time you read it. Compare plans on price per month over the full commitment, including installation and router charges.

## 2. The ONT and the ISP router

Most Indian fibre installs give you one box that is both the ONT and a Wi-Fi router. That is fine for a 1BHK. For bigger homes, you have three choices:

1. **Keep the ISP box as is** and add access points or mesh by cable.
2. **Put the ISP box in bridge mode** and use your own router. Not all ISPs allow bridge mode on all boxes; ask support.
3. **Keep the ISP box routing, turn off its Wi-Fi**, and connect your own router or mesh behind it. Simple, but you get double NAT, which can bother some games and a home server.

```mermaid
flowchart LR
  F["Fibre from street"] --> O["ONT<br/>(often with ISP Wi-Fi)"]
  O -- "Ethernet" --> R["Your router or mesh main unit"]
  R -- "Ethernet backhaul" --> A1["Access point / mesh node<br/>far bedroom"]
  R -- "Ethernet backhaul" --> A2["Access point / mesh node<br/>upper floor"]
  R -- "Wi-Fi" --> D["Phones, laptops, TV"]
```

### Buying a router in India

Routers, Wi-Fi CPE and GPON equipment sold in India fall under TEC's MTCTE scheme. TEC publishes a list of equipment certified under MTCTE. Buying a model sold officially in India, through the brand or an authorised seller, keeps you inside the rules and gets you warranty support. Grey imports may not be certified and may not get service here.

## 3. Wi-Fi standards in plain words

| Name | Standard | Bands | What you notice |
| --- | --- | --- | --- |
| Wi-Fi 5 | 802.11ac | 5 GHz (plus 2.4 GHz with older Wi-Fi 4) | Fine for many homes; old now |
| Wi-Fi 6 | 802.11ax | 2.4 and 5 GHz | Better with many devices at once; the sensible buy |
| Wi-Fi 6E | 802.11ax | adds 6 GHz | Clean 6 GHz channels, short range |
| Wi-Fi 7 | 802.11be | 2.4, 5 and 6 GHz | 320 MHz channels on 6 GHz and Multi-Link Operation, for devices that support it |

IEEE approved 802.11be (Wi-Fi 7) in 2024, and the Wi-Fi Alliance started Wi-Fi 7 certification in January 2024. A Wi-Fi 7 router helps only if your phone and laptop also support Wi-Fi 7, and only at short range in the same room or next room.

### The 6 GHz band in India

For years Indian routers could not use 6 GHz. The Department of Telecommunications issued draft rules in May 2025 to delicense the **lower 6 GHz band, 5925 to 6425 MHz**, for low-power indoor and very-low-power outdoor Wi-Fi. Reports in January 2026 say the final exemption was notified then. The upper part of the band, 6425 to 7025 MHz, was kept for mobile networks.

What it means for you: Wi-Fi 6E and Wi-Fi 7 routers sold in India can use part of 6 GHz indoors, where supported by the model and its firmware. 6 GHz signals are fast but do not pass through walls well, so they help most in the same room as the router.

### Bands, simply

- **2.4 GHz**: longest range, slowest, crowded by neighbours and microwave ovens. Good for smart plugs and far rooms.
- **5 GHz**: faster, shorter range. Use it for phones, laptops and TVs in nearby rooms.
- **6 GHz**: fastest, shortest range, least crowded. Same room or next room only.

Most routers can put all bands under one network name ("band steering"). If a smart device will not connect, temporarily create a 2.4 GHz-only network for its setup.

### Router specs that matter, and ones that do not

Router boxes are covered in big numbers. Most of them describe the total of all bands added together under perfect lab conditions, which no single phone will ever see.

| Spec on the box | What it really means | How much to care |
| --- | --- | --- |
| "AX3000" or "BE9300" | Sum of the maximum link rates of all bands | Little; compare within a brand at most |
| Wi-Fi generation (5, 6, 6E, 7) | Which standard it speaks | Moderate; Wi-Fi 6 is the sensible floor |
| Number of antennas or streams | More streams help multi-device homes | Moderate |
| Gigabit or 2.5 Gbps WAN and LAN ports | Wired speed limit | High if your plan is above 500 Mbps |
| Mesh and access point mode support | Whether you can grow coverage later | High for bigger homes |
| Firmware update history | How long the brand keeps patching security holes | High |
| Processor and RAM | Handles many devices and features without lag | Moderate for busy homes |
| USB port | Simple printer or drive sharing | Low |

The most useful questions before buying are simple. Does it have gigabit ports? Can it work as part of a mesh or as an access point? Does the brand still release firmware for its models from three or four years ago? Is it sold and serviced officially in India?

### ISP router or your own?

| | ISP router or ONT combo | Your own router |
| --- | --- | --- |
| Cost | Usually included, sometimes with a deposit | Extra purchase |
| Support | ISP fixes it when it fails | You manage it; ISP supports only the line |
| Wi-Fi quality | Often basic | Choose for your home's size |
| Firmware updates | Controlled by the ISP | Controlled by you and the brand |
| Settings | Some are locked | Full control |

A good middle path for many homes is to keep the ISP box for the fibre connection and add your own access point or mesh for Wi-Fi coverage. That keeps the ISP responsible for the line while you control the part that decides how fast each room feels.

### When to replace a router

- It no longer gets firmware updates from the brand.
- It supports only WEP, WPA or TKIP security.
- It has only 100 Mbps ports and your plan is faster.
- It restarts often, runs hot, or drops devices even after a reset.
- Your devices are mostly Wi-Fi 6 or newer and the router is Wi-Fi 4.

Recycle the old one through an authorised channel. See [E-waste in India](../../smart-buying-india/e-waste-and-recycling/e-waste-recycling-india-guide.md).

## 4. Placement in Indian homes

Indian homes are tough on Wi-Fi: reinforced concrete walls and slabs, steel almirahs, mirrors, water tanks and long corridors.

| Do | Do not |
| --- | --- |
| Put the router high (on a shelf or wall mount), in the centre of the home | Put it on the floor, inside a TV cabinet, or behind the TV |
| Keep it in open air | Put it in a steel almirah or next to the fridge |
| Point antennas straight up for one floor; tilt one sideways for two floors | Put it in the kitchen, near the microwave |
| Run a cable to a better spot if the fibre enters at the door | Accept the installer's spot by the main door without asking |

Ask the installer to bring the fibre to a central spot, or run a flat Ethernet cable from the ONT to a central router. A good cable route is worth more than any router upgrade.

## 5. Covering a big flat or a duplex

```mermaid
flowchart TD
  A["Weak Wi-Fi in some rooms?"] --> B{"Can you run<br/>an Ethernet cable?"}
  B -- "Yes" --> C["Wired access point<br/>or mesh with wired backhaul<br/>(best)"]
  B -- "No" --> D{"Power wiring between<br/>the rooms?"}
  D -- "Try" --> E["Powerline adapter<br/>(varies with wiring)"]
  D -- "No" --> F["Mesh with wireless backhaul<br/>(place nodes at half distance)"]
  F --> G["Range extender<br/>(last resort)"]
```

| Option | Speed far away | Ease | Notes |
| --- | --- | --- | --- |
| Wired access point | Best | Needs a cable | Best for duplexes and floors |
| Mesh with wired backhaul | Best | Needs a cable | Seamless roaming |
| Mesh with wireless backhaul | Good | Easy | Place nodes where both ends have good signal |
| Powerline adapter | Varies | Easy | Depends on house wiring; same circuit works best |
| Range extender | Often halves speed | Easy | Often creates a second network; last resort |

Many society flats have conduits with spare room for a flat Ethernet cable along the skirting. A local electrician can run one for a modest charge. One cable to the far end of a home solves most coverage problems for years.

### Layouts that work, by home type

These are starting points, not measurements. Every building is different, so test with a phone speed test in each room after setup.

| Home | Typical problem | Starting layout |
| --- | --- | --- |
| 1BHK or studio | Router placed at the main door | One router, moved to the centre with a short cable from the ONT |
| 2BHK | Far bedroom and balcony weak | One good router placed centrally, or router plus one access point by cable |
| 3BHK with a long corridor | Signal drops through two or three walls | Router plus one or two wired access points, or a three-unit mesh |
| Duplex or independent house | Concrete slab between floors | One unit per floor, linked by Ethernet through a conduit or staircase run |
| Home office in a separate room | Video calls stutter | A cable straight to the work laptop, or an access point in that room |

### Mesh buying checklist

If you choose mesh:

- **Ethernet ports on every unit**, so you can switch to wired backhaul later.
- **Wired backhaul support** in the firmware, not just the hardware.
- **Same brand and generation** for all units; mixing brands rarely works as one mesh.
- **Local management option**, so you are not dependent on a cloud account to change settings.
- **Firmware update policy**: check how long the brand has supported older models.
- **Service in India**, through the brand's own network or authorised partners.

### Powerline and MoCA in Indian homes

Powerline adapters send network signals over your electrical wiring. In Indian homes they work well on some circuits and poorly on others, especially across separate distribution boards, through MCBs and near inverters or stabilisers. If you try them, buy from a seller with an easy return policy and test across the exact two sockets you plan to use. Cable TV coax adapters (MoCA) are rare in India because most homes lack in-wall coax runs.

## 6. Security settings that matter

1. **Change the router admin password.** Default passwords are often printed on the box or are public.
2. **Use WPA3**, or WPA2 with AES if older devices need it. Turn off WEP and WPA (TKIP).
3. **Turn off WPS.** The push-button and PIN setup has a history of weaknesses.
4. **Update firmware.** Turn on automatic updates if the router has them. Replace routers that no longer get updates.
5. **Guest network for visitors and smart devices.** It keeps them away from your laptops and home server.
6. **Turn off remote management** from the internet unless you need it.
7. **Check connected devices** in the router app every few months.

[Generate a strong Wi-Fi password on your device](https://oriz.in/tools/security/password/)<!-- tool: tools/security password label -->

> [!WARNING]
> **Fake ISP calls**
>
> "Your broadband will be disconnected today, install this app to update KYC" is a scam. ISPs do not disconnect you over a phone call that asks for an app install, OTP or payment link. Pay only through the ISP's official app or website. See [Online fraud and scams in India](../../scams-and-fraud/reporting-and-recovery/online-fraud-scams-india-guide.md).

### Smart home devices on your Wi-Fi

Smart plugs, bulbs, CCTV cameras, video doorbells and smart TVs are small computers. Many get few security updates, and some cheap cameras have weak default settings.

- **Put them on the guest or IoT network** so a compromised device cannot reach your laptops, phone backups or home server.
- **Change default passwords** on cameras and doorbells, and turn on two-factor sign-in in their apps.
- **Prefer brands that publish firmware updates** and sell officially in India.
- **Check what cameras upload.** Many send clips to the brand's cloud. Know where your home footage goes and who can see it.
- **Turn off UPnP** on the router unless a device truly needs it. UPnP lets devices open ports on your router by themselves.
- **Position indoor cameras with care** in shared homes. Recording in private areas, or recording neighbours, can raise legal and privacy problems.

Smart home living, such as routines and appliances, is covered in the home hub. This guide covers the network side.

### DNS and parental controls

Your router hands each device a DNS server, which turns names like `example.com` into addresses. By default that is usually your ISP's DNS.

- **Filtering DNS** services can block known malware and phishing domains, and some offer family filters that block adult content. Set one in the router so every device uses it.
- **Encrypted DNS** (DNS over HTTPS or DNS over TLS) in browsers and phones keeps your lookups private from the local network.
- **Router parental controls** can pause the internet for a child's device at bedtime or block categories. They work best together with device-level controls such as Google Family Link or Apple Screen Time.

If you want to understand DNS deeply, read [DNS resolution internals](../../developer-and-web/hosting-and-deploy/dns-resolution-internals.md).

### Your router's admin page

Most routers are managed at an address such as `192.168.1.1` or `192.168.0.1`, or through the brand's app. Spend ten minutes there:

| Setting | What to set |
| --- | --- |
| Admin password | Long and unique; not the Wi-Fi password |
| Wi-Fi security | WPA3, or WPA2/WPA3 mixed, or WPA2-AES |
| Network name (SSID) | Anything that does not reveal your flat number or name |
| Firmware | Latest; automatic updates on |
| WPS | Off |
| UPnP | Off unless needed |
| Remote management | Off |
| Guest network | On, with its own password, isolated from the main network |
| DHCP reservations | Fixed local addresses for a home server, printer or NAS |

## 7. Power cuts and a small UPS

When power goes, the ONT and router die even if your laptop runs on battery. A small UPS keeps the internet up.

- **Mini DC UPS for router and ONT**: small, cheap, runs both for a few hours. Check the output voltage and connectors match your devices (often 12 V).
- **Regular computer UPS**: larger, also runs a desktop or a home server for a short time.
- **Inverter backup**: if your home inverter already covers a socket, plug the router there.

Measure your devices: ONT and router together usually draw a few watts to around 15 to 20 watts. A small UPS with even a modest battery runs that for hours.

## 8. CGNAT, static IP and home servers

Many Indian home broadband connections use CGNAT for IPv4. You cannot open a port on your router and reach your home from outside, because your router does not have its own public IPv4 address. IPv6 may work end to end on some ISPs, but not on every network you connect from.

Options if you run a home server:

- **Tailscale or WireGuard**: private access from your own devices. Works behind CGNAT.
- **Cloudflare Tunnel**: publish web apps without opening ports. Read the video terms first.
- **Static IP add-on**: some ISPs sell a public static IPv4 for an extra charge, often on business plans.

See [Turn an old laptop into a home server](../../developer-and-web/docker-and-homelab/old-laptop-home-server-india-guide.md) and [Self-host Jellyfin](../../developer-and-web/docker-and-homelab/jellyfin-quicksync-home-server.md).

## 9. Testing and fixing slow internet

1. **Test wired first.** Plug a laptop into the router with a cable and run a speed test. If it is slow wired, it is the line or the ISP.
2. **Then test Wi-Fi in each room.** If wired is fast but one room is slow, it is coverage.
3. **Restart in order**: ONT, then router, then devices.
4. **Check the fibre light.** A red or blinking LOS light on the ONT means a fibre problem; call the ISP.
5. **Look for heavy users.** Cloud backups, game updates and 4K streams on another device eat bandwidth.
6. **Change the Wi-Fi channel** on 2.4 GHz if many neighbours are on the same one, or let the router pick automatically.

Keep a note of the dates and speed results. It helps when you complain.

### Reading a speed test properly

| Number | What it means | Good sign |
| --- | --- | --- |
| Download | How fast data reaches you | Close to the plan speed when wired |
| Upload | How fast you send data | Matters for calls, cloud backup and home servers |
| Ping (latency) | Round-trip time to the test server | Low and steady for calls and games |
| Jitter | How much ping jumps around | Low; high jitter causes choppy calls |
| Packet loss | Data that never arrived | Zero or near zero |

Test at different times of day. Evening slowdowns, when the whole building is online, point to congestion at the ISP. A slow result only on Wi-Fi in one room points to coverage. Many phones also cap Wi-Fi speed far below a fast plan, so test with a laptop on a cable before blaming the ISP.

## 10. Complaining effectively

1. **Raise a ticket with the ISP** through its app or helpline. Note the ticket number and promised resolution time.
2. **Escalate to the ISP's appellate or nodal officer**, listed on its website.
3. **Consumer route**: for poor service or billing problems, the National Consumer Helpline (1915, or WhatsApp 8800001915) helps with pre-litigation resolution, and consumer commissions accept formal complaints through the e-Jagriti portal.
4. **TRAI** publishes quality of service rules and consumer information. It generally does not resolve individual complaints but sets the rules operators must follow.

## 11. India vs the world

- **Speeds and prices.** Indian fibre plans are often cheaper per Mbps than in the US or UK, and many include OTT bundles. Coverage of fibre is still uneven between cities and smaller towns.
- **Homes.** Concrete-heavy Indian construction makes coverage harder than in wood-frame US homes. Wired access points matter more here.
- **6 GHz.** The US and many European countries opened 6 GHz for Wi-Fi years before India's 2026 decision, and the US opened more of the band. Indian Wi-Fi 6E and 7 routers use only the lower part.
- **CGNAT.** IPv4 sharing is common worldwide on mobile networks, but more common on Indian home broadband than on many European fibre networks.

## 12. Common questions

**Should I buy a Wi-Fi 7 router now?**
Only if you already have Wi-Fi 7 phones or laptops and a fast plan. For most homes, a good Wi-Fi 6 router or mesh, placed well, gives a bigger improvement.

**Is 2.4 GHz useless?**
No. It reaches farther and is what most smart plugs, cameras and older devices use.

**My ISP router is bad. Can I return it?**
Many ISPs let you use your own router if you keep their ONT. Ask about bridge mode or connect your router behind theirs.

**Do I need a separate modem?**
Not for fibre. The ONT does that job.

## Related guides and tools

- [IPv4 subnetting without tears](ipv4-subnetting-guide.md)
- [DNS resolution internals](../../developer-and-web/hosting-and-deploy/dns-resolution-internals.md)
- [Turn an old laptop into a home server](../../developer-and-web/docker-and-homelab/old-laptop-home-server-india-guide.md)
- [Self-host Jellyfin with QuickSync](../../developer-and-web/docker-and-homelab/jellyfin-quicksync-home-server.md)
- [How to pick a laptop in India](../laptops/laptop-buying-guide-india.md)
- [Account security in India](../../privacy-and-security/passwords-and-passkeys/account-security-india-guide.md)

[Plan your home network ranges on your device](https://oriz.in/dev-tools/subnet/)<!-- tool: dev-tools subnet label -->

## What changed from the old posts

New guide. The old home-server series discussed CGNAT and tunnels briefly; that detail now sits here and in the home-server posts.
