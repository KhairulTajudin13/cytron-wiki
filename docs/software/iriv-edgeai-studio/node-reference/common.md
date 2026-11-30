---
title: "IRIV EdgeAI Studio Common Nodes"
sidebar_label: "Common"
sidebar_position: 2
description: "The Common nodes of the IRIV EdgeAI Studio Workflow: Inject, Group, Delay and Catch (on error), with every setting explained."
---

# Common Nodes

## Inject

A button you press to send one value into the workflow by hand. It can also fire by itself when the system starts, or again and again on a timer.

**Example:** Press it to take a test photo, or to try out an alert without waiting for something to happen.

| Connection | Description |
|---|---|
| **Goes in** | Nothing can be wired into this node. Nothing, it starts the flow itself. |
| **Comes out** | One value each time it fires (a number, some text, on or off, or the time). |
| **Once wired** | Inject waits for you to press it. |

![Inject Properties](/img/software/iriv-edgeai-studio/manual/node-common-inject.webp)

*Figure 1: Inject Properties*

| Setting | What it does |
|---|---|
| **Inject Name** | The name shown wherever this node appears. |
| **Payload** | What each press puts on the wire: a number, true or false, text, JSON, or the time it fired. A number or true or false can be tested and calculated with.<br />• **a-z string** - Sends a piece of text you type. Text can be sent on by MQTT, HTTP or Python, but cannot be used in sums.<br />• **0-9 number** - Sends a number you type. The nodes after it can test it and use it in sums.<br />• **true / false** - Sends true or false, read as 1 or 0. Use it to switch something on or off by hand.<br />• **JSON** - Sends structured data you type in a box, which must be valid JSON. Useful for MQTT, HTTP or Python nodes that expect it.<br />• **timestamp** - Sends the time at the moment it fires, so there is nothing to type. Good when you only need a signal to start something. |
| **Topic** | Optional. A label that travels beside the payload. |
| **Inject once after** | A tick box. Ticked, it fires once this many seconds after the app starts. The default is 0.1. |
| **Trigger** | Manual means you click the node. Automatic fires by itself on a repeat, and the button becomes Start and Stop.<br />• **manual - click the node** - It fires only when you click Inject on the node or its dashboard button. Good for testing.<br />• **automatic - every interval** - It fires by itself again and again, every interval you set below. The button becomes Start and Stop. |
| **every** | Only shown for automatic. How long between firings, as a number and seconds, minutes or hours. |
| **Start repeating when the app starts** | Only shown for automatic. Off waits for you to press Start on the node. It is on by default. |
| **Frames per snapshot** | Only shown when wired into a Snapshot Detection Stream. How many camera frames it detects each time this fires. The default is 1. |

## Group

A coloured box with a name, to tag a part of your workflow. Drop nodes inside it and they move together when you drag the group by its name. It changes nothing in how the workflow runs.

**Example:** Put everything about the main gate in a blue group called Gate A, so it is easy to find on a busy canvas.

| Connection | Description |
|---|---|
| **Goes in** | Nothing can be wired into this node. Nothing, nodes are placed inside it. |
| **Comes out** | Nothing, it only labels the nodes inside. |
| **Once wired** | Group keeps the nodes inside it together. |

| Setting | What it does |
|---|---|
| **Group Name** | The tag shown on the group. Use it to say what this guide of the workflow is for. |
| **Colour** | Pick one of the swatches or any colour you like. Groups of the same colour read as one family. |
| **On the canvas** | Drag the name tag to move the group and everything inside it. Drag the corner to make it bigger. A node belongs to the group when its middle is inside the box. |

## Delay

Waits for a set time before passing on, so whatever comes after it fires later.

**Example:** Wait 5 seconds after an alert before taking a photo.

| Connection | Description |
|---|---|
| **Goes in** | The moment something fires. |
| **Comes out** | The same moment, but later. |
| **Once wired** | Delay waits, then carries on. |

![Delay Properties](/img/software/iriv-edgeai-studio/manual/node-logic-delay.webp)

*Figure 2: Delay Properties*

| Setting | What it does |
|---|---|
| **Wait for** | How many seconds the nodes after this one wait before they fire. Two delays in a row add up. The default is 5. |

## Catch (on error)

Reacts when another node breaks, so a mistake is noticed instead of quietly showing zero.

**Example:** Send a warning when a formula fails.

| Connection | Description |
|---|---|
| **Goes in** | A node that can fail. |
| **Comes out** | A signal when it fails. |
| **Once wired** | Catch (on error) reacts if it fails. |

![Catch (on error) Properties](/img/software/iriv-edgeai-studio/manual/node-logic-catch.webp)

*Figure 3: Catch (on error) Properties*

| Setting | What it does |
|---|---|
| **Raise as** | How serious the event is: a note, an alert or a violation.<br />• **note (info)** - The error is logged as a note, the lowest level. Use it when you only want a record of it.<br />• **alert (warn)** - The error is raised as an alert. The default, for faults someone should look at.<br />• **violation (critical)** - The error is raised as a violation, the most serious level. Use it when a broken rule must be fixed at once. |
| **Message (optional)** | The text shown when this fires. Leave blank for the default wording. |
| **Cooldown (s)** | The shortest time between two events, so one fault does not flood you. The default is 60. |

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
