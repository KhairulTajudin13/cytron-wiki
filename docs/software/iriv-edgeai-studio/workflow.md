---
title: "IRIV EdgeAI Studio Workflow and Nodes"
sidebar_label: "Workflow and Nodes"
sidebar_position: 6
description: "Build IRIV EdgeAI Studio logic with drag-and-drop nodes: the node palette, the six main nodes and four example workflows."
---

# Workflow and Nodes

Go to AI Configuration > Workflow. A workflow tells your system what to do with what the camera sees. Drag nodes from the list onto the canvas and wire them from left to right.

![Workflow Page](/img/software/iriv-edgeai-studio/manual/wf-page.webp)

*Figure 1: Workflow Page*

The Workflow page consists of several sections that you should be familiar with.

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Search nodes** | Find a node by name. |
| 2 | **Nodes Guideline** | Opens a page that explains every node. |
| 3 | **Node list** | Every node, grouped by job. The number beside a group is how many nodes it holds. |
| 4 | **Canvas** | Drop nodes here and wire them together. |
| 5 | **Top bar** | Broker and detection status, save, undo and tools (see below). |
| 6 | **Zoom controls** | Zoom in, zoom out, fit the whole workflow on screen, and full screen. |
| 7 | **Minimap** | A small map of the whole canvas. |
| 8 | **Show / hide panel** | Hides or shows the panel on the right. |
| 9 | **Workflow guide** | Teaches how a workflow is built, in three modules. |
| 10 | **Properties** | The settings of the node you open. |

![Workflow Top Bar](/img/software/iriv-edgeai-studio/manual/wf-topbar.webp)

*Figure 2: Workflow Top Bar*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **AI Detection** | Green while AI detection is running, red when it is stopped. |
| 2 | **saved** | Shows that the workflow is saved. |
| 3 | **auto-save** | Tick it to save every change automatically. |
| 4 | **Undo / Redo** | Undo or redo your last change. |
| 5 | **Debug** | Shows the live values flowing through each node. |
| 6 | **Tidy up** | Arranges the nodes neatly. |
| 7 | **More tools** | Opens the menu. |
| 8 | **Export / Import** | **Export** downloads the workflow as a file. **Import** adds the nodes of a file to this canvas; nothing is replaced. |

The chip at the left of the top bar shows the built-in MQTT broker, for example running on :1883 (network, open - no password).

:::note

A node only acts when data reaches it through a wire, so every node you want to run must be connected to the chain.

:::

## Working on the canvas

| To do this | Do this |
|---|---|
| **Add a node** | Drag it from the node list onto the canvas. |
| **Wire two nodes** | Drag from the output dot on the right of one node to the input dot on the left of the next. Data flows from left to right. |
| **Open a node’s properties** | Double-click the node. Its settings open in the right column. Change them, then click **Save**. |
| **Move around** | Drag an empty part of the canvas. |
| **Zoom in and out** | Use the mouse wheel, or the + and - buttons at the bottom left of the canvas. |
| **More actions** | Right-click a node, a selection or an empty spot. |
| **Delete a node** | Select the node, then press Delete or use the right-click menu. |

![Node Properties](/img/software/iriv-edgeai-studio/manual/wf-props.webp)

*Figure 3: Node Properties*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Selected node** | Double-click a node to open it, here the Counter. |
| 2 | **Node name** | The kind of node. Tick **OID** if a later node needs the ID of each object. |
| 3 | **Summary** | What goes in, what the node does and what comes out. |
| 4 | **Name** | A name of your own for this node. |
| 5 | **Settings** | The settings of this node, for example What it counts, Which way counts and How it counts. |
| 6 | **Save** | Saves the settings of the node. |

## Right-click menu and shortcuts

Right-click a node, a selection or an empty part of the canvas to open the menu.

![Workflow Right-Click Menu](/img/software/iriv-edgeai-studio/manual/x-wf-contextmenu.webp)

