---
title: "RAG or Fine-Tuning for Company Documents?"
slug: rag-vs-fine-tuning
description: "Use a purchasing request to test whether your AI needs better access to current policies or training on past decisions. Then work out whether the training pays for itself."
category: rag
service: rag
caseStudy: adac-rag-semantic-search
author: abrar
status: published
publishedAt: 2026-12-11
coverImage: /blog/rag-vs-fine-tuning/purchase-request.svg
coverAlt: "An employee wants to buy an $800 office chair and asks whether Finance needs to approve it."
tags: [RAG, fine-tuning, enterprise search, company documents, internal knowledge assistant]
---
An employee wants an $800 office chair.
Does Finance need to sign off?

Suppose your company just raised its approval threshold for office equipment from $500 to $1,000.
Yesterday the answer was yes.
Today it's no.
You'd want a purchasing assistant to get that right the day the rule changes.

Now look at the purchasing team's inbox.
Someone writes, “Same design tool as last year, six more seats.”
An experienced buyer recognizes an existing software contract and sends the request to the person who manages it.
The assistant keeps sending requests like this to the team that assesses new suppliers.
It has the right policy in front of it, yet someone keeps having to move the ticket.

Those two problems call for different investments.
For the chair, let the assistant look up the current policy before answering.
That's **retrieval-augmented generation (RAG)**.
For the inbox, you might **fine-tune** a model by training it on requests that buyers have already routed correctly.
I'd pay for that training only after a simpler approach has had a fair trial and the time spent correcting mistakes justifies the cost.

## Can employees finish the job with search?

Sit with someone who fields purchasing questions and look at the last few requests.
If employees mostly want the expense form or the latest policy, a search result that takes them straight there may finish the job.

If they keep asking how a rule applies to a particular purchase, try this vendor demo.
Put a fictional equipment policy in a test folder in the document system employees actually use.
Use the same document connection and user groups you'd use after launch.
Ask about the $800 chair, raise the threshold, archive the old page and ask again.

A good answer identifies whether Finance approval is required and links to the sentence in force.
Have the vendor show which passage reached the model and how long the update took.
Agree with the policy owner on an acceptable delay.
If the assistant receives both rules without knowing which applies, fix that first.
In a small local keyword-search test with these fictional policies, searching the archive alongside current pages returned both limits.
Filtering for current staff pages returned just the $1,000 rule.
That test checked search results.
Try the question itself in the vendor demo.

Before buying, repeat the comparison with real questions the vendor hasn't seen and a representative collection of approved documents.
Include similar policies for two offices and a question the documents leave open.
Ask purchasing to mark the governing source in advance.
Give staff the same tasks with search and with the assistant, then compare their decisions and how long they took. [AWS guide to retrieval and fine-tuning](https://docs.aws.amazon.com/prescriptive-guidance/latest/retrieval-augmented-generation-options/rag-vs-fine-tuning.html)

## Can an employee still see a buyer-only answer after changing roles?

Let a test employee join the buyers group and ask who handles discount disputes.
Put the answer in a fictional buyers-only note.
Then have your administrator remove the employee from the group through the usual account system.
Time the change and ask again in a fresh chat.

The employee should still see the equipment policy.
The assistant should no longer receive the restricted note or reveal its contents.
Ask to see the search results for that employee.
A missing citation alone tells you very little.
Repeat in an existing chat and agree how past messages and saved answers will be handled after an access change. [Microsoft guide to document-level access](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview)

Apply this check even if the vendor offers to train a model for you.
Keep buyer-only facts in the permissioned document system.
A group membership change can't selectively remove a fact from a trained model for one employee.

## Would training actually reduce the work in the purchasing inbox?

Pull up the last few requests someone had to forward to a different team.
If the request form already has an accurate supplier ID and a contract number, an ordinary rule can send it to the contract owner.
Try that before you ask for a training quote.

The interesting cases arrive as free text.
For the fictional purchasing team above, these are three decisions an experienced buyer might make.

| Request as it arrives | What the buyer should do |
| --- | --- |
| “Same design tool as last year, six more seats.” | Check the supplier record. If there's an active contract, send the request to its owner. |
| “We'd like to trial a tool from a vendor we've never used.” | Send it to the new-supplier team for review. |
| “Can we get six design licenses?” | Ask which tool and supplier. There's too little information to pick a team. |

Give the existing model the current routing instructions, the permitted supplier records and a few worked examples.
Use a separate set of recent requests to see where it still fails.
If buyers disagree on the right destination, settle the rule first.
If the assistant can't see the contract record, fix access to that record.
Training is worth a trial when buyers agree, the information is available and the same kinds of misrouting still create work.

For that trial, have buyers label past requests with the correct destination or follow-up question.
Keep a separate batch from later weeks out of training, including unusual requests.
Keep copies of the same ticket together so an almost identical example can't appear on both sides.
Compare the original and tuned models on that batch, using the same instructions, source records and tools.
Let buyers score both sets of recommendations before either version sends a ticket anywhere.
Count corrections and time them.
Track skipped reviews separately.
A request that bypasses required approval can look fast while creating a much bigger problem. [Google's supervised tuning guide](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/gemini-use-supervised-tuning)

This is where a combined system can earn its keep.
Retrieval supplies the contract status and policy in force today.
Training helps the model recognize which step an employee's wording calls for.
Your purchasing system still enforces the actual approval.

## What would make the training bill worthwhile?

Here's an illustrative purchase decision you can redo with your own figures.
Suppose buyers test both versions on the same 100 unseen requests.
The original needs 18 routine routing corrections and the tuned version needs six.
Assume both meet the team's requirement for mandatory reviews.

At 1,000 similar requests a month, that difference projects to **120 fewer corrections**.
If each correction takes five minutes, that's ten hours back.
At $40 per hour, the recovered time is worth **$400 a month**.

Now suppose preparing examples, training and testing costs $2,000 upfront.
Ask for the monthly difference in model charges and the time someone will spend reviewing examples and retesting after changes.
Suppose together those add $150 a month over the simpler version.
That leaves $250 in monthly value.
At that pace it takes **eight months** to recover the setup cost.
These are example figures.
Use measured correction time, likely volume and your vendor's quote before signing.

I'd buy the tuned version at that volume if the team can use the recovered hours, the quality holds on fresh requests, and the tool will be in use long enough to earn back the investment.
At 250 requests a month, the same improvement recovers only $100 of time.
The $150 monthly premium alone would put me off.

Bring one changed policy and a batch of recently rerouted requests to the vendor meeting.
The first tells you how the assistant gets a current answer.
The second shows how much time better routing could give your team back.
