---
date: 2026-11-20
category: work
title: Probe driver in the main firmware
order: 4
---

The RS485 driver for both probes is now part of the main firmware, behind a closed gate. On the board without probes connected, it opens the serial port, reports the probes as unavailable and the main loop keeps running. Host tests pass. Readings with both probes in soil are next.
