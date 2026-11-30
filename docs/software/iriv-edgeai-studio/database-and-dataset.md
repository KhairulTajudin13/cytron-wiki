---
title: "IRIV EdgeAI Studio Database and Dataset"
sidebar_label: "Database and Dataset"
sidebar_position: 9
description: "Browse and export the data your IRIV EdgeAI Studio workflow saves, run read-only SQL queries, and capture photos and clips to train your own model."
---

# Database and Dataset

## Database

Go to Data > Database. Each system has its own database. A table keeps your numbers, so a chart can draw them over time.

![Database Page](/img/software/iriv-edgeai-studio/manual/db-page.webp)

*Figure 1: Database Page*

The Database page consists of several sections that you should be familiar with.

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Database** | The database name and size. Click the pencil to rename it. |
| 2 | **New Table / Import .db** | Create a table, or import a database file. |
| 3 | **Tables** | The tables with their rows and size; click a table to open it. The ⋮ button opens more options. |
| 4 | **Saved Queries** | Queries you save in the SQL Playground appear here. |
| 5 | **Open SQL Playground** | Opens the SQL Playground. |
| 6 | **Tabs** | Switch between the open table and the SQL Playground. |
| 7 | **Search rows, Add Row, Refresh** | Find values, add a row by hand, or reload the latest rows. |
| 8 | **Edit table, Delete table, Export** | Change or remove the open table, or export it. |
| 9 | **Summary** | Total Rows, Columns, Table Size and Last updated. |
| 10 | **Rows** | The columns come from what the workflow writes, plus a Datetime column. Click a column name to sort. |
| 11 | **Pages** | Choose rows per page (25 to 1000) and move between pages. |

![Export Menu](/img/software/iriv-edgeai-studio/manual/db-export.webp)

*Figure 2: Export Menu*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Export** | Opens the menu. |
| 2 | **Export CSV / Export database** | **Export CSV** downloads the rows of this table, by date range and columns. **Export database** downloads every table of this system as one SQLite file. |

### Creating a table

Click **New Table**.

![New Table Window](/img/software/iriv-edgeai-studio/manual/db-newtable.webp)

*Figure 3: New Table Window*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Table name** | Type a name, for example Inspection result. |
| 2 | **Columns** | Type a column name and choose its type. Add one column for each value you want to keep. |
| 3 | **+ Add Column** | Adds another column. |
| 4 | **Create table** | Creates the table. It then appears in the node list on the Workflow page, under Storage > Database. |

### Working with rows

Rows are written by the workflow, but they can also be added, changed and deleted by hand.

![Selecting and Deleting Rows](/img/software/iriv-edgeai-studio/manual/x-db-rowselected.webp)

*Figure 4: Selecting and Deleting Rows*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Tick box** | Tick one or more rows to select them. The tick box in the header selects every row on the page. |
| 2 | **Delete N row** | Appears when rows are selected. Click it, then confirm. |
| 3 | **Row added by hand** | A dot after the time marks a row that was added with **Add Row**. |
| 4 | **+ Add Row** | Adds an empty row straight away. Double-click a cell to type its value. |

![Delete Rows Confirmation](/img/software/iriv-edgeai-studio/manual/x-db-deleterow.webp)

*Figure 5: Delete Rows Confirmation*

:::note

Deleted rows are marked as deleted and stop appearing everywhere: charts, exports and the workflow. Data retention clears them for good later.

:::

### Editing a table

Click **Edit table** to rename the table or change its columns.

![Edit Table Window](/img/software/iriv-edgeai-studio/manual/x-db-edittable.webp)

*Figure 6: Edit Table Window*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Table name** | The name of the table. |
| 2 | **Reorder** | Moves the column up or down. |
| 3 | **Column name** | The name of the column. |
| 4 | **Type** | Text, Number, Boolean, Date, Timestamp, JSON, Image or UUID. |
| 5 | **Remove (×)** | Removes the column. |
| 6 | **+ Add Column** | Adds another column. |
| 7 | **Delete table** | Deletes the definition of the table. Recorded rows stay until data retention clears them. |
| 8 | **Save** | Saves the changes. |

To see the columns of a table without opening it, click **⋮** beside the table name.

![Columns of a Table](/img/software/iriv-edgeai-studio/manual/x-db-columns.webp)

*Figure 7: Columns of a Table*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **⋮ (Show columns)** | Shows or hides the column list. |
| 2 | **Columns** | Each column with its type. |

| Other controls | What it does |
|---|---|
| **Database name** | Double-click it, or click the pencil, to rename the database. |
| **Import .db** | Loads a .db database file into this system. |
| **Refresh** | Reloads the list of tables or the rows. |
| **Column header** | Click to sort by that column. Drag its edge to change the width. |
| **Pager** | First page, Prev, Next and Last page. |

### SQL Playground

Open the **SQL Playground** tab, type a query and click **Run query**.

![SQL Playground](/img/software/iriv-edgeai-studio/manual/db-sql.webp)

*Figure 8: SQL Playground*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Editor / History / Saved** | Write a query, or reopen earlier and saved queries. |
| 2 | **Limits** | Queries are read-only, for this system only, and return up to 500 rows. |
| 3 | **Period** | Pick a period (today, this week, this month or your own dates), then click **Insert period filter** to add it to the query. It applies only to queries that filter by time. |
| 4 | **Tables** | The tables you can query, for example events, dataset_rows and people_counting. Click one to insert its name. |
| 5 | **Query editor** | Type your query here, for example SELECT \* FROM people_counting ORDER BY ts DESC. |
| 6 | **Format SQL / Save query / Run query** | Tidy the layout, keep the query under Saved Queries, or run it (Ctrl+Enter). |
| 7 | **Results / Messages** | The rows returned appear under Results; Messages shows any errors. |
| 8 | **Snippets** | Click a snippet to insert it at the cursor. The tabs are Basic, Numbers, Dates, Text and Advanced. |
| 9 | **\{ \} Snippets** | Shows or hides the Snippets panel. |

## Dataset (AI Preparation) {#dataset-ai-preparation}

Go to AI Preparation > Dataset to capture photos and short clips for training your own model later. They are taken from the raw stream, with no boxes or text drawn on them.

![Dataset Page](/img/software/iriv-edgeai-studio/manual/dataset-page.webp)

*Figure 9: Dataset Page*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **NVMe ready** | Shows that the NVMe drive is ready to store captures. |
| 2 | **Dataset Library** | Opens the Dataset Library page. |
| 3 | **Camera** | The live picture. |
| 4 | **Capture** | Type a **Name** (for example forklift_bay3), choose **Start / stop** or **Fixed length**, then click **Take photo** or **Start recording**. |
| 5 | **Where it goes** | Photos are saved to /mnt/nvme/dataset_image and clips to /mnt/nvme/dataset_rec. |
| 6 | **Latest photos / Latest clips** | What you have captured so far. |

Open **Dataset Library** to look through, download or delete what you captured. **Capture** returns to the Dataset page.

![Dataset Library](/img/software/iriv-edgeai-studio/manual/dataset-library.webp)

*Figure 10: Dataset Library*

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
