---
title: "IRIV EdgeAI Studio Words Used in Dashboard and Analytics"
sidebar_label: "Words Used"
sidebar_position: 2
description: "A glossary of every special term used on the Dashboard, Analytics and Footage pages of IRIV EdgeAI Studio, in plain words."
---

# Words Used in Dashboard and Analytics

These words are used with the same meaning everywhere in this guide.

| Word | What it means |
|---|---|
| **Dashboard** | The live page of a system. It shows what is happening right now, such as the camera picture and the current counts. |
| **Analytics** | The history pages of a system. They show the numbers for the dates you pick, as cards, charts and tables. |
| **Workflow** | The page where you build the logic of the system by connecting blocks. |
| **Node** | One block on the Workflow canvas. Each node does one job, for example Counter counts objects. |
| **Wire** | The line that connects two nodes. It carries a value from the output of one node to the input of the next. |
| **Value** | One result that a node gives out, such as the number 12 or the word in. |
| **Rule** | A node, or a small group of nodes, that works out a value or makes a decision. Example: count each person who crosses Line 1. |
| **Card Widget** | A Workflow node that shows one value as a card: a stat tile, a gauge, a status or a table. In this guide it is called a **card**. |
| **Chart Widget** | A Workflow node that shows values as a chart: line, area, bar, pie or donut. In this guide it is called a **chart**. |
| **Widget** | Any box you can place on a page. Cards, charts, live video, text and pictures are all widgets. |
| **Dashboard cards** | The list in a builder that holds every named card and chart from the Workflow, ready to be placed on a page. |
| **Builder** | The editor of a page. **Dashboard Builder** edits the Dashboard. **Analytics Builder** edits an Analytics page. |
| **Canvas** | The work area in the middle. On the Workflow page it holds nodes. In a builder it holds the widgets of the page. |
| **Properties** | The panel on the right that shows the settings of the node or widget you selected. |
| **Source** | Where a card or chart gets its numbers from. |
| **Live value** | A value as it is right now. It is not read from saved history. |
| **Data table** | A table in the Database of the system. A **Data Table** node saves a new row into it each time something happens. |
| **Row** and **column** | A row is one saved record, for example one person crossing. A column is one kind of information in every row, for example the time or the direction. |
| **Recorded events** | Things the system saved in the Events Log, such as alerts and violations. |
| **History** | The readings the device keeps of a live value over time. A reading is taken every 10 seconds and kept for 24 hours. After that, 5-minute summaries are kept for 30 days. |
| **Show as** | The setting that chooses the shape of a card or chart, for example stat tile or Line chart. |
| **Work out** | The calculation done on the saved rows to get one answer, for example total value or average value. |
| **Date range** | The period of time a card or chart covers, for example Today or Past week. |
| **Date picker** | The date button at the top of the Analytics page. A card set to **Follow the Analytics date picker** uses the dates chosen there. |
| **X axis** | What runs along the bottom of a chart. Usually time. |
| **Y axis** | What runs up the side of a chart. It is the number being measured. |
| **Interval** and **Group by** | How the time along the bottom is cut into steps. With one step per hour, a chart of one day has 24 points. |
| **Point** | One dot or one bar on a chart. It is the answer for one step of time or one category. |
| **Input** | One line, one set of bars or one slice set on a chart. Each wire into a chart is one input. It is also called a **series**. |
| **Category** | A group that gets its own bar or slice, for example one camera or one zone. |
| **Threshold** | A limit line on a chart. The part of the line above the limit is drawn in another colour. |
| **Caption** | The small line of text under the value on a stat tile. |
| **Unit label** | A short word printed beside the value, such as people or kg. |
| **Page** | One tab on the Analytics page. Each page has its own set of widgets. |
| **Snapshot** | A photo of the camera picture, saved with the detection boxes drawn on it. |
| **Clip** | A short video saved when something happens, up to 5 seconds before and 5 seconds after. |
| **Snapshot name** | The name given to an Image Snapshot node. Its photos appear in Footage under this name. |
| **Footage** | The page that lists every saved snapshot and clip. |
| **Object ID** | The number the AI gives to each object it follows, so the same object keeps the same number while it moves. |
| **Decision** | A yes or no answer from a node such as If / Else if. It is 1 when the condition is true and 0 when it is not. |

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
