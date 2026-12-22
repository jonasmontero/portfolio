---
title: Containing toll fraud on a compromised Twilio account
summary: Leaked credentials let attackers dial premium-rate international numbers on a small business's account. I closed the leak and built containment that works without a person watching.
outcome: Spend is now capped by design, and an anomaly reaches a person at 10 USD.
stack: Twilio · n8n · API keys
order: 1
tags: [Twilio, Security, Toll fraud]
---

## The situation

A small US service business ran its phone system on Twilio. Its credentials were hardcoded in
application code and exposed through call recording links. Attackers collected them and started
placing calls to international premium-rate numbers: a scheme known as **International Revenue
Share Fraud**, where the attacker leases expensive numbers and earns a share of every minute the
victim's account pays for.

The account already restricted calls to high-risk countries. It did not matter: the leaked
credentials were powerful enough to switch that restriction back on.

## What I did

- **Closed the leak.** Revoked the exposed credentials, removed them from the code, and moved the
  application to restricted API keys with secrets kept out of the repository.
- **Restored the geographic restrictions** the attackers had switched off.
- **Built a two-stage kill switch.** When daily spend passes twice the business's normal daily cost,
  it revokes the operational API key and then suspends the entire account, so traffic stops even if
  another credential has leaked. The kill switch runs on its own credential, separate from day-to-day
  operations and rotated regularly.
- **Put a person in the loop early.** Spend alerts at 10 and 20 USD reach me long before the kill
  switch has to act.

## The constraint

The safer design isolates operations in a subaccount, so the main account can always shut it down
from outside. That option was not available, so containment had to work inside a single account.
Knowing which protection you can actually have, and building the best version of it, is most of
the job.

## What it shows

I understand how telephony fraud actually works, I respond to an incident in production, and I
leave behind containment that does not depend on someone noticing in time.
