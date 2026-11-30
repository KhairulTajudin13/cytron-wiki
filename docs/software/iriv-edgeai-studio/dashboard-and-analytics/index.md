---
title: "IRIV EdgeAI Studio Dashboard and Analytics"
sidebar_label: "Dashboard and Analytics"
sidebar_position: 1
description: "A step-by-step guide to the Dashboard and Analytics pages of IRIV EdgeAI Studio: from a node in the Workflow to a card or chart on a page."
---

# Dashboard and Analytics

This guide explains everything about the **Dashboard** and **Analytics** pages of IRIV EdgeAI Studio version 1.0.16. It follows one path from start to end: you create a card or chart in the Workflow, place it on a page in a builder, and then read it on the Dashboard or Analytics page. It also covers snapshots on the Footage page, and how to add your own Analytics pages.

The pictures in this guide were taken on a system called **People Counting**, which counts people who cross a line at an entrance. Your own system will show your own names and numbers.

### Before you start

1. A system has been created and opened. See [Create a System](../create-a-system.md).
2. An AI model is selected and a camera is added. See [AI Models](../ai-models.md) and [Camera Setup and Zones](../camera-setup.md).
3. The Workflow has at least one rule that produces a value, for example a **Counter**.
4. You are signed in with an account that may edit the system. Only an administrator can edit Analytics pages.

### How to read this part

1. Every procedure is a numbered list. Do the steps in order.
2. A number in a red circle on a picture matches the same number in the list under that picture.
3. Words in **bold** are the exact names of buttons, fields and choices on the screen.
4. A special word is explained the first time in the next section. Go back to that section whenever you meet the word again.

## How It Works

Nothing appears on the Dashboard or Analytics page by itself. Every card and chart starts as a node in the Workflow. Figure 1 shows the full path.

![From the Camera to the Dashboard and Analytics Pages](/img/software/iriv-edgeai-studio/manual/d-info-flow.webp)

*Figure 1: From the Camera to the Dashboard and Analytics Pages*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Camera** | Sends the live picture to the IRIV EdgeAI CM5. |
| 2 | **AI model** | Finds the objects in each picture. |
| 3 | **Workflow rule** | Nodes such as Class Filter, Zone Filter and Counter decide what is counted or checked. The result is a value. |
| 4 | **Data Table (optional)** | Saves each result as a row in the Database. Use it when you need the history, for example the total for last week. |
| 5 | **Card Widget or Chart Widget** | Turns the value into a card or a chart. You give it a name. |
| 6 | **Dashboard cards list** | Every named card and chart is listed in both builders. |
| 7 | **Place it on a page** | You click the card in the list, arrange it and save. |
| 8 | **Dashboard and Analytics** | The card now shows on the page. |

### Dashboard or Analytics: which page to use

|   | Dashboard | Analytics |
|---|---|---|
| **Purpose** | Watch what is happening now. | Study what happened on the dates you pick. |
| **Pages** | One page. | The **Overview** page, plus up to 19 pages that you add. |
| **How often it refreshes** | About twice every second. | Every 4 seconds. |
| **Date picker** | None. | Yes. The default is this month, with today selected. |
| **Widgets only found here** | Live video, Camera snaps, Class filter, buttons. | None. Live widgets are not offered on Analytics. |
| **Download** | None. | **Download PDF** for the page, and **CSV** on each table card. |
| **Edit button** | **Edit dashboard** | **Edit layout** |

:::note

A new card from the Workflow is listed in the builders, but it is not placed on the Dashboard for you. You decide which page it goes on.

:::

## Pages in This Guide

1. [Words Used](./words-used.md) - every special term, explained once.
2. [Create a Card or Chart in the Workflow](./create-a-card-or-chart.md)
3. [What Each Choice Shows](./what-each-choice-shows.md) - every card and chart type with a picture.
4. [Put Cards on the Dashboard](./put-cards-on-the-dashboard.md) - the builder, the settings and the colours.
5. [Analytics Pages](./analytics-pages.md) - add, rename and delete pages, and download a report.
6. [Snapshots and the Footage Page](./snapshots-and-footage.md) - separate photos by snapshot name and by camera.
7. [Troubleshooting](./troubleshooting.md)

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
