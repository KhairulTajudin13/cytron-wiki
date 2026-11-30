---
title: "IRIV EdgeAI Studio Events Log and System Log"
sidebar_label: "Events Log and System Log"
sidebar_position: 10
description: "Read the Events Log and the System Log in IRIV EdgeAI Studio to see alerts, violations and what the device has been doing."
---

# Events Log and System Log

The two pages under **Diagnostics** show what happened and why.

## Events Log

Go to Diagnostics > Events Logs to see what the cameras captured. Events are stored according to your retention settings.

![Events Log](/img/software/iriv-edgeai-studio/manual/events-page.webp)

*Figure 1: Events Log*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Live / System Log** | **Live** freezes or follows the list; **System Log** goes to the System Log. |
| 2 | **Filters** | Search, Severity, Type, Zone, Camera, Date range and Sort. |
| 3 | **Export CSV, Export LOG, Clear filters, Clear events** | Download the events, reset the filters, or delete the events. |
| 4 | **Events** | Time, Severity, Type, Zone, Camera, Event and Status. Click **footage** to open the capture of an event, or the arrow for details. |
| 5 | **Previous / Next** | Move between pages. |

Click an event to open its details. The list pauses while you read; click **Resume** to follow new events again.

![Event Details](/img/software/iriv-edgeai-studio/manual/x-events-details.webp)

*Figure 2: Event Details*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Paused / Live** | Click **Live** to freeze the list where it is. It then shows Paused. |
| 2 | **Resume** | Follows new events again. |
| 3 | **Selected event** | Click the row again to close its details. |
| 4 | **Footage** | Opens the snapshot of this event. |
| 5 | **Details** | Time, Event ID, Event type, Severity, Event, Camera, Object class, Confidence, Tracking ID, Status, Device, Device name and Snapshot. |
| 6 | **Raw record** | The full record of the event. |
| 7 | **Copy** | Copies the details. |

## System Log

Go to Diagnostics > System Log to see what the software of this system did since it last started.

![System Log](/img/software/iriv-edgeai-studio/manual/syslog-page.webp)

*Figure 3: System Log*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Live** | Freezes or follows the list. |
| 2 | **Filters** | Search, Level, Category, Event ID, Module, User, Status, Date range and Sort. |
| 3 | **Export CSV, Export LOG, Clear filters, Capture debug, Clear ring, Clear Log** | Download or clear the records; tick **Capture debug** to record debug messages as well. |
| 4 | **Level counts** | The number of CRITICAL, ERROR, WARNING, INFO and DEBUG records. |
| 5 | **Records** | Time, Level, Category, Event ID, Module, Message, User and Status. |

:::tip

If a system stops working, check the About page first ([Device Health and Hardware](./device-health-and-hardware.md)), then the System Log.

:::

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
