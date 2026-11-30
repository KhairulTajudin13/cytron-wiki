---
title: "IRIV EdgeAI Studio Dashboard and Analytics Troubleshooting"
sidebar_label: "Troubleshooting"
sidebar_position: 8
description: "Fix common problems with cards, charts, Analytics pages and snapshots in IRIV EdgeAI Studio."
---

# Dashboard and Analytics Troubleshooting

| What you see | What to check |
|---|---|
| My card is not in the **Dashboard cards** list. | The node has no name. Double-click it on the Workflow page, type a **Card Widget Name** and click **Save**. |
| The card shows nothing or 0. | Check that a wire goes into the card, that AI detection is started, and that the **Date range** covers a time when data was saved. |
| A card on Analytics does not change when I pick new dates. | Set its **Date range** to **Follow the Analytics date picker**. |
| A chart has only one point. | The date range is too short for the interval. Choose a longer date range, or a smaller **Group by** gap. |
| A pie chart has only one slice named (blank). | Only one input is wired, or the **Category field** has one value. Wire a second input, or choose a column with several values. |
| The gauge is completely full. | The value is above 100. Use a stat tile for large totals. |
| The card shows AI OFFLINE or Detection is off. | Click **Start** on the Dashboard. |
| My changes in the builder are gone. | The builder was closed before **Save** was clicked. |
| I added a card twice. | Each click on a card in the list adds one copy. Remove the extra one with its **x**. |
| No photos appear in Footage. | Check that **Snapshots** is green on the Camera Setup page, that the Image Snapshot node is wired to a decision, and that the Footage date range includes today. |
| All my photos are on one page. | The Image Snapshot nodes have the same name, or there is only one node. Give each node its own name. |
| There are no camera buttons in Footage. | They appear only when the system has more than one camera. |
| **Edit layout** is missing. | Your account is not an administrator of this system. |

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
