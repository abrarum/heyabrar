---
title: "Why Is My RAG Chatbot So Slow? What to Fix First"
slug: slow-rag-chatbot
description: "A customer waits 12 seconds for a reply. Would a faster AI model help? Here’s how to find out where the time goes before you pay for an upgrade."
category: rag
service: rag
caseStudy: adac-rag-semantic-search
author: abrar
status: published
publishedAt: 2026-12-13
coverImage: /blog/slow-rag-chatbot/waiting.svg
coverAlt: "A customer asks the chatbot, “Can I cancel for free?” The typing dots are still on screen."
tags: [RAG, chatbot response time, document search, AI latency, timeouts]
---
Suppose a hotel guest asks your chatbot, “Can I cancel for free?”
The answer takes 12 seconds.
Your developer suggests a model that writes twice as fast.

Would that get the wait down to six seconds?

Say the chatbot spent nine seconds finding the cancellation policy and three writing the reply.
Cut the writing time in half and the guest still waits 10.5 seconds.

Before paying for a faster model, **ask your team to put a quick reply next to a slow one and show you where the extra seconds went.**

## What took 12 seconds?

A chatbot that answers from your documents looks up the relevant information, then gives it to an AI model to write a reply.
That’s the idea behind retrieval-augmented generation (RAG).

Here’s a simplified example with made-up times for the same question about the same booking.
The chatbot already has the booking details, shows the whole reply at once and stops waiting after 15 seconds.

| Attempt | Find policy | Write reply | Guest sees |
| --- | --- | --- | --- |
| Usual | 1 sec | 3 sec | Reply at 4 sec |
| Slow | 9 sec | 3 sec | Reply at 12 sec |
| Failed | Still looking | Never started | Error at 15 sec |

Both replies took three seconds to write.
The search went from one second to nine.
That accounts for the entire eight-second delay.
On the failed attempt, the model never even got the question.

For your own chatbot, start with the time the customer asked the question and a copy with personal details removed.
Here’s the message I’d send the developer.

> Can you compare this with a similar question that got a quick reply?
> How long did the question sit in line before work began?
> How long did the search take?
> When did the model receive the policy, and when did it start writing?
> When could the guest first see the fee and deadline, and when did the full reply appear?
> If it failed, what was still running?

If nobody can tell, ask the team to [record the start and end of each step](https://docs.nvidia.com/rag/latest/query-to-answer-pipeline.html) on the next few requests.
Engineers call that record a trace.
Include any calls to other systems, such as the time spent fetching the booking.
When two steps run at the same time, count the overlap only once.

## Why is it slow only sometimes?

Look for what the slow requests have in common.

**It happens at busy times.**
Check how long the question sat in line before the search started.
If requests pile up while the system updates its documents, try moving that job outside busy hours.
If the queue still grows, test extra capacity with the same number of people asking questions at once.

**It started after an update.**
Compare the same question before and after the change.
Did the new version add a second search or call another service?
Try turning off just that change in a test environment and check both speed and accuracy.

**The chat keeps giving up after 15 seconds.**
That cutoff is a timeout.
Ask which part of the system stopped waiting and what was still running.
If the system started a second search while the first was still running, test with that automatic retry turned off.
[Repeated attempts can add work to an already busy service](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/).
If the search reliably finishes at 16 seconds, a longer limit could prevent the error.
You’d still have a guest waiting at least 16 seconds.

## Which fix is worth paying for?

When replies are slow even on a quiet morning, follow one question from the search to the guest’s screen.

**Finding the right document takes most of the time.**
Check whether the chatbot searches every hotel’s policies when it already knows which one the guest booked.
Try searching that hotel’s policies plus any rules that apply to the whole chain.
Make sure a special rate with a different cancellation deadline still turns up.

**The search finishes quickly, then nothing happens.**
Ask how much text goes to the model before it starts writing.
It might be reading the entire hotel handbook.
[Large amounts of text can slow the first response](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/latency#prompt-size).
Try sending just the relevant passages, including exceptions, and time the wait for the first words again.

**Writing takes most of the time.**
Read the answer.
If the guest gets five paragraphs of terms, try one sentence with the deadline and fee, followed by a link to the policy.
If the model still takes most of the time to produce a short answer, **that’s when I’d test a faster model** on the same questions with the same policy text.

**The model has started replying but the chat is still blank.**
Have the team compare when the server sends the text with when it appears on the customer’s screen.
If the chat holds the reply until the last word, try showing each part as it arrives.
That’s called streaming.

## How soon can the customer act?

To see what streaming changes, I displayed the same scripted reply two ways on a test page in my browser.
I set the arrival times myself, so this tested the display without a live AI model.

The first version showed each sentence as it arrived.
After one second it said, “I checked the cancellation policy.”
At two seconds it added, “You can cancel for free until 6 pm today.”
The last sentence explained where to cancel.

The second version waited for all three sentences.
Across three runs, **the deadline appeared at about two seconds in the first version and four in the second**.
Both replies finished at four seconds.

That’s why I’d time the first useful sentence as well as the full reply.
If the guest needs a final fee calculation before they can act, showing a greeting earlier buys them very little.

## How do you know the fix worked?

Start with how long your customers are willing to wait.
For a cancellation question, measure from the moment the guest presses Send until they can see the fee and deadline.

Look at past chats where guests switched to a person while waiting.
Suppose those requests for help jump after eight seconds.
I’d try to get the fee and deadline on screen within six seconds, giving guests a couple of seconds to read them.
Then I’d check whether fewer guests actually need to switch.
If you don’t have that history, watch a few customers try the task and note when they give up or reach for another option.
Use that as a starting point.

With a target in mind, run the same mix of everyday questions, slow ones and previous failures before and after the fix.
Change one thing at a time.
Check the busiest hour separately so quick replies overnight can’t hide a lunchtime problem.

For each version, count four outcomes separately.
How many answers were **correct and on time**, correct but late, wrong, or lost to a timeout?

Here’s how a faster chatbot can fool you.
Suppose the old version got all 100 questions right, but 20 replies came late.
The new one gets 90 right on time and the other 10 wrong.
You’ve gone from 80 timely, correct replies to 90, and now ten people have bad advice.

Before signing off, review every question the new version got wrong that it used to get right.
Investigate any new timeouts, too.
For the hotel, I’d include two bookings, one still eligible for free cancellation and one with a nonrefundable rate.
If both guests get a quick “Yes,” the upgrade fails.

Once the answers and reliability hold up, put a price on the improvement.
For example, an extra $200 a month for 1,000 more correct replies delivered in time works out to 20 cents each.
Would that save enough staff time or lost bookings to justify the bill?
