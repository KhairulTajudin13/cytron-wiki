---
title: "IRIV EdgeAI Studio Put Cards on the Dashboard"
sidebar_label: "Put Cards on the Dashboard"
sidebar_position: 5
description: "Use the IRIV EdgeAI Studio Dashboard Builder to add, arrange and save cards, change widget settings and change the colours."
---

# Put Cards on the Dashboard

## The Dashboard page

![Dashboard Page](/img/software/iriv-edgeai-studio/manual/d-dash-page.webp)

*Figure 1: Dashboard Page*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Live video** | The camera picture with the detections. |
| 2 | **Cards** | Here four stat tiles: In, Out, Inside and Crossing. |
| 3 | **Stop / Start** | Stops or starts AI detection. |
| 4 | **Edit dashboard** | Opens the Dashboard Builder. |
| 5 | **Analytics** | Goes to the Analytics page. |

## Open the Dashboard Builder

1. In the left menu, click **Dashboard**.
2. Click **Edit dashboard**. The Dashboard Builder opens, as in Figure 2.

![Dashboard Builder](/img/software/iriv-edgeai-studio/manual/d-dash-builder.webp)

*Figure 2: Dashboard Builder*

1. **Widgets** - ready-made widgets: Live video, Camera snaps, Class filter, Image card and Text card.
2. **Dashboard cards** - the named cards and charts from the Workflow, grouped by shape, for example NUMBER TILE and AREA CHART.
3. **Canvas** - the page as it will look. Each widget has a title bar.
4. **Small / Medium / Big** and **View** - the height of the rows on the canvas. **View** switches the grid lines and the live preview on or off.
5. **Widget buttons** - bring to front, send to back, and **x** to remove.
6. **Properties** - the settings of the selected widget.
7. **saved / unsaved** and **Save** - the builder does not save by itself.
8. **Back to dashboard** - leaves the builder.

## Add, arrange and save

1. To add a card from the Workflow, click it **once** under **Dashboard cards**. It is added below the last widget. Every click adds one more copy, so do not double-click.
2. To add a ready-made widget, drag it from **Widgets** onto the canvas.
3. To move a widget, drag it by the dots at the left of its title bar.
4. To resize a widget, drag the corner mark at its bottom right.
5. To remove a widget, click the **x** on its title bar.
6. Click **Save**. The message "Layout saved - it is live now" appears.
7. Click **Back to dashboard** to see the result.

:::warning Caution

If you click **Back to dashboard** while the badge says **unsaved**, your changes are lost without a warning. Click **Save** first.

:::

:::note

When you remove a card that came from the Workflow, it is only hidden. Its node keeps working. You can put it back from the **Dashboard cards** list, or from the **Unused** list in the Analytics Builder. If the list is empty, it says "Add a card on the Workflow canvas and it will appear here."

:::

## Change a widget in the builder

1. Click the widget on the canvas. Its settings open under **Properties**, as in Figure 3.
2. Change the fields you need.
3. Click **Save**.

![Properties of a Stat Tile in the Builder](/img/software/iriv-edgeai-studio/manual/d-builder-props.webp)

*Figure 3: Properties of a Stat Tile in the Builder*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Selected widget** | It has a blue border. |
| 2 | **Title** | The heading of the card. |
| 3 | **Caption** | The small line under the value. |
| 4 | **Show as** | The shape. Changing it here changes the card at once, as shown in [What Each Choice Shows](./what-each-choice-shows.md). |
| 5 | **Source** | Where the numbers come from. For a card from the Workflow this is fixed by its wires, and it reads "Decided by what is wired into its workflow node." |
| 6 | **Work out** | The calculation. |
| 7 | **Of which column** | The column used. |
| 8 | **Date range** | The period covered. |
| 9 | **Unit label** | The unit beside the value. |
| 10 | **APPEARANCE** | How the widget looks. Click to open it. |
| 11 | **LAYOUT** | Where the widget sits. Click to open it. |

:::note

A card from the Workflow has the same fields in the builder and on its Workflow node. What it works out, its period and its shape are saved back onto the node, so both places always agree. How it looks and where it sits are set only in the builder.

:::

### Source choices in the builder

| Source | What it means |
|---|---|
| **Live value** | A value a rule publishes, as it is right now. |
| **Live counts by group** | A set of counts published together, one per group, such as per day or per class. |
| **Recent events** | The newest events from the Events Log, as a list. |
| **Past events, counted** | Counts or totals worked out from the recorded events, with filters such as the event type, the camera or the zone. |
| **History over time** | How a live value changed, from the readings the device keeps, drawn along time. |
| **dataset** | The rows of a data table. |

### APPEARANCE settings

| Setting | What it does |
|---|---|
| **Show title** | Shows or hides the heading of the widget. |
| **Placement** | For tiles, status cards and text cards. **Alignment**: Left, Centre or Right. **Position**: Above, Middle or Below. |
| **Template** | The style. Tile: plain, accent (filled with the colour), outline (coloured border) or soft (faint tint). Line and area: plain, markers, dashed, gradient fill, stacked and others. Bar: plain or gradient fill. Pie and donut: plain, or legend with the total and a row per slice. |
| **Accent colour**, **Card colour** | The main colour and the background colour. Blank uses the standard colours. |
| **Series colours** | On a chart: the colour of each input. |
| **Threshold colours** | On a chart: the colour of each band between thresholds. |
| **X axis title**, **Y axis title** | Your own text for the axes. Blank uses the automatic title. |
| **Bars**, **Bar style** | On a bar chart: Vertical or Horizontal, and Filled bars or Lollipop (a line and a dot). |
| **Show values on the chart** | Automatic and Off show a value when you point at it. On prints every value on the chart. |
| **Title & note size**, **Value size** | S, M, L or XL. |
| **Animation** | How the widget appears and how it moves when its numbers change, for example fade in or grow. |

