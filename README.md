# booker

A plan for a calendar you can edit offline in a terminal and sync to your phone.

**Design stage.** This repository contains the [delivery plan](plans/booker.md) and [worker prompt](prompts/booker.md). There is no installable client or hosted service yet.

The goal is to let you change an appointment on a disconnected laptop and see it on your phone after reconnecting. If both devices changed the same appointment, Booker should keep a visible copy of the competing edit.

## Where the data goes

| Planned component | Responsibility |
| --- | --- |
| Blood core | Calculate dates, expand recurring events and resolve edits without network access. |
| Local daemon, CLI and terminal UI | Save encrypted edits before acknowledging them and retry when connectivity returns. |
| Next.js web client | Unlock the vault locally, edit offline and approve a terminal by matching its key fingerprint. |
| Vercel and Neon Postgres | Relay ciphertext and consume each pairing grant once, even when two requests arrive together. |

The relay would still see account and device information, event counts, ciphertext sizes and sync timing. The design also depends on trusted browser code. [Review the trust boundaries](plans/booker.md#identity-and-trust) before evaluating the encryption claims.

## Start here

Read the [Day 0 checklist](plans/booker.md#evidence-and-day-0). The first milestone is to encrypt the same fixture in Blood and a browser and verify that each can read the other's output. Implementation work stays gated until those checks pass.
