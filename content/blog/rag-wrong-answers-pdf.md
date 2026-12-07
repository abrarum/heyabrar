---
title: "Why Your AI Chatbot Gives Wrong Answers Even With the Right Documents"
slug: rag-wrong-answers-pdf
description: "Your chatbot cites the right policy and still promises the wrong thing. Trace one bad answer to five possible causes and decide whether a better model would help."
category: rag
service: rag
caseStudy: adac-rag-semantic-search
ctaLabel: Review a wrong answer with me
author: abrar
status: published
publishedAt: 2026-12-07
coverImage: "/blog/rag-wrong-answers-pdf/express-shipping.svg"
coverAlt: "The shipping policy says express delivery costs $12. The chatbot tells the customer it’s free."
tags: [RAG, chatbot wrong answers, document search, AI customer support, troubleshooting]
---
Imagine a customer asking your chatbot a quick question before checkout.

> My order is $75. Is express shipping free?

The chatbot replies, “Yes! Orders over $50 qualify for free shipping.”

Then checkout adds $12.

Your support team opens the shipping policy the chatbot linked to.
It’s the right page.
**Standard shipping is free on orders over $50.**
**Express shipping always costs $12.**

So why did the chatbot promise free express shipping?

I’d start by asking your team for **the exact words the AI saw when it answered**.
That one detail can change what you spend the next week fixing.

## Could you answer from the same information?

Many chatbots search your documents and send a few relevant passages to the AI that writes the reply.
You can click through to the whole policy.
The AI might have seen just one sentence.

Take a conversation your team had to correct.
Here’s what I’d ask the person who manages the chatbot.

> Can you show me the customer’s question, the exact passages we sent to the AI and its original reply, with customer details removed?
> Please include the source and date of each passage.

First, check that the AI’s original reply matches what the customer saw.
If the AI said “$12” and your app displayed “free,” ask your team to check whether the app reused an earlier answer.

If the replies match, set the original document aside for a minute.
Read just what the AI received.

If all you saw was “Orders over $50 qualify for free shipping,” would you know what to tell someone asking about express delivery?

That sentence tells you the order is large enough.
It says nothing about express delivery.

Here are five ways that same $12 mistake can happen.
Look for the one that matches what you found.

## 1. The app misread the document

Suppose the shipping rates appear in a table.
On the page, “Free” sits under Standard and “$12” sits under Express.
In the text your app saved, the column names appear after the prices.
Now it’s hard to tell which price goes where.

**Compare the original page with the first copy your app made when it read the file.**
If the labels are already out of place, try a setting that preserves the layout, or write each rate as a complete sentence.

We tested this with a PDF we made for two fictional subscription plans.
We gave an AI model called Qwen 3.5 the full text of the page, so it didn’t have to search for anything.

It got both month-to-month prices right but couldn’t give either rate for customers paying a year up front.
The prices were there.
The words “Annual billing” had ended up below them.

~~~diagram
/blog/rag-wrong-answers-pdf/reading-order.svg
The heading belongs above the discounted prices. When we copied the PDF into plain text, it landed below them. Only the Premium plan is shown here.
~~~

We put those two words back above the prices and kept the questions, numbers and model instructions the same.
Qwen got all four prices right.

That’s one model and one page.
You can [compare the original text, the corrected version and the model’s replies](/downloads/pdf-model-results.txt).
When you check your own price list, try asking about both rates.
Testing only the month-to-month option would have missed the problem entirely.

## 2. The chatbot found the rule and missed the exception

This time your app saved the shipping policy perfectly.
But the passage it sent to the AI ends at “Free shipping on orders over $50.”
The next line says “Standard delivery only.”

That’s the difference between finding the right page and finding enough of it to answer the question.

Ask your team to check where that second line dropped out.
Did the search return only the first line?
Or did it return both, only for the app to cut the passage short before sending it?

If your app splits the policy into short sections for search, ask your team to keep the offer and its limits together.
This is a small change to how the app divides up a document, a step called *chunking*.
Here’s what I’d want the chatbot to find in a single passage.

> Orders over $50 get free standard shipping. Express shipping costs $12 on every order.

If search already returns both sentences but the app cuts off the second one, changing where you split the policy won’t help.
Make room for the whole passage in the text your app sends to the AI, then repeat the question and check that both sentences arrive.

## 3. The chatbot is quoting an old policy

There’s a giveaway worth looking for.
**Was the wrong answer ever right?**

Maybe you offered free express shipping during a holiday sale.
The promotion ended, your team updated the website and the chatbot kept quoting the offer.

Compare the passage from the failed conversation with the policy in effect on the day the customer asked.
Check the dates inside the offer, too.
An expired promotion can still be on a page someone updated yesterday.

If the chatbot is searching an old copy, refresh it.
If you need to keep past offers for customer support, give each promotion a start date and an end date.
For a shopper at checkout, have search return only offers valid today.
For a past order, use the date the customer placed it.
That’s one use of *metadata filtering*.

Try asking about two identical $75 orders, one placed on the last day of the sale and one placed the next day.
Only the first should qualify for free express shipping.

## 4. Two current documents disagree

Your shipping guide says express delivery costs $12.
Your store’s FAQ says “All delivery options are free on orders over $50.”

Both pages are live.
Both were updated this week.
Which one should a support agent follow?

If your team needs to ask the shipping manager, the chatbot needs that decision too.

Have the policy owner confirm which rule applies, correct the other page and make the approved guide the source for shipping rates.
Until the conflict is resolved, send the question to support instead of letting the chatbot promise a discount.

## 5. The AI has the right rule but applies it to the wrong situation

Now suppose the AI received the complete, current policy.
There’s no competing offer.
It still told the customer express shipping was free.

Try a small experiment.
Give the same model just the approved policy and keep your chatbot’s instructions in place.
Ask these questions in separate conversations.

- “My order is $75. Is standard shipping free?” Expect **yes**.
- “My order is $75. Is express shipping free?” Expect **no, it costs $12**.

Only one word changed.
If the chatbot says yes twice, you’ve found a distinction it’s failing to make.

Check what you’ve told it to do.
An instruction like “Always tell customers about free shipping when their order exceeds $50” could steer it toward the wrong answer.
Try asking it to identify the shipping method before quoting a rate, then repeat both questions.

If it got both right as soon as you gave it the policy alone, keep the original instructions and add the other passages back one at a time.
See which one changes the answer before you change the model.

Once both answers are right, save those two questions and their expected answers.
Run them automatically whenever you change the chatbot’s instructions or switch models.
These *regression tests* can flag the same mistake if it comes back.

## When is a better AI model worth paying for?

I’d compare models when the current one still makes the same mistakes with clear instructions and the right information in front of it.

Start with questions your support team has actually had to correct.
Add similar questions the chatbot already handles well so you can spot what gets worse.
Have a support lead write down what a good answer must include before anyone sees the results.

Give both models the same questions, passages and instructions.
Hide the model names and ask the support lead which replies they’d send unchanged.
Count costly mistakes like promising a discount separately from minor wording issues.
Compare the cost per conversation and how long customers wait, too.

One last question belongs in that test.

> My order is $75. Is shipping free?

This time the customer hasn’t picked a shipping method.
Here’s the reply I’d want them to see.

> Standard shipping is free on your $75 order. If you choose express, it’s $12.

If both models get this right once they see the full policy, I’d spend the money on getting that policy to the chatbot every time.
If only the new model reliably handles the exceptions, compare its extra cost with what your team spends putting those mistakes right.
