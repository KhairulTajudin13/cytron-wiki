---
title: "IRIV EdgeAI Studio Board I/O and Front Panel"
sidebar_label: "Board I/O and Front Panel"
sidebar_position: 3
description: "Choose which IRIV EdgeAI CM5 terminals IRIV EdgeAI Studio controls, and set up the OLED pages, USER button and buzzer."
---

# Board I/O and Front Panel

## Board I/O

Go to Settings > Board I/O. This page decides which hardware connections are controlled by IRIV EdgeAI Studio. Connections it controls can be used by the Board I/O nodes in the Workflow.

![Hardware Inputs and Outputs](/img/software/iriv-edgeai-studio/manual/set-boardio.webp)

*Figure 1: Hardware Inputs and Outputs*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Front Panel Controls** | While the front panel is on, it uses the Button and Buzzer. To drive them from a workflow instead, turn off front-panel control under Settings > Front Panel. |
| 2 | **Connection** | DI0 and DI1 (digital inputs), DO0 and DO1 (digital outputs), L0 and L1 (PWM / LED), BUZZER (digital output) and BUTTON (digital input). |
| 3 | **Hardware Pin** | BCM 22, 27, 23, 24, 12, 13, 19 and 4, in the same order. |
| 4 | **Currently Used By** | Shows which rule is using each connection. |
| 5 | **Device Control** | Switch a connection off to hand it to another program. This device will then not read or drive it. |
| 6 | **Node-RED Integration** | Starts or stops the Node-RED flow tool installed on the board. While it runs, its flow controls the connections it uses, plus the display, the buzzer and the USER button. |

:::note

A released connection is no longer offered in the workflow node list. Workflows that use it stay saved but do not operate until this device controls the connection again. A connection cannot be released while a rule is using it.

:::

## Front Panel

Go to Settings > Front Panel to control the board’s OLED display, the USER button and the buzzer.

![Front Panel Settings](/img/software/iriv-edgeai-studio/manual/set-frontpanel.webp)

*Figure 2: Front Panel Settings*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Front panel switch** | Turns the front panel on or off and shows whether the Screen, USER button and Buzzer are ready. |
| 2 | **Preview** | Shows what the OLED is displaying. |
| 3 | **Next on device / Beep** | Moves the real display to the next page, or sounds the buzzer. |
| 4 | **Pages** | The pages the USER button steps through: Identity, Wi-Fi access point, Dashboard address, IP addresses and Status. Untick a page to drop it from the rotation, or click its name to preview it. |
| 5 | **Controls** | **USER button steps the pages**, **Buzzer** (a short beep on every press) and **Hold USER for 5 seconds to reset the master password**. The access point name is shown for reference. |
| 6 | **Discard / Save** | Click **Save** to keep your changes. |
| 7 | **Refresh** | Reloads the front panel status. |

![Status Screen on the OLED Display](/img/software/iriv-edgeai-studio/manual/oled-status.webp)

*Figure 3: Status Screen on the OLED Display*

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
