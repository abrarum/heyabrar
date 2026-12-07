---
title: "Should You Fix or Rebuild Your AI-Built App?"
slug: ai-mvp-audit
description: "Before you approve a rebuild, ask for a demo of what breaks. Use this founder’s checklist and a worked quote comparison to decide what’s worth keeping."
category: ai-architecture
service: ai-architecture
caseStudy: marc-o-polo-cms-migration
ctaLabel: Get a second opinion
author: abrar
status: published
publishedAt: 2026-12-07
coverImage: /blog/ai-mvp-audit/repair-or-rebuild.svg
coverAlt: "Keep what works for customers. Fix a problem you can isolate. Consider rebuilding when changes reach most of the app."
featured: true
tags: [AI MVP audit, Lovable, AI-built apps, startup costs, software development]
---
You built an app in Lovable, showed it to a few customers and found someone to help you launch.
Their first estimate includes six weeks to build it all over again.

**Before you agree, ask them to show you what breaks and price the smallest safe fix.**
I’d keep the parts customers already use and repair a problem I can isolate.
I’d consider starting over if the same problem affects most of the app and replacing it would be safer or cost less.

## Keep, repair, partially rebuild or start over?

Think about the last time you changed the app because a customer got stuck.
Maybe you added a way to reschedule an appointment without calling the front desk.
Or you made sure the receptionist could see who was still waiting for a reminder.

Those little decisions are easy to leave out of a rebuild quote.
You might end up paying twice to learn what your customers already taught you.

Before your next call, take five minutes to list three things the new version must still do.
Ask the developer to include them in both estimates.

| What you see | What I’d do |
| --- | --- |
| Customers can finish the task safely. The developer prefers a different tool. | **Keep it.** Ask which planned change the current tool would prevent. |
| One specific action fails. | **Repair it.** Ask for a price and a demonstration of the fix. |
| The same feature keeps breaking, but the rest works. | **Consider a partial rebuild.** Replace that feature and keep the rest. |
| The same problem affects most of the app. | **Price a full rebuild.** Compare it with replacing parts in stages, including the cost of moving existing customers. |

## Seven signs your app needs a closer look

**Pause the affected feature and get help immediately** if either of these happens.

1. Someone can see another customer’s private information.
2. Customers get charged but receive no order, booking or access.

