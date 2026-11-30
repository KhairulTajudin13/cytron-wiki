---
title: "IRIV EdgeAI Studio Create a System"
sidebar_label: "Create a System"
sidebar_position: 3
description: "Create an AI vision system in IRIV EdgeAI Studio from a template or a blank canvas, then start it and follow the 3-step setup guide."
---

# Create a System

## Create Your First System

A system is one AI vision application: its model, cameras, workflow, dashboard and data. The quickest way to create one is from a template.

### 1. Explore a template

On the Home page, hover a template such as **People Counting** and click **Explore this**.

![Template Preview](/img/software/iriv-edgeai-studio/manual/tpl-preview.webp)

*Figure 1: Template Preview*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Template name** | The name and a short description of the template. |
| 2 | **Use this template** | Starts a new system from this template. |
| 3 | **Close** | Closes the preview. |
| 4 | **Preview video** | A short video of the finished system. |
| 5 | **What you get** | The dashboard, workflow and records that come with the template. |

:::note

Templates are updated together with each software update. Systems you already created from a template are not changed.

:::

### 2. Name the system

Click **Use this template**. The **Create an AI-vision system** window opens. You can also open it from an empty **Click Here** slot or from **Get Started**.

![Create an AI-Vision System, Step 1 of 2](/img/software/iriv-edgeai-studio/manual/wiz-1.webp)

*Figure 2: Create an AI-Vision System, Step 1 of 2*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Template** | The template to start from. Click another one to change it. |
| 2 | **System name** | Type a name, for example “People Counting”. Everything technical is set up for you. |
| 3 | **Save data on** | Choose **eMMC** or **NVMe**. Each shows the space left. NVMe is recommended for recordings. |
| 4 | **Cancel / Next** | Click **Next** to review. |
| 5 | **Step** | Shows your place in the two steps. |

### 3. Review and create

![Create an AI-Vision System, Step 2 of 2](/img/software/iriv-edgeai-studio/manual/wiz-2.webp)

*Figure 3: Create an AI-Vision System, Step 2 of 2*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Summary** | Check the template, name, system name (used in its address), subtitle, address, start setting and where the data is saved. |
| 2 | **Back** | Returns to the first step. |
| 3 | **Create system** | Creates the system. |

A message confirms that the system is ready. Its card appears under **Your systems**, and the capacity monitor counts go up.

![New System on the Home Page](/img/software/iriv-edgeai-studio/manual/home-created.webp)

*Figure 4: New System on the Home Page*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **System card** | The new system. |
| 2 | **Capacity monitor** | Shows 1 / 4 systems, AI processes and cameras in use. |
| 3 | **Running count** | How many of your systems are running, for example 1 of 1 running. |
| 4 | **Confirmation** | “People Counting is ready”. |

:::note

A system created from a template starts straight away and plays the test video that comes with the template, so you can see it working before you connect your own camera.

:::

## The System Card

Hover the system card to show its buttons.

![System Card Buttons](/img/software/iriv-edgeai-studio/manual/card-hover.webp)

*Figure 5: System Card Buttons*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Stop / Start** | Stops or starts the system. |
| 2 | **Delete** | Removes the system for good, after a confirmation. |
| 3 | **Open system** | Opens the system. |
| 4 | **Set image** | Sets the picture shown on the card. |
| 5 | **Edit this system** | Changes the name shown on the card. |
| 6 | **Save as template** | Saves this system as a template under My templates. |
| 7 | **Export this system to a file** | Downloads the system so it can be imported on another board. |
| 8 | **Status** | Shows running when the system is started. |
| 9 | **Auto-start** | Switch it on to start the system automatically whenever the IRIV boots up. |

:::tip

Turn on Auto-start if the system should keep running after a power cut or reboot.

:::

![Edit System Window](/img/software/iriv-edgeai-studio/manual/edit-system.webp)

*Figure 6: Edit System Window*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **System name** | Type the new name. Leave it blank to go back to the original name. |
| 2 | **Save** | Saves the name. |

### Save a system as a template

Click **Save as template** on the system card to reuse the system as a starting point for new systems.

