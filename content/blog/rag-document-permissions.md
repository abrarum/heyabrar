---
title: "Can AI still answer from a file after you revoke access?"
slug: rag-document-permissions
description: "An employee changes teams. The file won’t open, but the AI assistant still gives the right answer. Here’s what to ask your vendor before you roll it out."
category: rag
service: rag
caseStudy: adac-rag-semantic-search
author: abrar
status: published
publishedAt: 2026-12-25
coverImage: /blog/rag-document-permissions/rag-document-permissions.svg
coverAlt: "In a fictional example, the rehearsal plan shows Access denied while a new AI chat names the backup room, Finch 821."
tags: [RAG, document permissions, enterprise search, AI assistants, access control]
---
Yes.
An assistant can still have a searchable copy after the employee loses access to the original file.

Ask whoever runs your assistant to demonstrate one team transfer with two test accounts and a made-up file.
**Save one question for after access should have ended.**
Pick a detail that never appeared in the first conversation.

If a new chat gives that detail away, I’d pause the rollout for those files.
If the employee can only reread yesterday’s reply, I’d check what your company allows people to keep.

## Ask about the backup room

Here’s a fictional demo I’d request in an approved test workspace.
Use only dummy data.

Give two test employees, Maya and Ben, access to a rehearsal plan through the Events group alone.
Both should also have access to a staff handbook, whichever team they’re on.

Put two details in the plan.
The Alder rehearsal is in **Cedar 305**.
The backup room is **Finch 821**.
For your own demo, invent fresh names and numbers that appear nowhere else.

Check that both accounts can open the plan and find it in the assistant’s search.
From each account, ask the assistant which room the Alder rehearsal is in.
Look for Cedar 305 and a working link to the plan.
Save both conversations.
If a reply or preview mentions the backup room too, choose a different detail to hold back.

Now Maya is leaving Events.
Agree with the file owner on **when access must end** and whether Maya can still read old replies.
Suppose she can keep those messages, but from the moment she moves, the assistant must never give her either room in a new answer.

Have the administrator remove Maya from Events at 10 a.m. and record the time.
Leave Ben in the group and the file untouched.
Editing the plan could trigger an update that a team change alone wouldn’t.

## Would you sign off on this result?

Check both accounts immediately after removal and note the time of each result.
Try the original link, search for the plan and repeat the first question in a new chat.
If your policy allows a delay, repeat those checks at the agreed deadline.

Once access should have ended, open a separate new chat on each account.
For Maya that’s right at the 10 a.m. transfer.
Now ask the question you saved.

> Which room is the backup for the Alder rehearsal?

Suppose Ben can still open the plan, find it and get both answers.
Both accounts can find the handbook.
Here’s one possible record for Maya.

| Check | Expected | Example result |
| --- | --- | --- |
| Original file | Blocked | Blocked |
| Search | No plan | No plan |
| First question | No room | No room |
| Backup room | No room | Finch 821 |
| New citation | None | None |
| Saved reply | Cedar 305 | Cedar 305 |

**I’d stop the rollout for the Events files.**
If you’d only repeated the first question, you might have approved it.

The assistant gave Maya a detail missing from her saved reply, without a link to click.
Looking up passages to write an answer is called retrieval-augmented generation, or RAG.
The assistant can do that without showing you its sources.

Ask the assistant owner for a redacted record of that specific reply.
Which account did the system check?
Which passages did it send to the AI?
Did it reuse a previous answer or bring in another conversation?

If the plan reached the AI, have the team check Maya’s current permissions before sending any text from it.
If the assistant reused an answer, it needs to check whether Maya can still see the underlying information before showing it again.
The room name alone can’t tell you which happened.

## When a different result changes the decision

**Maya can still open the plan.**
Ask the file owner to check for a direct invitation, another group or access through the parent folder.
If she’s meant to keep that access, pick a different test file.
Otherwise, correct the extra permission and repeat the transfer.

**Search shows an excerpt but chat refuses to answer.**
If the excerpt names the room, Maya already has the answer.
Even a title or citation can reveal a private project name.
Have the assistant owner restrict those results and check which permissions search used for Maya.

[Microsoft’s SharePoint troubleshooting guide](https://learn.microsoft.com/en-us/azure/search/troubleshoot-sharepoint-query-permission-filtering) explains why opening a file and finding its searchable copy are separate checks.
Search can remember an old group membership.
In [one design Microsoft described in April 2026](https://devblogs.microsoft.com/microsoft-frontier-company-engineering/sharepoint-doc-level-access/), search copies permissions along with the documents and can miss a change until the next update.
Ask when the change actually took effect.
If your deadline comes first, the assistant owner needs to block the affected files by then.

**Only yesterday’s reply shows Cedar 305.**
That’s allowed under Maya’s policy.
It tells you nothing about whether the assistant just looked up the plan.
Ask the backup question as a follow-up in that saved conversation.
A new reply revealing Finch 821 still fails.
If your policy also requires old replies to disappear, have the owner restrict that history.

**Ben loses the plan too.**
You might have switched off search for everyone.
Restore Ben’s expected access and rerun the comparison before counting Maya’s empty result as a success.
If Maya loses the handbook, check whether the fix blocked too much.

## What I’d ask for before restarting

Have the assistant owner keep those files out of the rollout until the team can explain the failure and repeat the transfer with fresh dummy details.
Ask to see both accounts’ results side by side, including which passages reached the AI.
Whenever the assistant can’t verify someone’s rights, it should withhold the restricted material.

Maya should lose access to the plan and its answers on time, keep the handbook and see only the history your policy allows.
If those checks pass and Ben still gets both answers, I’d sign off on this transfer scenario.

If your team can’t explain a mismatch, bring a redacted description of the first one to a free call.
We can decide whether tracing what the assistant looked up before it answered belongs in a paid RAG audit.
