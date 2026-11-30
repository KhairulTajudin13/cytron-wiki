---
title: "IRIV EdgeAI Studio System Control and Dashboard"
sidebar_label: "System Control and Dashboard"
sidebar_position: 7
description: "Start and stop systems in IRIV EdgeAI Studio, switch detection, snapshots, recording and autostart, and use the live Dashboard, Live Preview and Dashboard Builder."
---

# System Control and Dashboard

## System Control

A system has two things that can be started and stopped.

| What | Where | Effect |
|---|---|---|
| **The system** | Home page, **Stop / Start** on the system card | Stops or starts the whole system. The card shows running while it is started. |
| **AI detection** | **Start / Stop** on the Dashboard or on Camera Setup | Starts or stops detection inside a running system. When stopped, the last counts stay on the cards. |
| **Auto-start** | Home page, switch on the system card | Starts the system automatically whenever the IRIV boots up. |

:::note

The Start button on the Dashboard only appears once the camera and model are set up.

:::

## Dashboard

Go to Overview > Dashboard to see the live video and cards update in real time.

![Dashboard](/img/software/iriv-edgeai-studio/manual/dash-page.webp)

*Figure 1: Dashboard*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Stop / Start** | Stops or starts AI detection. |
| 2 | **Edit dashboard** | Opens the Dashboard Builder to change the layout. |
| 3 | **Analytics** | Goes to the Analytics page. |
| 4 | **Live video** | The camera picture with a box and label around each detected object. |
| 5 | **Cards** | The cards built on your workflow, here In, Out, Inside and Crossing. |
| 6 | **Status bar** | CPU, RAM, CPU temperature, NPU temperature, loaded models and FPS. |

### Building your own dashboard

Click **Edit dashboard** to open the Dashboard Builder.

![Dashboard Builder](/img/software/iriv-edgeai-studio/manual/dash-builder.webp)

*Figure 2: Dashboard Builder*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Back to dashboard** | Returns to the Dashboard. |
| 2 | **Widgets** | Ready-made widgets: **Live video** (the camera feed), **Camera snaps** (latest snapshots), **Class filter** (pause or run a named Class Filter), **Image card** (a picture you upload) and **Text card** (your own words). Drag one onto the canvas, or double-click it to add it at the end. |
| 3 | **Dashboard cards** | The cards you drew on the Workflow canvas, grouped by kind (Number tile, Area chart, Table). Drag one onto the canvas, or click it to add it at the end. |
| 4 | **Size and View** | **Small / Medium / Big** set the card size; **View** shows a preview. |
| 5 | **Canvas** | Drag a widget by the handle at its top left to move it, drag its bottom-right corner to resize it, use the arrows to move it up or down, and click × to remove it. |
| 6 | **Properties** | Click a widget on the canvas to edit its settings here. |
| 7 | **Save** | The badge says unsaved while you have changes. Click **Save**, then go back to the Dashboard to see the result. |

### Widget properties

Click a widget on the builder canvas. Its settings open in the **Properties** panel, in four groups: Card, Data, Appearance and Layout.

![Widget Properties](/img/software/iriv-edgeai-studio/manual/x-builder-props.webp)

*Figure 3: Widget Properties*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Selected widget** | The widget being edited. |
| 2 | **Card** | The Title, the Caption and **Show as**. |
| 3 | **Data** | Where the value comes from and how it is worked out. |
| 4 | **Appearance** | Title, colours, sizes and animation. |
| 5 | **Layout** | Width, order and when the widget is shown. |

| Setting | Choices |
|---|---|
| **Show as** | stat tile (one value: number or text), gauge (a dial), status (a state), table (the latest rows), Bar chart, Pie chart, Donut chart, Radar chart, Line graph, Spline graph (smoothed), Area graph (filled), timeline, heatmap, live video, camera snaps. |
| **Source** | Live value (a value a rule publishes, as it is right now), Live counts by group, Recent events, Past events counted, History over time, or dataset (a table of the Database). |
| **Work out** | total rows, total value, average value, smallest value, largest value, the latest value, total different values, or value changes. |
| **Of which column** | The column of the table that is worked out. |
| **Date range** | All time, or Follow the Analytics date picker, among others. |
| **Unit label** | A word shown after the value, for example cars. |
| **Camera** | For a live video widget: the camera it shows. Blank means the first camera. |

![Appearance Settings of a Widget](/img/software/iriv-edgeai-studio/manual/x-builder-appearance.webp)

*Figure 4: Appearance Settings of a Widget*

| Appearance setting | Choices |
|---|---|
| **Show title** | Shows or hides the title of the card. |
| **Placement** | Alignment: Left, Centre or Right. Position: Above, Middle or Below. |
| **Template** | plain, accent (filled with the colour), outline (coloured border) or soft (faint tint). |
| **Accent colour / Card colour** | Pick the colours of the card. |
| **Title & note size / Value size** | S, M, L or XL. |
| **Animation** | none, fade in, scale in, scale out, slide up, down, left or right, rotate in, grow, stagger, fade out and back, morph, opacity, colour transition, or enter / update / exit. Grow and stagger need a chart. |

| Layout setting | Choices |
|---|---|
| **Width** | 1 of 4, 2 of 4, 3 of 4 or 4 of 4 of the page width. |
| **Arrange** | Bring to front, Bring forward, Send backward or Send to back. |
| **Grid cell** | The position of the widget on the grid. |
| **Only when capability** | Always show, or show the widget only when the system has a certain capability. |

For every card type, the builder settings and the colours, see [Dashboard and Analytics](./dashboard-and-analytics/index.md).

## Live Preview

Open Live Preview from the main sidebar to watch up to 4 feeds at once without lag.

![Live Preview with four feeds](/img/software/iriv-edgeai-studio/image168.webp)

1. **Live Preview** - Opens Live Preview from the Run menu of the main sidebar.

2. **Feed Count** - How many of the 4 feeds are open; clear the ones you are not watching.

3. **Grid / Spotlight**

    - **Grid** - all feeds the same size.

    - **Spotlight** - one large feed.

4. **Refresh devices** - Click it if a newly connected camera does not appear.

5. **Feeds** - Pick a system and camera in each slot to show up to 4 live feeds.

    - **Feed name** - the system and camera shown, e.g. DEMO UK · IP camera.
    - **FPS** - the Hailo (AI) and camera frame rates.
    - **×** - clears the feed from the slot.

    ![Feed header with name, FPS and clear button](/img/software/iriv-edgeai-studio/image98.webp)

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
