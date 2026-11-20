---
date: 2026-11-20
category: fix
title: Only 8-byte frames got through
order: 2
---

The cause was on the controller side: its transmit path delivered only 8-byte frames, so the longer address-change request never reached the probe. A test image loaded into RAM moved the TH probe to address 03 without touching the installed firmware. The THP probe stays at 02.
