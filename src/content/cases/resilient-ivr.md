---
title: A phone system that keeps working when its dependencies don't
summary: An inherited IVR had grown through years of patches, and stopped connecting calls whenever an external API went down. I rebuilt it so an outage no longer reaches the caller.
outcome: No IVR incident has been reported since the rewrite.
stack: Twilio Studio · REST API · n8n
order: 2
tags: [Twilio, IVR, Reliability]
---

## The situation

The business's IVR had been extended by patch after patch. Simple actions went through long chains
of branches and unnecessary loops, and some paths broke in ways that were hard to trace.

Worse, it fetched staff phone numbers from an external API **on every call**. When that API was
down, the IVR had nobody to dial, and callers were dropped.

## What I did

- **Rewrote the flow,** removing redundant branching and loops so each action takes the shortest
  path and every failure has a defined outcome.
- **Built a new API as the source of truth for staff contacts,** synced into Twilio. The IVR now
  reads the last known good version locally: an edit in the API propagates automatically, and an
  API outage no longer stops calls. An alert fires if the sync itself goes stale, so the cache can
  never quietly drift out of date.
- **Automated detection of configuration changes** pushed by a third-party platform the business
  depends on, replacing a manual check, through the Twilio API on a self-hosted n8n instance.
- **Brought telephony into the operations system,** so staff call and text from inside the tool
  they already work in, with no credential ever reaching the browser.

## What it shows

I take over a fragile system someone else built, find the dependency that actually causes the
failures, and make the system boring.