![Save as Template](/img/software/iriv-edgeai-studio/manual/x-saveastemplate.webp)

*Figure 7: Save as Template*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Template name** | The name shown under My templates. |
| 2 | **Description (optional)** | One line about what the template is for. |
| 3 | **What is kept** | The workflow, zones, dashboard and settings are kept. Cameras, passwords, ports and recorded data are not. A template never runs by itself; you create a new system from it. |
| 4 | **Save on** | Choose **eMMC** or **NVMe**. |
| 5 | **Save template** | Saves the template. |

### Export a system

Click **Export this system to a file** on the system card. The system is downloaded as a .zip file, which can be added to another board with **Import system**. Export a system before deleting it if you may need it again.

### Delete a system

Click the red **Delete** button on the system card. A confirmation window appears.

![Delete a System](/img/software/iriv-edgeai-studio/manual/x-delete-system.webp)

*Figure 8: Delete a System*

:::warning

Deleting stops the system and removes it from the board with its workflow, dashboard, pictures and recorded data. This cannot be undone.

:::

## Open the System

Click **Open system** on the card. The system opens on its Dashboard, and a welcome window offers to guide you through the setup.

![System Interface and Welcome Window](/img/software/iriv-edgeai-studio/manual/sys-welcome.webp)

*Figure 9: System Interface and Welcome Window*

The system interface consists of several sections that you should be familiar with.

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Sidebar** | The pages of this system, grouped as Overview, AI Configuration, Data, AI Preparation and Diagnostics. |
| 2 | **Home icon** | Returns to the Home page (Back to Systems). |
| 3 | **Sidebar toggle and page name** | Hides or shows the sidebar, and shows where you are. |
| 4 | **Guide** | Opens the guide for the page you are on. |
| 5 | **Welcome window** | Lists the six steps of the setup guide. |
| 6 | **Start** | Starts the setup guide at AI Models. |
| 7 | **Skip** | Skips the setup guide. Skip (or ×) also turns the page guides off. |
| 8 | **Status bar** | CPU, RAM, CPU temperature, NPU temperature, number of loaded models and FPS. |
| 9 | **Page buttons** | The buttons of the current page, here Stop, Edit dashboard and Analytics. |

| Sidebar group | Pages |
|---|---|
| **Overview** | Dashboard, Analytics, Footage |
| **AI Configuration** | AI Models, Camera Setup, Workflow |
| **Data** | Database |
| **AI Preparation** | Dataset, Dataset Library |
| **Diagnostics** | Events Logs, System Log |

### The setup guide

The setup guide takes you through six pages in order: **AI Models**, **Camera Setup**, **Database**, **Workflow**, **Dashboard** and **Analytics**. While it runs, a **Setup guide** box stays at the bottom of the sidebar, and each page opens its own page guide.

| Item | What it does |
|---|---|
| **Setup guide box** | Shows the current step, for example Step 1 of 6: AI Models. |
| **Next: \<page>** | Moves on to the next page of the setup guide. |
| **Skip the guide** | Ends the setup guide. |
| **Page guide window** | Explains the page step by step with **Back** and **Next**. The dots show your place. |
| **Minimise** | Docks the page guide at the bottom right so you can work on the page. Click the expand icon to open it again. |
| **Close (×)** | Closes the page guide. |
| **Page guides switch** | When off, guides stay closed. Switch it on to see them again. The same switch is at the bottom of the sidebar once the setup guide has ended. |

:::tip

The guide window may cover part of the page. Minimise it, set up what is needed on the page, then open it again and carry on.

:::

### The status bar

The status bar at the bottom of every system page shows the health of the device at a glance. Hover a value to read what it means.

| Item | Meaning |
|---|---|
| **CPU** | Processor use since the previous sample. |
| **RAM** | Memory in use. |
| **CPU°** | CPU temperature. The board slows down when it gets hot. |
| **NPU°** | Temperature of the Hailo accelerator. |
| **MODELS** | The number of cameras running AI on the accelerator right now. |
| **FPS** | Frames a second the detection app is actually managing. |
| **State** | Shown at the right end, for example ANALYSING while detection is running. |

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
