---
title: "IRIV EdgeAI Studio Create a Card or Chart in the Workflow"
sidebar_label: "Create a Card or Chart"
sidebar_position: 3
description: "Add a Card Widget or Chart Widget node in the IRIV EdgeAI Studio Workflow and decide where its numbers come from."
---

# Create a Card or Chart in the Workflow

Figure 1 shows the six steps. Steps 1 to 4 are explained in this guide. Steps 5 and 6 are explained in [Put Cards on the Dashboard](./put-cards-on-the-dashboard.md) and [Analytics Pages](./analytics-pages.md).

![Six Steps to Put a New Card or Chart on a Page](/img/software/iriv-edgeai-studio/manual/d-info-card-steps.webp)

*Figure 1: Six Steps to Put a New Card or Chart on a Page*

## Find the Dashboard & Analytics group

1. In the left menu, click **Workflow**.
2. Look at the canvas. In a system made from a template, the nodes are arranged in coloured frames from left to right, as in Figure 2.
3. The cards and charts are in the last frame, **Dashboard & Analytics**.

![The Workflow of the People Counting System](/img/software/iriv-edgeai-studio/manual/d-wf-overview.webp)

*Figure 2: The Workflow of the People Counting System*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Camera & AI Model** | The Detection Stream node. It gives every object the AI model found. |
| 2 | **AI Input** | Class Filter keeps only people, Zone Filter keeps only Line 1, and Counter counts each crossing. |
| 3 | **AI Logic** | If / Else if decides whether a crossing was in or out. |
| 4 | **Data Logging** | Two Data Table nodes save a row for each crossing into the People Counting table. |
| 5 | **Data Logic** | Arithmetic nodes work out new numbers, for example the people still inside. |
| 6 | **Dashboard & Analytics** | The Card Widget and Chart Widget nodes: In, Inside, Crossing, Out, People Counting Log and Enter Graph. |

:::tip

To see a node clearly, drag the small map at the bottom right of the canvas, or use the **+** and **-** buttons at the bottom left.

:::

## Add a Card Widget

Use a Card Widget when you want to show one value, one state or the latest rows.

1. In the palette on the left, scroll to **VISUALIZATION** and open **Dashboard & Analytics**.
2. Drag **Card Widget** onto an empty part of the canvas.
3. The window **Name this Card Widget** opens. Type a name, for example People in Zone 1. This name is the title on the card, and it is how you find the card in the builders.
4. Click **Add node**.
5. Drag a wire from the output dot of the node that holds the value to the input dot on the left of the card. The output dot is on the right side of a node.
6. Double-click the card. Its settings open in the Properties panel on the right, as in Figure 3.
7. Set the fields, then click **Save**.

:::tip

To make the Properties panel larger, click the small arrow on the **Workflow guide** title to close the guide, and drag the bar between the canvas and the panel to the left.

:::

![Card Widget Node and Its Properties](/img/software/iriv-edgeai-studio/manual/d-wf-card.webp)

*Figure 3: Card Widget Node and Its Properties*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Dashboard & Analytics group** | The cards and charts on the canvas. The selected card has a blue border. |
| 2 | **Card Widget Name** | The title of the card. |
| 3 | **Caption** | The small line under the value, for example since 6 am. Leave it blank for none. |
| 4 | **Show as** | The shape: stat tile, gauge, status or table. [What Each Choice Shows](./what-each-choice-shows.md) shows each one. |
| 5 | **Showing ... from ...** | Tells you which value is wired in. Here it is the column **in** from the People Counting table. |
| 6 | **Work out** | The calculation on the saved rows, for example total value. |
| 7 | **Date range** | The period the card covers. |
| 8 | **Show the value as** | Show the number itself, the text itself, or turn 0 and 1 into YES / NO, ON / OFF or TRUE / FALSE. |
| 9 | **Unit label** | A short unit beside the value. |
| 10 | **Save** | Saves the node. The card in every builder and on every page is updated. |

## Add a Chart Widget

Use a Chart Widget when you want to see how a value changes, or to compare several values.

1. From **Dashboard & Analytics** in the palette, drag **Chart Widget** onto the canvas.
2. In the window **Name this Chart Widget**, type a name, for example Enter Graph, and click **Add node**.
3. The panel **Choose a chart type** opens, as in Figure 4. Click the chart you want. The text under **Selected** gives an example.
4. Click **Continue with ...**.
5. Drag a wire from each value you want to draw to the input dots of the chart. Each wire becomes one input, which is one line or one set of bars. A chart can have up to 8 inputs.
6. Double-click the chart and set the fields shown in Figure 5 and Figure 6.
7. Click **Save**.