For a privacy issue, limit access and ask a qualified reviewer to investigate what was exposed.
If you’re using Lovable, its [security checks](https://docs.lovable.dev/features/security) can help locate potential problems.
A clean scan alone can’t tell you who saw what.

**Ask for a review before spending more on fixes** if you recognize any of these patterns.

3. Changing the checkout page breaks an unrelated feature, such as sign-in.
4. The same error comes back after several rounds of AI prompts.
5. You avoid publishing updates because you can’t predict what will stop working.
6. Nobody can show you how to restore customer records if an update goes wrong.
7. Each small change takes longer and costs more than the last one.

One of these signs is enough to ask a question.
None tells you on its own how much of the app needs replacing.

## Two people book the same appointment. How much needs fixing?

Imagine you run a small studio.
Two people choose Tuesday at 10 am on your booking page.
Both receive a confirmation, but you have only one trainer.

You know the immediate problem.
Someone is going to show up for an appointment you can’t honor.
Contact both customers to resolve the clash and pause new bookings for any affected slots while you investigate.

**The first thing I’d ask to see is the trainer’s calendar.**

If there’s **one booking**, the second customer may have received a confirmation by mistake.
Ask the developer to show when the app sends that message.

If there are **two bookings**, changing the email won’t free up the trainer.
Ask the developer to try booking the same time from two phones using test accounts.

Either way, you can describe what a successful repair looks like.
One person gets the appointment.
The other sees that the slot is taken and can choose another time.
The trainer sees one name.

That’s enough to ask for a repair estimate.
If double bookings keep returning after repairs, ask about a middle option.
What would it cost to replace just the booking calendar and reconnect it to your existing customer profiles, reminders and attendance history?
That’s a partial rebuild.

## When would I take a rebuild seriously?

Suppose you now want to sell the booking app to other studios.
Each owner needs to see only their own clients.

During a demo with two test studios, the developer shows that one owner can find the other’s clients in search.
Then the same names turn up in emailed reminders and downloadable attendance lists.

**I’d stop the rollout to other studios.**
Even a perfect booking calendar won’t protect a client whose information goes to the wrong owner.

Here’s the question that would change my recommendation.

> Can you fix who gets to see each client in one place, or do you have to change every screen, email and download separately?

If the developer says one change protects everything, ask to see it work across all three examples.
If every feature needs separate work, ask the developer to try one small change first and use what they learn to estimate the rest.
That gives you a reason to compare a rebuild with a gradual replacement.

## How I tested a replacement before committing to it

Five months into a relaunch at [Marc O’Polo](/work/marc-o-polo-cms-migration), the marketing team still needed developers to make routine changes to the storefronts.
Switching the publishing system would affect 37 storefronts in six languages.

Within 48 hours, I’d built a working version of a representative homepage in the proposed system.
Editors could see how they’d change a campaign and preview it before publishing.
That side-by-side comparison helped the team decide to switch.
We moved all 37 storefronts over in 14 days.

For your booking app, I’d borrow the test.
Ask the developer to make one appointment slot work in a test version of the proposed calendar.
Have the receptionist reschedule it, cancel it and check the reminders.
If the new calendar makes those jobs harder, you’ve learned that before paying to move every booking.

Sometimes the best thing to preserve is the way people already work.
On [MintFit](/work/mintfit-ai-coaching), coaches rewrote otherwise sound AI workout plans because the exercise names ignored 15 years of studio shorthand.
We needed to change the language in the drafts so coaches could use them.

## How to compare two quotes that cover different work

Imagine you receive a $4,000 repair quote and a $6,000 rebuild quote.
You have $6,000 available.
Can you afford either option?

Here’s a fictional example of what you might learn after asking both developers to include everything needed to reopen bookings.

| Work included | Repair | Rebuild |
| --- | ---: | ---: |
| Development | $4,000 | $6,000 |
| Move existing bookings and client records | No move needed | $1,500 |
| Test reminders and cancellations | Included | $750 |
| Support during the switch | $500 | $500 |
| **Total to go live** | **$4,500** | **$8,750** |

The gap grew from $2,000 to $4,250.
Only the repair fits your budget, assuming both options meet the same safety requirements.

Now ask how long customers would be unable to book and who would handle appointments during the switch.
If either estimate leaves that open, you still have a cost to work out.

If a rebuild is supposed to make future changes cheaper, have both developers price the same next request, such as adding a waiting list.

## A founder’s AI MVP audit checklist

Your minimum viable product (MVP) is the first version of your app that customers can use to get something done.
An audit is a review of that version to help you decide what to keep, fix or replace.
You can use this checklist yourself during a call with a developer.
Tick an item when you’ve seen enough to explain the answer to a business partner.
Leave anything uncertain unchecked and use it as a follow-up question.

~~~checklist
What do I know about my app?
I can name the customer tasks we need to preserve.
I’ve seen the problem or the missing feature demonstrated.
I know who could be affected and what we should pause.
I know who controls the app and how to get a copy of our customer records.
I’ve seen a smaller repair estimate or heard why that repair would be unsafe.
I know how we’ll test the result before customers use it.
~~~

Your ticks reset when you reload the page.
For a record you can keep, download the sheet and open it in any text editor.
Fill in the customer task before the call, then compare the cost of a repair, a partial rebuild and a full rebuild.
The booking example shows how to complete the first section.

~~~resource
Compare a repair with a rebuild
/downloads/ai-mvp-audit.txt | Download the editable quote comparison and questions (TXT)
~~~

## What should you ask for next?

~~~decision
Choose your next step
Can the developer show a customer problem or a requirement the app can’t meet? | next | Ask for a demonstration before approving any replacement work.
Can a small fix solve the problem safely? | Ask for a targeted repair estimate and agree on how you’ll test the result. | next
Could they replace just the failing feature and keep the rest? | Request a partial rebuild estimate and test how the replacement works with existing features. | next
Have they shown why the same problem affects most of the app? | Compare gradual replacement with a rebuild. Include data transfer, testing, downtime and support. | Pay for a small investigation of the uncertain part before committing to a full rebuild.
~~~

Here’s a message you can send to the person who proposed the rebuild.

> Before I approve the work, could you walk me through one customer task that fails or one thing the current app can’t do?
> What would you keep, and what would it cost to fix just the affected part?
> If that would be unsafe or more expensive, could you show me why?
> Please include moving our existing records, testing, downtime and support in the estimate.
> How will we check together that the problem is fixed?

## Can a developer take over my Lovable app?

Yes, and you can often keep using Lovable while they work.
[Lovable’s GitHub integration](https://docs.lovable.dev/integrations/github) lets a developer work on a shared copy of your code and sync changes back to Lovable.
Agree on who will make edits, who will check them and who can publish.
Ask for a small demonstration first, such as changing the wording of a booking confirmation and showing you the change in Lovable.

**Moving your code and moving your customers are separate jobs.**
If a proposal says “move off Lovable,” ask whether it includes the records, uploaded files and sign-in system or just the app people see.
[Lovable’s hosting guide](https://docs.lovable.dev/tips-tricks/deployment-hosting-ownership) explains what can move separately.
Before switching, have the developer show you that a test customer can sign in, find an existing booking and change it.

## Questions founders ask before hiring someone

~~~faq
Does building my app with Lovable mean I’ll have to rebuild it?
No.
The important question is whether your app can do what your customers need safely and whether someone can maintain it.
For example, ask a developer to make one small change in a test copy and show you that existing bookings still work.
~~~

~~~faq
When should I stop trying to fix it with AI prompts?
If a fix keeps disappearing or breaks something else, save an example and ask a developer to trace the cause before trying another change.
For billing or privacy problems, pause the affected feature and get help right away.
~~~

~~~faq
Will my customers lose their accounts in a rebuild?
That depends on how accounts are moved.
Ask whether customers will need to reset passwords, how the team will check existing records and how it will restore service if the move fails.
Get those answers in writing before approving the switch.
~~~

~~~faq
Can someone review my app without seeing real customer data?
You can start with a screen share and a copy containing invented customers.
Ask the reviewer to list what they could verify and what they still need to check in the live app.
If they ask for more access, have them explain which question it would answer.
~~~

~~~faq
When is it worth paying for a second opinion?
I’d get one if the proposed rebuild would use most of my budget and I still couldn’t explain why a smaller fix would fail.
Agree on a separate price for the review and ask for written findings you can take to another developer.
~~~

## Already have a rebuild quote?

Bring the estimate and a short walkthrough of the customer task you’re worried about.
Remove private details first.
I can give you an independent second opinion on what’s worth keeping, what needs immediate attention and which parts of the quote I’d challenge before you sign.
