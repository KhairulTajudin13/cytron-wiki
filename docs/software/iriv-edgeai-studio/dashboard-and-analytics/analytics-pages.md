---
title: "IRIV EdgeAI Studio Analytics Pages"
sidebar_label: "Analytics Pages"
sidebar_position: 6
description: "Read the Analytics page in IRIV EdgeAI Studio, add a new Analytics page, rename or delete a page, and download a report."
---

# Analytics Pages

## The Analytics page

![Analytics Page (Overview)](/img/software/iriv-edgeai-studio/manual/d-analytics-page.webp)

*Figure 1: Analytics Page (Overview)*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Date picker** | The dates the page covers. Presets: Today, Yesterday, Last 7 days, Last 30 days, Month to date, Last month, Year to date and Last year, or pick any two dates. Click **Apply**. |
| 2 | **Download PDF** | Saves the page as a PDF report. |
| 3 | **Edit layout** | Opens the Analytics Builder for the page you are on. |
| 4 | **Footage** | Goes to the Footage page. |
| 5 | **Page tabs** | **Overview** and the pages you added, then **+ New Page**. |
| 6 | **Day strip** | Every day of the chosen dates. Click a day to see only that day. Click it again to see the whole range. |
| 7 | **Text card** | A heading written by the user. |
| 8 | **Stat tiles** | Here Total Enter and Total Out for the chosen day. |
| 9 | **Chart** | Here an area chart of people entering and leaving. |
| 10 | **Table card** | The latest rows of the People Counting table. |
| 11 | **CSV** | Downloads the rows of that table. Choose the date range and the columns in the window that opens. A range can be at most 366 days. |

:::note

Only cards and charts whose Date range is **Follow the Analytics date picker** (or **Date Selection**) change when you pick new dates. A card set to **Today** always shows today.

:::

## Add a new Analytics page

Add a page when one page is not enough, for example one page for each entrance, or one page for a weekly report. Figure 2 shows the steps.

![How to Add a New Analytics Page](/img/software/iriv-edgeai-studio/manual/d-info-newpage.webp)

*Figure 2: How to Add a New Analytics Page*

1. In the left menu, click **Analytics**.
2. Click **+ New Page** beside the page tabs (1 in Figure 3).

![The + New Page Button](/img/software/iriv-edgeai-studio/manual/d-newpage-1.webp)

*Figure 3: The + New Page Button*

3. In the window **New page**, type the **Page name** (1 in Figure 4), for example Entrance Report. A name can have up to 60 characters.
4. Click **Create page** (2).

![New Page Window](/img/software/iriv-edgeai-studio/manual/d-newpage-dialog.webp)

*Figure 4: New Page Window*

5. The Analytics Builder opens on the new page, as in Figure 5. The page is empty and says "Nothing here yet".

![Analytics Builder on a New, Empty Page](/img/software/iriv-edgeai-studio/manual/d-newpage-builder.webp)

*Figure 5: Analytics Builder on a New, Empty Page*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Page tabs** | Click a tab to edit that page. |
| 2 | **Page name** | Type here to rename the page. |
| 3 | **Delete page** | Deletes this page. |
| 4 | **Widgets** | Image card and Text card. |
| 5 | **Dashboard cards** | The named cards and charts from the Workflow. |
| 6 | **Canvas** | The page. |
| 7 | **Today / Week / Month** | Which dates the preview on the canvas uses. This is only for the preview. |
| 8 | **Save** | Saves the page. |
| 9 | **Properties** | The settings of the selected widget. |

6. Under **Dashboard cards**, click a card or chart **once** (1 in Figure 6). It is added to the canvas (2).
7. Drag the widget to move it, and drag its bottom-right corner to resize it.
8. Click the widget to change its settings under **Properties** (3). For an Analytics page, set **Date range** to **Follow the Analytics date picker**.
9. Repeat for every card and chart you want on the page. A page can hold up to 24 widgets.
10. Click **Save** (4). The message "Layout saved - it is live on Analytics now" appears.
11. Click **Back to Analytics**.

![Cards Added to the New Page](/img/software/iriv-edgeai-studio/manual/d-newpage-built.webp)

*Figure 6: Cards Added to the New Page*

12. The new page is now a tab beside **Overview** (1 in Figure 7). Click it to open the page (2).

![The New Page on Analytics](/img/software/iriv-edgeai-studio/manual/d-newpage-live.webp)

*Figure 7: The New Page on Analytics*

## Rename or delete a page

1. On the Analytics page, click the tab of the page.
2. Click **Edit layout**.
3. To rename: type the new name in the **Page name** box, then click **Save**.
4. To delete: click **Delete page**, then confirm. The widgets on the page go with it. The cards from your Workflow stay in the **Dashboard cards** list and can be placed on another page.

| Rule | Details |
|---|---|
| **Overview page** | It cannot be renamed or deleted. |
| **Number of pages** | Up to 20 in total, including Overview. |
| **Order of the tabs** | Pages are shown in the order they were created. The order cannot be changed in this version. |
| **Unsaved changes** | If you click another tab in the builder before saving, a window asks "Leave this page without saving?" |
| **An empty page** | On the Analytics page it says "This page is empty - press Edit layout and put widgets on it." |

## Download a report

1. Open the Analytics page and the tab you want.
2. Pick the dates with the date picker.
3. Click **Download PDF**. The button shows the progress, then the file is saved by your browser. The report is headed ANALYTICS REPORT with the system name and the time it was created.

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
