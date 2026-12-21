---
title: "No-cost EMI in India: the hidden GST, processing fee and lost discount math"
description: "Why 'no-cost EMI' on phones, laptops and appliances in India is rarely free. Worked rupee examples covering upfront interest discounts, 18% GST on credit card EMI interest (CBIC Circular 218/12/2024-GST), processing fees, lost reward points and when EMI still makes sense."
slug: no-cost-emi-true-cost-india
hub: tech
category: smart-buying-india
subcategory: emi-cards-and-cashback
tags: [no-cost-emi, credit-card-emi, gst, smartphones, laptops, smart-buying, flipkart, amazon-india, cashback]
type: supporting
tldr: "No-cost EMI on a credit card in India is not interest-free. The seller gives you an upfront discount equal to the bank's interest, and the bank still charges you that interest every month — plus 18 percent GST on the interest component, plus a processing fee (often Rs 199 to Rs 299 plus 18 percent GST). You also usually lose credit card reward points and sometimes an instant bank discount. On a Rs 60,000 phone over 6 months at 16 percent p.a., the extra GST and fee add roughly Rs 750 to Rs 1,000; over 12 months they add more. Check the total outflow, not the monthly figure."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://www.gstcouncil.gov.in/sites/default/files/2024-09/circular-no-218-12-2024.pdf
  - https://www.gstcouncil.gov.in/sites/default/files/2024-06/circular-cgst-102.pdf
---

## In short

- **Banks do not lend at zero percent.** On a "no-cost EMI", the merchant reduces the checkout price by the interest amount, and the bank charges you normal EMI interest (often 14 to 16 percent a year) on that reduced price.
- **You still pay 18 percent GST on the interest.** Under GST rules clarified by CBIC (including Circular 218/12/2024-GST), credit card interest and finance charges are not exempt from GST. That 18 percent GST is **never** covered by the merchant's discount.
- **You also pay a processing fee.** Most banks charge Rs 199 to Rs 299 plus 18 percent GST to convert a purchase into EMI.
- **You may lose card discounts and rewards.** Most credit cards give zero reward points on EMI transactions, and sale-day instant discounts sometimes differ between full-swipe and EMI.
- **Compare the total rupee outflow**, not the monthly instalment. Sometimes a shorter 3-month no-cost EMI costs very little; a 12-month one with a lost cash discount can quietly cost several thousand rupees.

## 1. How no-cost EMI actually works in India

Banks do not lend at zero interest. RBI objected to zero-percent interest schemes that hide interest inside the product price as far back as 2013, so the common Indian set-up is an **upfront interest-subvention discount**: the merchant gives up the interest amount, and the bank charges normal interest on the lower price.

```mermaid
flowchart LR
  A["Listed phone price: Rs 60,000"] --> B["Merchant subtracts interest discount (~Rs 2,700 for 6m @ 16%)"]
  B --> C["Card billed: about Rs 57,297"]
  C --> D["Bank adds about Rs 2,703 interest over 6 EMIs = Rs 60,000"]
  D --> E["PLUS 18% GST on the interest (about Rs 487)"]
  E --> F["PLUS processing fee with 18% GST (about Rs 235 to Rs 353)"]
  F --> G["Your real outflow: about Rs 60,722 to Rs 60,840 (before lost rewards)"]
```

Every part of that chain is legal and printed on the checkout breakdown — if you expand the fine print before tapping Pay.

## 2. Worked example: a Rs 60,000 phone or laptop

Assume a listed price of **Rs 60,000**, a bank EMI rate of **16 percent p.a.** (reducing balance), and a processing fee of **Rs 199 + 18% GST = Rs 235**.

| Tenure | Principal billed to card | Interest charged by bank | 18% GST on interest | Processing fee (incl. GST) | Total paid | Extra over Rs 60,000 |
| --- | --- | --- | --- | --- | --- | --- |
| Full payment (UPI / card) | Rs 60,000 | Rs 0 | Rs 0 | Rs 0 | **Rs 60,000** | Rs 0 |
| 3-month no-cost EMI | Rs 58,435 | Rs 1,565 | Rs 282 | Rs 235 | **Rs 60,517** | +Rs 517 |
| 6-month no-cost EMI | Rs 57,297 | Rs 2,703 | Rs 487 | Rs 235 | **Rs 60,722** | +Rs 722 |
| 9-month no-cost EMI | Rs 56,188 | Rs 3,812 | Rs 686 | Rs 235 | **Rs 60,921** | +Rs 921 |
| 12-month no-cost EMI | Rs 55,108 | Rs 4,892 | Rs 881 | Rs 235 | **Rs 61,116** | +Rs 1,116 |

*(Numbers rounded to the nearest rupee; actual bank amortization schedules vary slightly by first-statement billing days.)*

