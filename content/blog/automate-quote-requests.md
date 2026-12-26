---
title: "Can AI draft a quote without your part numbers?"
slug: automate-quote-requests
description: "A buyer emails asking for three boxes of clips. Is that 60 clips or 150? See which lines your sales team can price and what to ask before sending a quote."
category: ai-automation
service: ai-automation
caseStudy: adac-rag-semantic-search
author: abrar
status: published
publishedAt: 2026-12-26
coverImage: /blog/automate-quote-requests/automate-quote-requests.svg
coverAlt: "A request for three boxes of clips could mean 60 clips in boxes of 20 or 150 clips in boxes of 50."
tags: [quote requests, distributors, sales automation, product matching]
---
A good AI draft might leave a price blank.
It can find the right clips from a description and still have no way to tell which box size the buyer wants.

Take an old quote request and hide the final quote, the order and every reply.
**Mark the first line where two products or pack sizes still fit.**
Could your best rep settle it from the records you had that day?

If so, have the software show that record beside the proposed item.
If only the buyer could tell you, the most useful thing AI can draft for that line is a question.

## Which of these three lines would you price?

Here’s a fictional email from a regular customer of an office supplies distributor.

> Please quote for collection at your West branch on 8 January.
>
> 1. 12 rolls of our T7
> 2. 3 boxes of black 19 mm binder clips
> 3. 2 red A4 lever arch files with a 75 mm spine

Confirm the customer account first.
Another customer’s T7 could mean something else entirely.
Keep the original email and the exact version of any attachment.
Show the buyer’s words beside each suggested match.

Here’s what the rep can look up for this account and collection date in our example.

| Record | What it says |
| --- | --- |
| Customer list | T7 means tape C48, clear, 48 mm × 66 m, sold by the roll |
| Current price list | C48 from 10 rolls, €2 per roll before VAT |
| Clip catalog | Black 19 mm clips come in boxes of 20 (B20) or 50 (B50) |
| File catalog | A4 lever arch files with a 75 mm spine, red (R75) or blue (B75) |
| West branch | 18 rolls of C48 available for collection, no R75, no confirmed restock date |

**I’d price the tape.**
Twelve rolls qualify for the account rate.
That’s 12 × €2 = **€24 before VAT** for the tape alone.

You can get that match with a simple list of customer codes and the items you sell.
For example, [item references in Microsoft Dynamics 365 Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-use-item-cross-refs) can fill in a description, unit or variant when a rep enters the customer’s code.

**I’d leave the clips unpriced.**
Three boxes of 20 give the buyer 60 clips.
Three boxes of 50 give them 150.
A standing agreement for boxes of 50 would settle it.
Last week’s order for boxes of 50 wouldn’t.
Here we only know the buyer wants three boxes, so I’d leave the pack size, unit price and line total blank.

**I’d ask purchasing about the red files.**
The description is good enough to find the right item.
The branch can’t confirm collection.
Have purchasing check when two red files can be ready at West.
If the account allows alternatives, check the blue files’ specifications, price and availability.
Offer them separately and wait for the buyer’s approval before changing the color.

## What can the rep send now?

I’d ask about the clips while purchasing checks the files.
Here’s the reply I’d send.

> We can have the 12 rolls of T7 ready at West on 8 January for €24 before VAT.
> For the three boxes of black 19 mm clips, would you like 20 per box (60 clips) or 50 per box (150 clips)?
> We’re out of the red 75 mm A4 files at West and I’m checking the earliest collection date for both.
> I’ll send the full quote once I have those details.

When the buyer picks a box, check the branch has three of that size and look up the price for that pack and quantity.
In Business Central, for instance, [customer prices can depend on the unit, minimum quantity and date](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-record-sales-price-discount-payment-agreements).

Before sending the quote, have a rep check all three lines against the original request and the buyer’s reply.
Recheck prices, terms and what the branch can still have ready on the agreed date.
If the red files will be late, give the buyer the confirmed date separately.
Send only the version the rep approved.

## Would AI save your team any time?

If most emails look like the tape line, I’d keep the customer list.
I’d try AI where reps spend their mornings searching for products described in half a dozen different ways.
Ask it to bring back the catalog rows that fit the wording and show which detail separates them.

Run the comparison in an approved test workspace with sending disabled.
Use only records you’re allowed to share there.

1. Pick one product family and a typical mix of requests, including the easy repeats.
   Give two reps the same emails and the same catalog, account, price and stock records as they stood when each email arrived.
   Keep later information hidden from both reps and the software.
2. Have one rep use the customer list and normal catalog search, and the other use those same tools plus AI.
   Swap roles on the next email so each rep sees each request only once.
3. Time the work through a checked first reply, including searches, price checks, corrections and writing questions.
   For each method, divide total working minutes by the number of requests.
   Track waiting time separately.

Before anyone sees the order, count missing lines, lines marked ready without evidence and questions the records already answered.
Check the original drafts as well as what the reps would send.
A rep who catches every bad suggestion may be doing more work than before.

Now open the later replies and the order.
Suppose the buyer picked boxes of 50 and ordered 150 clips.
**A draft that guessed 150 still failed.**
The first email supported 60 just as well.
And if the buyer later switched from red files to blue, the rep who originally matched red got it right.

For a quick estimate, suppose the list takes eight minutes per request and AI brings that down to six, including corrections.
At 120 similar requests a month, that would free up 240 minutes, or four hours.
Would you pay the setup and monthly fees to get those four hours back?

I’d only consider it if the checked replies still account for every line and make no promises the records can’t support.

If you’re unsure where the time goes, bring one redacted request and the matching catalog rows to a call.
We can pick the first lookup worth timing together.