### LAYOUT settings

| Setting | What it does |
|---|---|
| **Width** | How wide the widget is, from 1 of 4 to 4 of 4 of the page. |
| **Arrange** | Bring to front, Bring forward, Send backward or Send to back, when widgets overlap. |
| **Grid cell** | The exact position and size as numbers. You can drag on the canvas instead. |

## Change the colours

Colours are changed in a builder, under **APPEARANCE**. They cannot be set on the Workflow page; the chart node says "Colours are set in the Analytics or Dashboard Builder." The steps are the same in the Dashboard Builder and the Analytics Builder.

### Colour of a stat tile

1. Open the builder: **Edit dashboard** on the Dashboard, or **Edit layout** on Analytics.
2. Click the tile on the canvas (1 in Figure 4).
3. In the Properties panel, click **APPEARANCE** to open it (2).
4. Under **Template** (3), choose how the colour is used. See the table below.
5. Under **Accent colour**, click the colour square (4). A colour picker opens. Click the colour you want.
6. Or type a colour code in the box beside the square (5), for example #7c3aed for purple. Common codes are listed at the end of this section.
7. To go back to the standard colour, click the round arrow (6).
8. Click **Save** at the top of the builder.

![A Stat Tile with Template Accent and a Purple Accent Colour](/img/software/iriv-edgeai-studio/manual/d-color-tile.webp)

*Figure 4: A Stat Tile with Template Accent and a Purple Accent Colour*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Selected tile** | It now shows the new colour. |
| 2 | **APPEARANCE** | Click to open or close this section. The number at its right is how many settings you changed. |
| 3 | **Template** | How the colour is used on the tile. |
| 4 | **Colour square** | Click to open the colour picker. |
| 5 | **Colour code** | The code of the chosen colour. You can type one here. |
| 6 | **Round arrow** | Returns to the standard colour. |
| 7 | **Card colour** | The background colour of the card. Leave it blank to let the template decide. |

| Template | What the tile looks like |
|---|---|
| **plain** | White card, black value. The accent colour is not used. |
| **accent - filled with the colour** | The whole card is filled with the accent colour, and the value is white. |
| **outline - coloured border** | White card with a border in the accent colour. |
| **soft - faint tint** | The card has a light tint of the accent colour. |

:::tip

Use colour with a meaning and keep it the same on every page, for example blue for people coming in and orange for people going out.

:::

### Colour of each line, bar or slice on a chart

1. In the builder, click the chart on the canvas (1 in Figure 5).
2. Open **APPEARANCE**.
3. Under **Series colours** there is one colour square for each input, with its name (4). Click the square of the input you want to change and pick a colour.
4. The chart on the canvas changes at once. The legend under the chart and the pop-up values use the same colour.
5. To return one input to its automatic colour, click the round arrow beside it (5).
6. Click **Save**.

![Series Colours Changed to Purple (Enter) and Green (Leave)](/img/software/iriv-edgeai-studio/manual/d-color-chart.webp)

*Figure 5: Series Colours Changed to Purple (Enter) and Green (Leave)*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Chart** | Drawn with the new colours. |
| 2 | **Accent colour** | The main colour of the card, used by some templates. |
| 3 | **Card colour** | The background colour of the card. |
| 4 | **Series colours** | One colour square for each input of the chart. |
| 5 | **Round arrows** | Return an input to its automatic colour. |
| 6 | **X axis title / Y axis title** | Your own text for the two axes. Blank uses the automatic title. |

| Colour setting on a chart | What it changes |
|---|---|
| **Series colours** | The colour of each input: each line, each set of bars, or each slice. |
| **Threshold colours** | Shown when the chart has thresholds. The colour of each band, for example below 50 and over 50. |
| **Colour each day differently** | For a chart with one input only. Each day gets its own colour. It is switched off when the chart has two or more inputs, because the colours already tell the inputs apart. |
| **Template** | The style of the lines or bars, for example dashed, markers, or gradient fill. |
| **Accent colour**, **Card colour** | The main colour and the background of the card. |

### Common colour codes

| Colour | Code | Colour | Code |
|---|---|---|---|
| Cyan (standard accent) | #04bade | Red | #e11d2a |
| Blue | #2563eb | Orange | #f59e0b |
| Green | #16a34a | Purple | #7c3aed |
| Grey | #6b7280 | Black | #111827 |

:::note

A colour is saved only when you click **Save** in the builder. If you leave the builder first, the old colours stay.

:::

### Thresholds on a chart

1. Select a line, area or bar chart in the builder.
2. Open **Advanced settings** and click **Add threshold**.
3. Type the limit, for example 50. The part of the chart over 50 is drawn in another colour.
4. Add up to 4 thresholds. Set the colour of each band under **APPEARANCE** > **Threshold colours**.
5. Click **Save**.

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