<!-- chart: {"type":"bar","title":"Extra mandatory cost (GST on interest + Rs 199 fee with GST) on a Rs 60,000 no-cost EMI @ 16% p.a.","unit":"Rs extra","data":"table","$table":{"text":[0]}} -->
**Extra mandatory cost (GST on interest + Rs 199 fee with GST) on a Rs 60,000 no-cost EMI @ 16% p.a.**

| label | value |
| --- | ---: |
| Full swipe | 0 |
| 3 months | 517 |
| 6 months | 722 |
| 9 months | 921 |
| 12 months | 1116 |

### Now add what you gave up

The table above is only the direct fee and GST. Two hidden costs are often bigger:

1. **Lost reward points.** A 2 percent cashback or reward card earns **Rs 1,200** on a Rs 60,000 full swipe. On an EMI conversion, many Indian issuers award **no points** (and often exclude EMI spends from annual fee-waiver milestones). That turns the 6-month cost from Rs 722 into **Rs 1,922**.
2. **Lost cash or full-swipe discount.** Offline stores and some online sales offer a lower price when you pay in full — for example Rs 3,000 off on full swipe vs "no-cost EMI" on the full MRP. Giving up a Rs 3,000 cash discount to save nothing on a 6-month EMI is an effective borrowing rate above 18 percent a year.

## 3. The credit-limit and foreclosure traps

- **Your entire credit limit is blocked.** Even though you pay Rs 10,000 a month, the full about Rs 57,297 is blocked on your card on day one and freed only as each EMI clears. That raises your **credit utilisation ratio**, which can temporarily pull down your credit score if the card has a small limit.
- **Pre-closing an EMI is not free.** If you later decide to pay off the EMI early, many banks charge a **foreclosure fee** (a percentage of the remaining principal, plus 18 percent GST; check your card's schedule of charges) — and you do not get the processing fee back.
- **Never miss a statement due date.** Missing one payment on a card with an active EMI triggers late fees and revolving finance charges (often 36 to 42 percent p.a.) on the statement balance.
- **NBFC / debit-card / BNPL "no-cost" EMIs.** Read the Key Fact Statement (KFS). They often charge a higher processing fee, a joining fee for the EMI card, or down-payment charges that make a 6-month plan cost more than a credit card EMI.

## 4. When no-cost EMI actually makes sense

No-cost EMI is not always a bad deal. It can come out ahead in three real cases:

1. **Sale-day EMI-only instant discount.** During Amazon Great Indian Festival or Flipkart Big Billion Days, banks sometimes offer a larger instant discount on EMI than on full swipe (for example, Rs 4,500 off on EMI vs Rs 3,000 off on full swipe). If the extra Rs 1,500 discount is bigger than the GST + processing fee + lost reward points, the EMI wins.
2. **Genuine cash-flow smoothing on a needed tool.** If your work laptop dies and paying Rs 60,000 at once would empty your emergency fund, paying about Rs 722 extra over 6 months is far cheaper than a personal loan or carrying a revolving credit card balance.
3. **Short tenures (3 months).** Because the GST is 18 percent of the *interest*, a 3-month EMI keeps the interest — and therefore the GST — small.

> [!NOTE]
> **The 30-second checkout test**
>
> Add four numbers before picking EMI: (1) total EMI payments, (2) 18 percent GST on the shown interest, (3) bank processing fee with GST, and (4) any cash discount or card cashback you give up. Compare that sum with the full-swipe price.

[Calculate exact EMI, interest and total outflow on your device](https://oriz.in/money/emi/)<!-- tool: money emi label -->

[Compare Indian credit cards on fees, rewards and EMI exclusions](https://oriz.in/cards/compare/)<!-- tool: cards compare label -->

## 5. India vs the world

- **United States and United Kingdom:** 0 percent APR promotional credit cards and BNPL plans (such as Apple Card Monthly Installments or 0% purchase cards) do not charge VAT/sales tax on loan interest, so a genuine 0% promo has zero interest and zero tax on interest — though missing the promo window can trigger steep back-interest on deferred-interest store cards.
- **India:** Because credit card EMI finance charges carry **18 percent GST** and processing fees are standard, a credit card "no-cost EMI" almost always has a real floor cost of roughly 1 to 2 percent of the item price on 3 to 12 month plans.

## Related guides

- [How to pick a 5G phone in India: bands, displays and what specs actually matter](../../phones-and-wearables/phones-15000-to-30000/how-to-pick-a-5g-phone-in-india.md)
- [Online fraud and scams in India: the full guide](../../scams-and-fraud/reporting-and-recovery/online-fraud-scams-india-guide.md)

## What changed from the old posts

This is a new post for the `smart-buying-india` category. It uses CBIC Circular 218/12/2024-GST and Circular 102/21/2019-GST for the GST treatment of credit card EMI interest and loan charges.
