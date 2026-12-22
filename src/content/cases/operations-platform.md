---
title: An operations platform for a home-service company, built in four months
summary: Scheduling, customers, help desk, inbox, telephony, automation, reporting and AI assistants in one system, replacing a stack of tools that did not talk to each other.
outcome: In daily use by the whole company, backed by about 4,200 automated tests.
stack: Laravel · PostgreSQL · Twilio · MCP
order: 3
tags: [Laravel, Operations, Telephony, AI]
---

## The situation

A US home-service company ran on a mix of a vendor scheduling platform, spreadsheets and separate
communication tools. Information was copied by hand between them, and every process depended on
someone remembering a step.

## What I built

One platform, delivered module by module while the company kept operating:

- **Operations:** scheduling and dispatch, crews, properties, checklists and field inspections with
  photos, time tracking.
- **Customers and service:** customers and leads, boards, a help desk with service levels, and
  imports that migrated the company's history out of the previous platform.
- **Communication:** a shared inbox, SMS and campaigns with opt-out handling, an in-browser
  softphone, recordings, voicemail and transcription, on Twilio.
- **Automation:** a flow engine that records every step before it acts, never repeats a write that
  may already have happened, supports approvals and a trial mode, and retries only what is safe to
  retry.
- **Data tools:** a spreadsheet with a formula engine (123 Excel functions, XLSX files opened and
  saved with their formulas), user-defined tables with forms and calendar views, reports and charts.
- **AI assistants** that work through an MCP server with dozens of tools, and propose actions that a
  person confirms before anything changes.

## How it is built

Mandatory two-factor authentication, per-area permissions on every screen, a strict content
security policy, and about 4,200 automated tests. Screens are checked in a real browser before
they ship, because a test that asserts markup cannot see a broken layout.

## What it shows

I can design and run a system of this size for a real operation, not just a demo, and I know the
home-service business from the inside.
