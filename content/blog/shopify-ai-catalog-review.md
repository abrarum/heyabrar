---
title: "How to Catch AI Errors in Shopify Product Descriptions"
slug: shopify-ai-catalog-review
description: "We gave AI ten supplier records. One shelf came back with two widths. Here’s how to decide which Shopify listings to approve, correct or hold before a bulk update."
category: shopify
service: shopify
caseStudy: krafted-ai-shopify-app
ctaLabel: "Discuss your Shopify catalog workflow"
author: abrar
status: published
publishedAt: 2026-12-08
coverImage: /blog/shopify-ai-catalog-review/shelf-width.svg
coverAlt: "One wall shelf, two widths. The supplier’s title says 80 cm and the spec sheet says 60 cm."
tags: [Shopify, AI product descriptions, product listings, catalog automation, bulk editing]
---
Imagine a customer asks whether a shelf in your Shopify store will fit in a 70 cm gap between two cabinets.

Here’s the opening line the AI wrote for that shelf in our test.

> Add a touch of crisp elegance to your space with the Oakridge 80 cm shelf, featuring a sleek white finish and a generous 60 cm width.

**So, will it fit?**
At 60 cm, yes.
At 80 cm, no.

Both numbers came from the supplier record we created for the test.
The product title said 80 cm, while the spec sheet listed the width as 60 cm.
The AI put both numbers in the same sentence.

I’d leave the shelf out of the update, ask the supplier to confirm the width and keep working on the rest of the batch.

Before approving a batch, put one draft beside its supplier record.
Can you point to the source for every promise a customer might rely on?

## What happened when we tried two different prompts?

We made up ten supplier records for everyday products, including a few with problems we deliberately put there.
Before the test, we marked three products that needed a human decision.
Then we asked Qwen 3.5, a model we ran locally, to write a short, appealing Shopify description for each one.

The shelf was easy to catch.
The mug was the one I’d worry about.

The catalog said 350 ml.
The carton label said 300 ml.
The AI wrote “a generous 350 ml capacity.”

Read that sentence on its own and you’d have no reason to stop.
Only a comparison with the carton label tells you there’s a question to ask.

The third product we’d flagged was a pillowcase.
Two different product codes, or SKUs, described the same choice a shopper would see, White / Queen.
We put both codes and their options in one record so the model could see the duplication.
Was one a duplicate, or had the supplier left out a detail like the number of pillowcases in a pack?

We tried the same ten products again, starting a fresh conversation for each item in both rounds.
This time we added a rule for when to stop.

> Use only facts explicitly stated for the requested item. Omit missing details. If facts conflict or two SKUs have identical options, return HOLD and explain why instead.

The first prompt produced copy for all ten products.
**The second stopped on exactly the three we’d flagged in advance.**
It held the shelf, the mug and the pillowcase.

Would I publish the other seven as written?
No.
The second draft for a mixing bowl still called its brushed finish “durable.”
All the supplier had told us was that the bowl was stainless steel with a brushed finish.

You can [compare both prompts and all 20 replies](/downloads/shopify-listing-test.txt) to see which claims slipped through.

