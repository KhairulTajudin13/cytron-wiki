---
title: "IRIV EdgeAI Studio What Each Card and Chart Choice Shows"
sidebar_label: "What Each Choice Shows"
sidebar_position: 4
description: "Every card and chart type in IRIV EdgeAI Studio with a picture: stat tile, gauge, status, table, line, bar, pie and more, plus calculations and date ranges."
---

# What Each Card and Chart Choice Shows

Use Figure 1 to pick the right shape. The sections after it show each shape, what you set, and what then appears on the page.

![Which Card or Chart Should I Choose?](/img/software/iriv-edgeai-studio/manual/d-info-choose.webp)

*Figure 1: Which Card or Chart Should I Choose?*

## Cards that show one value

![Stat Tile, Gauge and Status](/img/software/iriv-edgeai-studio/manual/d-gallery-single.webp)

*Figure 2: Stat Tile, Gauge and Status*

### 1. Stat tile

| Item | Details |
|---|---|
| **Choose it when** | You want one big number or word, such as the people counted today. |
| **Show as** | stat tile - one value (number or text) |
| **What you set** | Work out, Of which column, Date range, Show the value as, Unit label, Caption. |
| **What shows** | The title at the top and one large value. The unit is printed beside the value and the caption under it. |
| **Example** | Work out = total value, column = in, Date range = Today. The tile shows how many people came in today. |

### 2. Gauge

| Item | Details |
|---|---|
| **Choose it when** | You want to see a level against a top limit, such as how full an area is. |
| **Show as** | gauge - a dial |
| **What you set** | The same fields as a stat tile. |
| **What shows** | A half-circle dial that fills as the value rises, with the value in the middle. |
| **Good to know** | In this version the dial is full at 100. Use a gauge for values from 0 to 100, such as a percentage or the people inside. For a larger total, such as the 6,835 in Figure 2, the dial is simply full, so use a stat tile. A gauge needs a number; for a word it shows "a dial needs a number - show this on a tile". |

### 3. Status

| Item | Details |
|---|---|
| **Choose it when** | You want a clear OK or not OK answer. |
| **Show as** | status - a state |
| **What you set** | **Labels**: the word for the normal state and the word for the alert state. Blank gives COMPLIANT and VIOLATION. |
| **What shows** | A coloured panel with one word. Green with a tick when the value is 0. Red when the value is 1. |
| **Words under the label** | Everything within limits, Condition active, Needs attention, Nothing detected in frame, or Waiting for the detector. |
| **Example** | Wire the decision of an If / Else if node. The card turns red while the condition is true. |

## Cards that show lists and pictures

![Table, Live Video and Camera Snaps](/img/software/iriv-edgeai-studio/manual/d-gallery-lists.webp)

*Figure 3: Table, Live Video and Camera Snaps*

### 1. Table

| Item | Details |
|---|---|
| **Choose it when** | You want to read the latest records one by one. |
| **Show as** | table - the latest rows. It is offered when the source is a data table or recorded events. |
| **What you set** | **Rows**: how many rows to show, from 1 to 50. The default is 15. The newest row is at the top. |
| **What shows** | One line for each saved row, with the columns of the table. On the Analytics page the card has a **CSV** button to download the rows. |

### 2. Live video

| Item | Details |
|---|---|
| **Choose it when** | You want the camera picture on the Dashboard. |
| **Where to find it** | Under **Widgets** in the Dashboard Builder. It is not offered on Analytics pages. |
| **What you set** | **Camera (blank = first)**: which camera to show. |
| **What shows** | The live picture with the detection boxes, object IDs, zones and lines. When detection is stopped it says "Detection is stopped - Press Start above to bring the feed back". |

### 3. Camera snaps

| Item | Details |
|---|---|
| **Choose it when** | The Detection Stream runs in **Snapshot** mode, where the AI checks one picture only when it is triggered. |
| **Where to find it** | Under **Widgets** in the Dashboard Builder. |
| **What you set** | **Camera (blank = first)** and **Snaps to page through**, from 1 to 20. The default is 10. |
| **What shows** | The latest snap, with **Newer** and **Older** buttons to page through. Before the first snap it says "Nothing snapped yet". |
| **Do not mix up** | Camera snaps are not the photos of an **Image Snapshot** node. Those photos are on the Footage page. See [Snapshots and the Footage Page](./snapshots-and-footage.md). |

## Charts that show change over time

![Line Chart, Area Chart and Time-based Bar Chart](/img/software/iriv-edgeai-studio/manual/d-gallery-time.webp)

*Figure 4: Line Chart, Area Chart and Time-based Bar Chart*

| Chart | Choose it when | What shows |
|---|---|---|
| **1. Line chart** | You want to follow a trend. Tick **Smooth line** for a curved line. | One line for each input. Time runs along the bottom and the value up the side. A legend under the chart names each line. |
| **2. Area chart** | You also want to feel the amount, not only the trend. | The same lines, with the space under each line filled in. |
| **3. Bar chart (Time based)** | You want to compare one period with the next. | One bar for each step of time, for example one per hour or one per day. |

### What you set for these three charts

