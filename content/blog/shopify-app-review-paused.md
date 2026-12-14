---
title: "Shopify App Review Paused? What to Check Before You Resubmit"
slug: shopify-app-review-paused
description: "The app works in your developer’s demo. Shopify’s reviewer got stuck. Here’s how to check the fix and decide whether you need a second opinion."
category: shopify
service: shopify
caseStudy: krafted-ai-shopify-app
ctaLabel: "Discuss your app review"
author: abrar
status: published
publishedAt: 2026-12-14
coverImage: /blog/shopify-app-review-paused/two-stores.svg
coverAlt: "An order export from a demo store shows four orders. The same app on a new store produces an empty spreadsheet."
tags: [Shopify, Shopify App Store, app review paused, resubmission, testing instructions, app audit]
---
Imagine you’ve built a Shopify app that exports orders to a spreadsheet.
Shopify pauses your App Store review because the reviewer got an empty file.
Your developer sends you a video of the same button exporting four orders.

Would you resubmit?

I’d wait.
**How many orders were in each store before anyone clicked Export?**

Your developer’s store might already contain test orders.
A new store might have none.
Check what Shopify is asking you to do, then have someone install the app from scratch and repeat the failed task without coaching.

## Can you resubmit today?

Open your app in the Shopify Partner Dashboard and go to **Distribution**.
Read the status banner and the latest review message together.
The word “Paused” alone won’t tell you when you can try again.

**Look for a date first.**
If the banner says you can resubmit on a future date, you’re in a cooldown.
You can fix and test the app now.
You’ll have to wait to send it back.
For an app that’s never been published, [Shopify’s rules for new submissions](https://shopify.dev/docs/apps/launch/app-store-review/submit-app-for-review) apply again when the cooldown ends.

**Look for the changes Shopify requested.**
Shopify can also [pause a review when a problem prevents testing](https://shopify.dev/docs/apps/launch/app-store-review/review-process).
If you see **Submit fixes**, work through every flagged issue before you click it.
If Shopify specifically asks you to reply to an email to continue your review, reply there.

Can’t find the feedback?
Check the inbox for the submission email address on your app listing.
It may belong to the person who first submitted the app.

## Where did the reviewer get stuck?

Pick one issue.
Write down what the reviewer did, what they expected to see and what happened instead.
If you have their recording, note the moment it stops matching your demo.

Ask your developer which version Shopify saw and where the fix is running.
A demo on a developer’s laptop tells you very little if the install link still opens yesterday’s version.

Now ask a colleague who hasn’t used the app to install the version you intend to submit on a fresh Shopify development store.
That’s a store your team can use for testing.
Give them the same instructions you sent Shopify and watch them share their screen.

The moment you’re tempted to say “Oh, first you have to…”, write down that step.

Take the empty spreadsheet.
Ask your colleague to open the store’s orders for the dates they selected in the app.
Compare that list with the file, then check the promises in your App Store listing.

- **No orders in the store.** Does the app explain why the file is empty? Ask the person preparing the demo to show how to try the export with [Shopify test data](https://shopify.dev/docs/apps/build/stores/generated-test-data).
- **An order that’s missing from the file.** Ask the developer to follow that order through the export. Hold the submission until the file shows the right order and amount.
- **The right order, but no tax breakdown in the file.** If the listing promises a tax breakdown, either deliver it or correct the claim in the listing, screenshots and video.

## When are better instructions enough?

If the only missing step is how to find a test order, updating the instructions may be enough.
But ask yourself **whether a paying merchant would get stuck here too**.

One [Shopify app developer](https://community.shopify.dev/t/app-store-review-paused/39283) initially thought the reviewer had left a required field blank.
It turned out you could type a value into that field and see it on screen, but the app wouldn’t accept it until you pressed Enter.
The developer changed the field to accept the value automatically.

How many merchants would ever read the instructions you sent to Shopify?

There’s another problem you can catch without reading a line of code.
On the day you plan to resubmit, open a fresh browser session and follow the instructions yourself.
If the app requires a login, can you reach every feature with the dedicated test account?
What happens if the app sends a sign-in code to your developer’s phone?

Your reviewer can’t finish that step alone.
Get the team to fix test access before you resubmit.
Check that the demo video shows setup and the main features in English or with English subtitles.
[Shopify’s requirements for the video and login details](https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements) are in sections 4.5.3 to 4.5.5.

## What if you can’t reproduce the problem?

Find the smallest missing detail that would change your next test.
For the export, I’d ask whether the reviewer could see any orders in Shopify for the dates they selected.

If the dashboard offers a comment box for that requirement, explain what you tried and ask your question there.
If you suspect a specific testing mistake on a paused submission, [Shopify staff have advised contacting Support](https://community.shopify.dev/t/app-review-rejections/39677) while signed in to your Partner account.

Include the disputed requirement, your original instructions and a screenshot or short recording from the version Shopify reviewed.
Point to the step where the results differ.
Any resubmission date still applies while Shopify looks into it.

## How much retesting is worth paying for?

I’d start with a focused retest when the team can explain what went wrong and show that the fix works on a fresh store.

Ask what else the change could affect.
Suppose the team fixed the empty spreadsheet by making the export include every order.
The file is full now.
It also includes last month’s orders when you only asked for yesterday’s.

**Give the tester one order that belongs in the file and one that must stay out.**
That second order can catch a fix that looks convincing in a demo.

Apply the same idea to other parts of the app.
If the team changed setup, try [uninstalling and reinstalling on a test store](https://shopify.dev/docs/apps/launch/app-store-review/pass-app-review).
If it changed the payment screen, check what happens when a merchant declines a plan as well as when they accept, using test billing.

I’d pay for an independent review if each submission turns up a different problem or the app only works on a store your developer prepared.

Ask for a report against the requirements that apply to your app.
It should distinguish what passed, what failed and what the tester couldn’t check.
Ask them to explain any requirement they’ve ruled out.
For each failure, ask for the steps, a screenshot or recording and the person responsible for fixing it.
Before agreeing to the price, check whether it includes a second test after the fixes.

## What should you send back to Shopify?

For each issue, explain what changed and how to verify it.
Here’s a sample reply for the export app, assuming the team added a message for empty date ranges and checked it on a fresh store.

> Pick a day with no orders and click Export. Instead of a blank file, you should now see “No orders found” and an option to change the dates. Next, try a day with one test order. If the store is empty, our updated video shows how to create one. Click Export again. The file should contain just that order, with the same number and total you see in Shopify.

Have someone follow the revised steps on the version you’re submitting.
Check that the listing, video and test account still match it.
In the [dashboard’s review section](https://shopify.dev/changelog/posts/new-app-submission-experience-in-the-partner-dashboard), mark each flagged requirement resolved once you’ve verified it.

I’d send it back when every flagged issue is resolved, a new tester can finish the task unaided and the dashboard allows resubmission.
If the demo still starts with “Let me set that up for you,” I’d ask to see that part first.