![Choose a Chart Type (the Panel Scrolls; Both Halves Are Shown)](/img/software/iriv-edgeai-studio/manual/d-chart-chooser.webp)

*Figure 4: Choose a Chart Type (the Panel Scrolls; Both Halves Are Shown)*

| Chart type | What it is for | Example |
|---|---|---|
| **Line Chart** | Track changes and trends over time. | People entering during the day. |
| **Area Chart** | Show trends and emphasise the volume over time. | Parts inspected per hour. |
| **Time-based Bar** | Compare values across time steps: hours, days, weeks or months. | Visitors per day this week. |
| **Comparison Bar** | Compare values across cameras or categories. | Crossings at each entrance. |
| **Pie Chart** | Show how a total is divided into categories. | Share of people in and out. |
| **Donut Chart** | The same as a pie, with an empty centre. | Share of each object class. |
| **Radar Chart**, **Scatter Plot** | Marked **Coming soon**. They cannot be chosen in this version. | - |

The buttons **Trends over time**, **Comparisons**, **Proportions** and **Relationships** above the list only filter which chart types are shown.

![Chart Widget Properties, Upper Part](/img/software/iriv-edgeai-studio/manual/d-chart-props-a.webp)

*Figure 5: Chart Widget Properties, Upper Part*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Chart node** | The selected Chart Widget. Its inputs are listed under **SERIES**. |
| 2 | **Chart type box** | The current type and what it is for. |
| 3 | **Change chart type** | Opens the chooser again to pick a different kind of chart. |
| 4 | **Chart Widget Name** | The title of the chart. |
| 5 | **Show as** | Switch to another chart of the same family. Every setting is kept. |
| 6 | **X axis** | What runs along the bottom: **Time**, or a **Database column**. On a bar chart the choice is **Time** or **Category**. |
| 7 | **Interval** | How the time is cut into steps: Hour, Day, Week, Month or Custom. |
| 8 | **Group by** | Shown for Custom. The gap between two points. |

![Chart Widget Properties, Lower Part](/img/software/iriv-edgeai-studio/manual/d-chart-props-b.webp)

*Figure 6: Chart Widget Properties, Lower Part*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Interval** | See the table of intervals in [What Each Choice Shows](./what-each-choice-shows.md). |
| 2 | **Group by** | Automatic lets the system pick a sensible gap. |
| 3 | **Date range** | The period for every input. **Follow the Analytics date picker** lets the Analytics page decide. |
| 4 | **Y axis** | What each point measures, for example **Sum** or **Count records**. |
| 5 | **Advanced settings** | The date column used to place each row in time, and the thresholds. |
| 6 | **First input** | Here named Enter. It reads the column **in** of the People Counting table. The text box is the name shown in the legend of the chart. |
| 7 | **Second input** | Here named Leave. |
| 8 | **Show** | Untick to hide an input without removing its wire. |

:::note

Chart families: **Line chart**, **Area chart** and **Bar chart (Time based)** are one family. **Bar chart (Category)** is another. **Pie chart** and **Donut chart** are another. **Show as** switches inside a family and keeps everything. **Change chart type** moves to another family, and tells you first what will not be kept. For example, a pie chart has no time axis, so the interval is not kept.

:::

## Decide where the numbers come from

What a card or chart can show depends on what is wired into it. The node tells you in the line **Showing ... from ...**.

| What you wire in | What the card reads | Use it for |
|---|---|---|
| A rule, such as **Counter** | The live value the rule gives out. In the builders this source is called **Live value**. A chart draws it from the history as **History over time**. | What is happening now, and how it changed in the last 30 days. |
| A column of a **Data Table** node | The rows saved in that table. In the builders this source is called **dataset**. | Totals, averages and charts over any period, for as long as the rows are kept. |
| A **Query** node | The answer of a question asked of the saved rows. | A special calculation that Work out cannot do. |
| Nothing, with Source set to **recorded events** | The events saved in the Events Log. | Counting alerts or violations. |

If a card has nothing wired in, the node shows this warning: "Wire an Analytics node - a Data Table column, or a Query - into this card first, or set its Source to recorded events."

### Saving history with a Data Table node

1. Create the table on the **Database** page first. The node cannot create a table.
2. On the Workflow page, open **STORAGE** > **Database** in the palette. The tables are listed under **DATA TABLES**. Drag your table onto the canvas.
3. Wire the values you want to save to the columns of the node.
4. Double-click the node and choose **Write a row**: when something alerts or turns on, each time something crosses a line, every few seconds, when a value changes, or each time a value is pushed.
5. Click **Save**.
6. Wire a column of the Data Table node into a Card Widget or Chart Widget.

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
