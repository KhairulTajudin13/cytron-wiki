---
title: "IRIV EdgeAI Studio Node Reference"
sidebar_label: "Node Reference"
sidebar_position: 1
description: "Every node in the IRIV EdgeAI Studio Workflow: what it does, an example, its inputs and outputs, and every setting in its properties panel."
---

# Node Reference

This guide lists every node in the Workflow node list: what it does, an example, what goes into it, what comes out of it, and every setting in its properties panel. Double-click a node on the canvas to open its properties. The same information is on the **Nodes Guideline** page of the software.

:::note

Some settings only appear in certain situations, for example when the system has more than one camera. The description says so where this applies.

:::

| Group | Nodes |
|---|---|
| [Common](./common.md) | Inject, Group, Delay, Catch (on error) |
| [Input](./input.md) | Detection Stream, Class Filter, Zone Filter, Pre-process, Board Input (DI), Board Output (DO), Buzzer, Board PWM (L0/L1), Schedule |
| [Processing](./processing.md) | Counter, Classification, Anomaly, Cycle Time, Travel Time (A → B), Total Value, Arithmetic, Logic, Custom Formula |
| [Logic](./logic.md) | If / Else if, Multi, Trigger, Recorded Trigger, Function, Change Variable |
| [Storage and Visualization](./storage-and-visualization.md) | Data Table, Query, CSV File, Card Widget, Chart Widget |
| [Actions](./actions.md) | Zone Switch, Image Snapshot, Recording Clip, MQTT Subscribe, MQTT Publish, Webhook / REST, Publish to HTTP, API Value (fetch), Modbus Read, Modbus Write, Email, Send Command, Send Images, Send Message |

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