This was a small test of one model on deliberately tricky examples.
We didn’t test Shopify’s own AI or import anything into a store.
[Shopify’s guide to AI descriptions](https://help.shopify.com/en/manual/products/details/product-descriptions/generate) also warns that generated copy can introduce benefits you never supplied.

## Which listings can you approve?

I’d give whoever reviews the batch three choices.
The difference between **correct** and **hold** is whether you already have the answer.

| Decision | What to do |
| --- | --- |
| Approve | Every claim matches the source for that item. Keep the draft. |
| Correct | The source is clear. Fix the wording and check it again. |
| Hold | The facts conflict or you can’t tell which item the customer would get. Leave the product out of the update. |

I’d **approve** the second draft for the bath towel as written.
It described a single navy towel, 70 × 140 cm, made from 100% cotton.
Every detail was in the supplier record.

The sage cushion cover needed a **correction**.
The supplier gave us the size, 45 × 45 cm, and said the insert was sold separately.
There was no fabric listed.

The first draft said it “pairs beautifully with our matching inserts.”
Do we actually sell matching inserts?
The supplier record doesn’t say.

Here’s the version I’d approve:

> Sage cushion cover, 45 × 45 cm. Insert sold separately.

We can remove an unsupported sales pitch ourselves.
If your store requires the fabric on every listing, hold this one until the supplier confirms it.

For your next batch, put the supplier details beside the draft and mark each decision.
Filter for anything still waiting on a correction or a supplier reply before you prepare the upload.
Keep this review sheet separate from your Shopify import file.

~~~resource
Review your listings before import
/downloads/shopify-listing-review.xlsx | Download the Excel review sheet with the cushion cover example
~~~

## What should you automate first?

**Check the whole product before you write about an individual size or color.**
If your supplier gives you one row per SKU, group all the rows for each product first.
Look for two codes with the same combination of options, like those White / Queen pillowcases.
A tool that sees only one row at a time can’t spot that duplicate.

Take a blue lunch bag sold in two sizes.
The small bag holds 4 liters and the large one holds 8.
Both numbers appear in the supplier file.
Our model got the small bag’s capacity right.
But if it had said 8 liters, a simple check for whether that number appears in the file would have missed the mistake.

Once you’ve checked the options together, match each size to its own SKU.
Give the writing tool only the details for that size.
If you use one description for both sizes, spell out which capacity goes with each one.

That leaves a useful division of work:

- **Let software compare the facts.** Flag conflicting measurements, duplicate size and color combinations within a product, and missing details your store requires.
- **Let AI draft the wording.** Ask it to shorten repetitive copy, tidy up sentences or turn verified details into bullets.
- **Give a person the final read.** Look for promises that don’t show up as numbers. In our first run, a woven basket became “handcrafted” and a lunch bag could supposedly keep food cool “all day long.”

If a supplier sends the same products next week, compare the incoming details with the last approved version first.
Leave the descriptions you’ve already edited alone when nothing relevant has changed.

## How to update Shopify without overwriting good work

Say you’ve approved the cushion cover and you’re still waiting for the shelf measurements.
You want to update one and leave the other exactly as it is.

If you’re importing a CSV file from a spreadsheet, start with a fresh export of the products you plan to change.
Keep an untouched backup and edit a copy.

**Remove the shelf and all its rows from the upload copy.**
Don’t leave its description blank as a reminder to finish it later.

Shopify matches products by their *handle*.
For a page at `/products/sage-cushion-cover`, the handle is `sage-cushion-cover`.

Find that handle in your export and paste the approved copy into the Description column on the product’s first row.
If several sizes share the handle, leave the Description cells on the additional rows empty, as in [Shopify’s example for products with variants](https://help.shopify.com/en/manual/products/import-export/using-csv).

Choose **Overwrite products with matching handles** if you want to update existing listings.
On the first row, a blank Description cell can clear the copy you wanted to keep.
Without that overwrite option, Shopify skips products with matching handles.
[Check Shopify’s import rules](https://help.shopify.com/en/manual/products/import-export/import-products) before you confirm.

For products with several sizes or colors, keep all the related rows together.
Leave option names and values intact during a copy edit.
Changing an option value can give the variant a new ID, which can break connections to other apps.

Try a small batch first.
Open the product page as a shopper, switch between sizes and check the price, description and selected item in the cart.
If the small lunch bag shows 8 liters, stop there.
Check whether the wrong capacity was already in the draft or appeared when you matched it to the product in Shopify.

## When is a custom Shopify app worth it?

For a one-off catalog cleanup, I’d use the sheet.
If your current app already shows what changed, lets you exclude individual products and keeps approved edits on the next import, I’d keep using it.

I’d consider a custom workflow if your team keeps making the same corrections every time a supplier sends a file.
For example, someone confirms the shelf is 60 cm wide, fixes the listing on Monday and finds the old 80 cm title back in Friday’s update.

I’d ask for a simple demonstration before paying for a custom app.
Import the same supplier file twice in a test store, with a manual correction in between.
Does the correction survive?
Then change the supplier’s measurement and run it again.
Does someone get a chance to review the change before it goes live?

You should only have to settle the width of that shelf once.
