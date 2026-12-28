---
title: "How to test invoice extraction accuracy before you skip a check"
slug: invoice-extraction-evaluation
description: "A tool can copy the total correctly and still swap quantity and unit price. Compare vendors on the same invoices and decide which fields need a second look."
category: ai-automation
service: ai-automation
caseStudy: adac-rag-semantic-search
ctaLabel: "Discuss your invoice workflow"
author: abrar
status: published
publishedAt: 2026-12-28
coverImage: /blog/invoice-extraction-evaluation/invoice-extraction-evaluation.svg
coverAlt: "A fictional invoice shows 8 units at €12 each. The tool reads 12 units at €8 each. Both lines total €96."
tags: [invoice extraction, accounts payable, document automation, OCR]
---
In an invoice demo, I’d ask the vendor to show me a quantity my team could stop checking by hand.

Give each vendor the same set of invoices they haven’t seen before.
Ask for the figures before anyone corrects them, including blanks, and a list of fields they’d send back for review.

**If a wrong quantity gets through unchecked, keep checking quantities on that layout.**
That goes for unit prices too, even when the total matches your purchase order.

## How a mistake can make an invoice match

Take this fictional order for 12 filters at €8 each.
Your warehouse received all 12.

The supplier’s invoice says **8 filters at €12 each**.
The software reads **12 filters at €8 each**.
Both come to €96.

The mistake makes the bill look like a perfect match for your order and delivery.
Your team might never ask why the supplier billed you for eight filters at a higher price.

What if the tool correctly copies eight filters at €12?
Give it full marks for reading the invoice.
Hold the invoice until you resolve the discrepancy.

You’re deciding whether someone has to compare the copied figures with the original again.
Keep payment approval separate.
If you already check prices against the order and quantities against the goods receipt, keep that [three-way match](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching) too.

## Can you import the figures directly?

Some PDFs include a [machine-readable copy of the invoice](https://e-rechnung-bund.de/en/faq/) in XML format.
If yours do, try importing that file into your accounting system and check where the figures land.

For scans and ordinary PDFs, check the columns as well as the digits.
Reading text from a scan (OCR) and putting each number in the right field are separate jobs, even when [one tool does both](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/prebuilt/invoice?view=doc-intel-4.0.0).

## Keep one supplier layout out of setup

[InvoiceParser Pro’s October 2026 benchmark](https://invoiceparserpro.com/accuracy) says the team used the same documents to find and fix mistakes.
As a buyer, I’d also want to see what happens the first time a new supplier sends a bill.

Here’s a test I’d propose for both vendors.
I haven’t run it.

1. Make 30 fictional invoices, ten each in layouts A, B and C.
   Base them on your common supplier formats and mistakes your team catches.
   Give each layout a similar mix of scans, ordinary PDFs and tricky cases, such as a page subtotal before the final total.
2. Share five invoices from A and five from B for setup.
   Agree which fields to return and what your team will check for each type of alert.
   Freeze the settings and software versions.
3. Score the other 20.
   Report the ten new invoices in familiar layouts separately from the ten in layout C, which neither vendor saw during setup.

Before the run, have one person record what’s printed on each page and line and a second person verify it.
Keep that answer key private.
Put the order, receipt and expected review decision in separate columns.
Otherwise you could award full marks to the wrong version of the €96 line.

Agree on the mistakes that would make you stop.
I’d treat an error as critical if it could change who gets paid, how much or when, or hide a discrepancy.
**One such mistake slipping through would rule out dropping that check, however high the overall score.**

## Score one field at a time

Start a spreadsheet for each vendor.
Here’s how I’d score the fictional filter line if the tool let it through.

| Field | Printed | Copied | Result |
| --- | --- | --- | --- |
| Quantity | 8 | 12 | Wrong |
| Unit price | €12 | €8 | Wrong |
| Line total | €96 | €96 | Right |

Add the file name, page and line.
Record what the vendor flagged and which fields your reviewer would actually compare with the original.
Match each printed line once.
A missing line means a miss for every expected field on it.
Log duplicates and invented lines as extras.

Repeat the line checks for each item, including its product code.
Score the supplier, invoice number, order reference, issue date, due date, currency, tax, invoice total and amount due in separate rows.

[Microsoft’s field list](https://learn.microsoft.com/en-us/ai-builder/prebuilt-invoice-processing) separates new charges from the amount due.
Include a previous balance so you can tell if the tool confuses them.

**For each field, divide correct copies by all expected printed values.**
Include wrong and missed values in the denominator, even on failed scans.
If ten invoices show a due date and the tool gets nine right and leaves one blank, score 9 out of 10.

What if the supplier never printed a due date?
Leave it out of that score.
A blank earns no point, and a date passed off as printed counts as an extra.
Keep calculated dates separate.
If finance needs the missing date, someone still has to resolve it.

Check the extras before trusting a perfect score.
A tool could copy every printed amount correctly and add a delivery charge the supplier never billed.
If that charge would get through unchecked, keep the line item review.

## How much checking would you save?

Account for every test file.
Send failed scans and cases where the tool declined to guess to a person.
If a file disappears without a result or an alert, stop and fix that first.

Suppose the tool flags five of the 20 fictional invoices for a full review.
Of the 15 it lets through, only the filter invoice has an error.

**Your team would check 5 of 20 invoices.**
Count each file once, even if three fields need fixing.

**A critical error would slip through on 1 of 15 unchecked invoices.**
That’s two wrong fields on one invoice.

Now suppose the tool also flags the filter invoice, but only for its due date.
Your reviewer sees the date, checks it against the PDF and moves on.

Six invoices now take staff time, and all 14 untouched invoices are clean.
But your team still skips the quantity check on 15 invoices.
**One of those 15 is the filter invoice.**
A full review of that sixth file would expose the swap.
Checking the date alone lets it through.

For both vendors, count a field as checked only if your team would compare it with the original.
If your team checks every quantity, the risk of skipping that step is still unknown.

Time the lookups and corrections too.
A handful of difficult invoices could take longer than checking all 20 the way you do today.

## Which checks can you drop?

Say both tools miss the swap, but one reliably copies invoice numbers.
I’d keep checking quantities and prices on that layout and consider a pilot for invoice numbers alone.

A clean batch of invented invoices can’t tell you your real error rate.
Before the pilot, agree with finance on error limits and how much time you need to save.
For each field on each layout, **set a minimum number of distinct real invoices** based on what a mistake could cost you.

Run the tool alongside your current process on an approved sample covering your usual suppliers, occasional layouts and poor scans.
Have your team independently verify every result.

Which invoices count toward the minimum for invoice numbers on layout A?
Only those where the tool would have skipped that check and your team independently verified the number against the original.
Running the same invoice twice counts once.

Suppose only three invoices from a rare layout qualify and you agreed you’d need more.
Even if all three numbers were right, keep checking that layout until you have enough examples.

Drop a second check only where you meet the minimum, stay within the error limits and save enough time to justify the cost.
Keep sampling files that bypass review and track the minutes spent on exceptions.
Restore the check after a critical miss or a layout change and retest on fresh invoices.

## What to send both vendors

Here’s the request I’d send before the demo.

> Please send the uncorrected output for each test invoice.
> Include blanks and list any failed files.
> For each alert, show what our reviewer would see and which figures they’d need to check.
> Record the versions, settings, retries and cost of the run.
> We’ll pick one file per layout in advance.
> Run those again and report any changes separately.
> Start the demo with a quantity you’d let through unchecked.

If you’d like help designing the pilot, bring one invented discrepancy to our call and tell me who would see it.
We can work out which check to test first.
