---
title: "IRIV EdgeAI Studio Main Screen and Updates"
sidebar_label: "Main Screen and Updates"
sidebar_position: 2
description: "The IRIV EdgeAI Studio main screen: sidebar, system buttons, notifications, capacity monitor, system cards, power menu, and how to update or roll back the software."
---

# Main Screen and Updates

## Home Page

After signing in, you are taken to the Home page. It lists the templates you can start from and the systems on this device.

![IRIV EdgeAI Studio Home Page](/img/software/iriv-edgeai-studio/manual/home.webp)

*Figure 1: IRIV EdgeAI Studio Home Page*

The Home page consists of several sections that you should be familiar with.

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Home logo** | Click it from any page to return to the Home page. |
| 2 | **Capacity monitor** | Systems Created, AI Running, Cameras Running and Storage Left. |
| 3 | **Date and time** | The clock of the device. |
| 4 | **Notifications** | Opens the notification panel. |
| 5 | **Full screen** | Shows the page in full screen. |
| 6 | **Light / dark theme** | Switches the theme. |
| 7 | **Account menu** | Settings, About, Sign out, Reboot and Shut down. |
| 8 | **List Templates** | The built-in templates. Hover a template and click **Explore this** to see what it gives you. |
| 9 | **Search templates / My templates** | Find a template by name, or open the templates you saved or imported. |
| 10 | **Your systems** | The systems on this device. An empty slot shows **Click Here - To create system**. |
| 11 | **Search systems** | Find a system by name. |
| 12 | **Import system** | Add a system that was exported to a file. |
| 13 | **Get Started** | Opens the Create an AI-vision system window. Click **×** to hide this bar. |

### 1. Capacity Monitor

The capacity monitor is shown at the top of every page.

| Counter | Meaning |
|---|---|
| **Systems Created** | The number of systems on this device, out of 4. |
| **AI Running** | The number of AI processes running, out of 4. |
| **Cameras Running** | The number of cameras running, out of 4. |
| **Storage Left** | The free space on the eMMC and NVMe storage, in GB. |

:::info Important

IRIV EdgeAI Studio supports up to four systems, four running AI processes and four running cameras at the same time when using IP cameras, subject to the available resources of the device. USB and GigE cameras place more load on the CPU, which can limit the number of cameras or systems that can run together.

:::

### 2. Notification Panel

Click the bell icon to open the notification panel. The panel has two tabs.

![Notification Panel](/img/software/iriv-edgeai-studio/manual/notif.webp)

*Figure 2: Notification Panel*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Bell icon** | Opens and closes the panel. |
| 2 | **Inbox** | Password-reset requests and notices about your account. |
| 3 | **System** | Problems with this device, such as data that is not stored on the NVMe drive. |
| 4 | **Message area** | Shows **No messages** or **Nothing needs attention** when there is nothing to read. |

### 3. Account Menu

Click the account icon at the top right to open the account menu.

![Account Menu](/img/software/iriv-edgeai-studio/manual/account-menu.webp)

*Figure 3: Account Menu*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Account** | The signed-in account name and its type, for example MASTER. |
| 2 | **Settings** | Opens the device settings (see the Settings pages, starting with [Accounts, Roles and Sessions](./settings/accounts.md)). |
| 3 | **About** | Device information, health and software update (see [Main Screen and Updates](./main-screen-and-updates.md#update-the-software) and [Device Health and Hardware](./device-health-and-hardware.md)). |
| 4 | **Sign out** | Signs out and returns to the sign-in page. |
| 5 | **Reboot** | Restarts the IRIV device. |
| 6 | **Shut down** | Powers off the IRIV device. |
| 7 | **Version** | The software version running on the device. |

### 4. My Templates

Click **My templates** at the top right of the template list. The number beside it shows how many templates you have.

![My Templates: Your Templates](/img/software/iriv-edgeai-studio/manual/x-mytemplates.webp)

*Figure 4: My Templates: Your Templates*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Your templates** | Templates saved from your own systems. Open one to set its thumbnail, preview and description. |
| 2 | **Downloaded templates** | Templates imported from another board. Use them as they are. |
| 3 | **Template list** | Shows the templates. If there are none yet, use **Save as template** on a system card. |
| 4 | **Close** | Closes the window. |

![My Templates: Downloaded Templates](/img/software/iriv-edgeai-studio/manual/x-mytemplates-dl.webp)

*Figure 5: My Templates: Downloaded Templates*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Downloaded templates** | Select this tab. |
| 2 | **Import template** | Adds a template that was exported from another board. A template export is always a .zip file. |
| 3 | **Template list** | The imported templates. |

| When exporting a template | Result |
|---|---|
| **Without the AI model** | Small file. The other board uses its own copy of the model. A built-in model is never needed in the file, because every IRIV board already has it. |
| **With the AI model** | Larger file. The custom model is installed on the board that imports it. |

:::note

A template picture can be up to 10 MB and a preview video up to 100 MB. Changing a template does not change the systems already created from it.

:::

### 5. Import a System

Click **Import system** to add a system that was exported from this or another board.

![Import a System](/img/software/iriv-edgeai-studio/manual/x-import-system.webp)

*Figure 6: Import a System*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Drop area** | Drag the system’s .zip file here, or click to browse for it. |
| 2 | **Cancel / Import** | **Import** adds the system to this device. |

## Check the Software Version and Update {#update-the-software}

Open the account menu and click **About**. The top of the About page shows the software version and the device details, and the **Software update** card updates the device.

![About Page](/img/software/iriv-edgeai-studio/manual/about-1.webp)

*Figure 7: About Page*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Version** | The IRIV EdgeAI Studio version running on the device. |
| 2 | **Device details** | The device name (This box), its address, the AI accelerator and the Cytron website. |
| 3 | **This board** | CPU, memory, CPU temperature and storage (see [Device Health and Hardware](./device-health-and-hardware.md)). |
| 4 | **AI accelerator** | The Hailo accelerator status (see [Device Health and Hardware](./device-health-and-hardware.md)). |
| 5 | **Loaded networks** | The model of every running system (see [Device Health and Hardware](./device-health-and-hardware.md)). |
| 6 | **Software update** | Updates the device from a release file. |

The update uses a release file from your computer. Nothing is downloaded from the internet by the device.

1. Get the release file for the new version from Cytron and save it on your computer.
2. On the **Software update** card, drag the release file onto **Drag & drop release file here**, or click **Choose update file** and select it.
3. Wait for the update to finish. The dashboard and every system on the device restart. Do not power off the device during the update.
4. Reload the page after about a minute, sign in again and check that **Running** shows the new version.

:::note

**Running** is the version in use and **Previous** is the version before the last update. If an update causes problems, click **Go back to \<previous version>** to restart the dashboard and every system on the previous version.

:::

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