*Figure 4: Workflow Right-Click Menu*

| Menu item | Shortcut | What it does |
|---|---|---|
| **Insert** |  | Adds a node at this spot. |
| **Undo / Redo** | Ctrl+Z / Ctrl+Shift+Z | Undoes or redoes the last change. |
| **Cut / Copy / Paste** | Ctrl+X / Ctrl+C / Ctrl+V | Moves or copies the selected nodes. |
| **Duplicate** |  | Makes a copy of the selected nodes. |
| **Disconnect wires** |  | Removes every wire of the selected nodes. |
| **Delete** | Del | Deletes the selected nodes. |
| **Select all** | Ctrl+A | Selects every node on the canvas. |
| **Export selection…** |  | Saves only the selected nodes to a file. |

| Other controls | What it does |
|---|---|
| **MQTT broker chip** | Shows the state of the built-in broker. Click it to open the broker settings. |
| **auto-save** | When off, nothing reaches the running app until you press Save. |
| **Tidy up** | Arranges every node from left to right in pipeline order. |
| **Panel edges** | Drag the edge of the node list or of the right panel to resize it, or all the way to the side to close it. |

## Debug panel

Click **Debug** in the top bar to watch the live values of the workflow while it runs.

![Debug Panel](/img/software/iriv-edgeai-studio/manual/x-wf-debug.webp)

*Figure 5: Debug Panel*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Debug** | Opens and closes the panel. |
| 2 | **Live / Close** | Shows that the values are live; × closes the panel. |
| 3 | **Values / Events / Problems** | The live values of each node, the latest events, and any problems found in the workflow. |
| 4 | **Find a value / Pinned only** | Search for a value, or show only the ones you pinned. |
| 5 | **Values** | One block per node, for example the Line counter with In, Out, Inside, Crossings and their totals. Click the arrow of a block to pin it. |

## Node list

The nodes are grouped by what they are used for.

| Group | Nodes | Used for |
|---|---|---|
| **Common** | Inject, Comment, Group, Link out, Link in, Debug, Delay, Catch (on error) | Everyday helpers: send a value by hand, write a note, label a part of the workflow, join two parts without a long wire, see the values passing through, wait before passing on, and react when another node breaks. |
| **Input - Source** | Detection Stream | The starting point. It hands on everything the AI sees in the camera picture. |
| **Input - Filters** | Class Filter, Zone Filter, Pre-process | Keep only the kinds of object you choose; point to an area or line drawn on Camera Setup; clean up the picture before the AI looks at it. |
| **Input - Board I/O** | Board Input (DI), Board Output (DO), Buzzer, Board PWM (L0/L1) | Read a switch or sensor on DI0 or DI1; switch DO0 or DO1; sound the buzzer; set the strength of L0 or L1 (0 to 255). |
| **Input - Schedule** | Schedule | Do something at set times: every few minutes, every hour, day, week or month. |
| **Processing - AI Input Processing** | Counter, Classification, Anomaly, Cycle Time, Travel Time (A → B) | Count objects; tell whether an object of the chosen kind is there; judge a photo as GOOD or NG; measure time; measure how long an object takes from line A to line B. |
| **Processing - Math** | Total Value, Arithmetic, Logic, Custom Formula | Add things up over time; do a sum with two values; combine true / false values; calculate with a formula. |
| **Logic - Control** | If / Else if, Multi, Trigger, Recorded Trigger, Function, Call Function | Check a value and choose a way out; check several values with AND / OR; mark the moment something becomes true; reuse a piece of workflow. |
| **Logic - Variables** | New variable, and the variables in use | Keep a value, such as a status, and change it when a test holds. |
| **Storage - Database** | Data tables, Query, CSV File | Save a row into a table each time something fires; ask the database a question; turn rows into a CSV file to send. |
| **Visualization - Dashboard & Analytics** | Card Widget, Chart Widget | Show a value as a card (number tile, gauge, verdict or table) or as a chart on the Dashboard and Analytics. |
| **Actions - Outputs** | Zone Switch, Image Snapshot, Recording Clip | Turn a zone on or off; save a photo; record a short clip, including a few seconds from before it happened. |
| **Actions - Integration** | MQTT Subscribe, MQTT Publish, Webhook / REST, Publish to HTTP, API Value (fetch), Modbus Read, Modbus Write, Email, Send Command, Send Images, Send Message | Exchange values with other machines by MQTT, HTTP and Modbus, and send email and Telegram messages. |

