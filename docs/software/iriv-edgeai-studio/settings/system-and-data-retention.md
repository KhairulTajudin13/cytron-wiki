---
title: "IRIV EdgeAI Studio System and Data Retention"
sidebar_label: "System and Data Retention"
sidebar_position: 2
description: "IRIV EdgeAI Studio auto logout and email switches, data retention periods on the NVMe drive, deleting a system's data and the Trash."
---

# System and Data Retention

## System

Go to Settings > System. The switches apply to every account on the device.

![System Settings](/img/software/iriv-edgeai-studio/manual/set-system.webp)

*Figure 1: System Settings*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Automatic Sign-out** | Signs users out after a period of inactivity. When off, new sign-ins can stay active for up to 30 days. Existing sign-ins keep their current expiry. |
| 2 | **Email** | When on, accounts may have a recovery address, and a forgotten password can be reset by a link. Set up an email account (SMTP) in Settings > Email first, then switch this on. |
| 3 | **Monitor Account** | One sign-in that can see the systems you allow, without changing them. |

## Data Retention

Go to Settings > Data Retention to choose how long recorded data is kept before it is deleted automatically. One policy applies to every system on the device.

![Data Retention: Retention Periods](/img/software/iriv-edgeai-studio/manual/set-retention-1.webp)

*Figure 2: Data Retention: Retention Periods*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Storage Capacity** | Event archives, snapshots and video clips can be kept for up to 60 days on the built-in storage, or up to 12 months when the data is on an NVMe drive. Analytics history and the event database can be kept for up to 12 months. |
| 2 | **Policy Effective From** | Retention is counted from this date. Pick an earlier date to apply the policy to data you already have. |
| 3 | **Data Type** | **Event Archives** (recorded events and their metadata), **Snapshots** (evidence images), **Video Clips** (recorded MP4 files), **Analytics History** (the data behind the charts) and **Event Database** (searchable event records). |
| 4 | **Retention Period** | How long each data type is kept, in days or months. |
| 5 | **Next Scheduled Deletion** | When the next automatic deletion will happen. |
| 6 | **Automatic Data Deletion** | A cleanup runs about every 6 hours, and once more straight after you save the policy. The card shows the next cleanup, the last cleanup and how many files it deleted. |
| 7 | **Save Retention Policy** | Saves your periods. |

### Delete a system’s data and unused data

Scroll further down the Data Retention page.

![Data Retention: Delete System Data](/img/software/iriv-edgeai-studio/manual/set-retention-delete.webp)

*Figure 3: Data Retention: Delete System Data*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Data Not Affected by Retention** | User accounts, the Activity Log, system configuration, templates and workflows are never deleted by the policy. |
| 2 | **System** | Each system has its own row. |
| 3 | **Data Types** | Events, Footage, Database and Logs. |
| 4 | **Choose Data to Delete** | Choose which data types to clear, then delete only those. |
| 5 | **Delete All System Data** | Clears every data type of that system at once. The system itself is kept. |
| 6 | **Permanent deletion** | Every deletion asks you to press and hold for 3 seconds. Let go before the countdown finishes and nothing happens. |
| 7 | **Unused Data** | Files left behind by systems that no longer exist, such as layouts, workflows, event records and data folders. Removing them does not affect existing systems. The refresh button updates the list. |

:::warning

Deleted data cannot be recovered.

:::

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