| Setting | What it does |
|---|---|
| **X axis** | Choose **Time**. |
| **Interval** | How the time is cut into steps. See the table below. |
| **Date range** | The period shown. Choose **Follow the Analytics date picker** so that the chart follows the dates picked on the Analytics page. |
| **Y axis** | What each point measures. See "Calculations" below. |
| **Of column** | The column the calculation uses. |
| **Inputs** | The name of each line, and the **Show** tick box. |

| Interval | What the chart then shows |
|---|---|
| **Hour** | The last 24 hours, one point per hour. |
| **Day** | The last 7 days, one point per day. |
| **Week** | Under **Show**, choose **Each day (last 7 days)** or **Each week (last 3 months)**. |
| **Month** | Under **Show**, choose **Each day (last 30 days)** or **Each calendar month (last year)**. |
| **Custom** | You choose the date range yourself, and the gap between points under **Group by**: Automatic, Every minute, Every 5 minutes, Every 30 minutes, Every hour, Every 6 hours, Every 12 hours, Every day, Every week, Every month, or your own gap from 1 minute to 90 days. |

:::note Example

In Figure 4 the line and area charts use Interval = Custom, Group by = Automatic and Y axis = Sum. Each point is the number of people who entered (blue) or left (orange) in that step of time.

:::

## Charts that compare groups

![Comparison Bar Chart, Pie Chart and Donut Chart](/img/software/iriv-edgeai-studio/manual/d-gallery-compare.webp)

*Figure 5: Comparison Bar Chart, Pie Chart and Donut Chart*

| Chart | Choose it when | What shows |
|---|---|---|
| **1. Bar chart (Category)** | You want to see which group has more. | One bar for each camera, input or column value. In the picture: one bar for Enter and one for Leave. |
| **2. Pie chart** | You want to see how a total is shared. | One slice for each group, labelled with its value and its share in percent. |
| **3. Donut chart** | The same as a pie chart, with a cleaner look. | A ring with one part for each group. |

### What you set for these three charts

1. **Category field** - what gets its own bar or slice. **Camera / Input** gives one for each wired input. A column name gives one for each value in that column, for example one per zone.
2. **Value** (on a bar chart: **Y axis**) - what each bar or slice measures.
3. **Of column** - the column the calculation uses.
4. **Date range** - the period that is counted.

:::note

These charts have no time axis. They show one total for the whole date range.

:::

## Other shapes

| Shape | What it shows |
|---|---|
| **Text card** | Your own words, for example a page heading. Set the text (up to 2,000 characters), the text size and **Bold**. Found under **Widgets**. |
| **Image card** | A picture you upload, for example a logo or a floor plan. PNG, JPEG, WebP or GIF, up to 2 MB. Set a description, **Fit** and a caption. Found under **Widgets**. |
| **Class filter** | A list of the named Class Filters of the Workflow, each with a switch to pause it. Dashboard only. |
| **timeline** | A list of events in time order. It needs events as its source. With a data table it shows "no data yet". |
| **heatmap** | A map of where objects go in the picture. It fills as objects move. Until then it shows "no map yet - the heatmap fills as objects move". |
| **Radar chart** | Listed, but new radar charts cannot be chosen in this version. |

## Calculations: Work out, Y axis and Value

A card has **Work out**. A chart has **Y axis** (or **Value** on a pie or donut). Both do the same job: they turn many saved rows into one number.

| On a card (Work out) | On a chart (Y axis / Value) | What it gives | Example |
|---|---|---|---|
| total rows | Count records | How many rows were saved. | How many crossings happened. |
| total value | Sum | All the numbers in the column added together. | Total people in. |
| average value | Average | The average of the numbers in the column. | Average waiting time. |
| smallest value | Minimum | The lowest number in the column. | The quietest reading. |
| largest value | Maximum | The highest number in the column. | The busiest moment. |
| the latest value | - | The newest value saved in the column. | The last status saved. |
| total different values | Count Difference Value | How many different values appear. | How many different object IDs were seen. |
| value changes | Count Value Changes | How many times the column changed to a new value. | How often a machine changed state. |
| - | Count non-null values | How many rows have a value in the column. Empty ones are skipped. | Rows where a weight was recorded. |
| - | Automatic - by column type | Number columns are averaged. Other columns are counted. | - |

:::note

total value, average, smallest and largest need a column that holds numbers.

:::

## Date range choices

| Choice | What the card or chart covers |
|---|---|
| **Live value** | For a card fed by a live rule. The number as it is right now. |
| **Date Selection** | For a card fed by a live rule. The date picker on the Analytics page decides. |
| **Today** | From 12 am today until now. |
| **Weekly**, **Monthly** | For a card fed by a live rule. The count of the rule for this week or this month. |
| **All time** | Every row ever saved. |
| **Follow the Analytics date picker** | The dates picked at the top of the Analytics page. One pick there changes every card and chart that follows it. |
| **This week**, **This month** | The rows from this week or this month. |
| **Last 3, 6, 12 or 24 hours** | That many hours up to now. |
| **Past week, month, 3 months, 6 months, year** | The last 7, 30, 90, 180 or 365 days up to now. |
| **Pick dates...** | A start date and an end date that you choose. |

:::tip

For cards and charts on an Analytics page, choose **Follow the Analytics date picker**. Then the whole page answers the same question when you pick new dates. On the Dashboard there is no date picker, so choose a fixed range such as **Today**.

:::

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