:::note

A node shows a red message when something it uses is missing, for example an unwired input. Open the node and fix the setting.

:::

## Nodes Guideline

Click **Nodes Guideline** above the node list to read about any node before using it.

![Nodes Guideline Page](/img/software/iriv-edgeai-studio/manual/wf-guideline.webp)

*Figure 6: Nodes Guideline Page*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Back to Workflow** | Returns to the canvas. |
| 2 | **Choose node type** | Pick a node on the left. |
| 3 | **Selected node** | How the node looks on the canvas. |
| 4 | **Function and rules** | What it does, an example, what goes in and what comes out. |
| 5 | **What it can be connected with** | What can feed it (From / Input) and what it can feed (To / Output). Click one to see what that connection means. |
| 6 | **Properties** | The real settings panel of the node. Every setting is numbered; follow them with **Next**. |

## Workflow guide

The Workflow guide on the right builds a complete example in three short modules. Each one adds a few nodes and ends with something you can see. A numbered red ring marks the nodes each step is about.

| Module | Steps | Result |
|---|---|---|
| **1. Basic AI System** | Detection Stream (what the camera sees), Class Filter (the kind of object), Zone Filter (the place to watch), Counter (count what is inside), Card Widget (show the count) | A card that shows the number of people in a zone. |
| **2. Condition & Trigger** | If / Else if (test the number), Trigger (raise the violation), Card Widget, Variable (keep a status), Change Variable (change it when the test holds) | A violation is raised and shown when the count goes over a limit. |
| **3. Database** | Data Table (log it in a table), then Card and Chart Widgets (show the log, the chart and the total) | Every violation is logged, charted and totalled. |

## Example: the People Counting workflow

The People Counting template comes with this workflow already wired. It counts people crossing a line, records every crossing and shows the results.

![People Counting Workflow](/img/software/iriv-edgeai-studio/manual/wf-full.webp)

*Figure 7: People Counting Workflow*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Camera & AI Model** | **Detection Stream** sends out every object the model detects. |
| 2 | **AI Input** | **Class Filter** keeps only person. **Zone Filter** brings in Line 1. **Counter** (line counter) counts the crossings and gives In, Out, Inside and Crossings. |
| 3 | **AI Logic** | **If / Else if** checks which way the person went, and two **Variable** nodes keep the status in or out. |
| 4 | **Data Logging** | Two **Data Table** nodes write a row to the People Counting table on each crossing, with the columns in, out and status. |
| 5 | **Data Logic** | Two **Arithmetic** nodes work out the totals. |
| 6 | **Dashboard & Analytics** | **Card Widgets** show In, Inside, Crossing and Out as number tiles and the People Counting Log as a table, and a **Chart Widget** (Enter Graph) draws an area chart. |

| Counter setting | Choices |
|---|---|
| **What it counts** | Line Counter when a line is wired into its Line input. Take the line off to count a zone or the whole view instead. |
| **Which way counts** | Going in, Going out, or Both ways (in and out). |
| **How it counts** | live (objects on the line right now), running total - every crossing, or running total - each object once (by OID). |

Every node and every setting is explained in the [Node Reference](./node-reference/index.md). Cards and charts are explained step by step in [Dashboard and Analytics](./dashboard-and-analytics/index.md).

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
