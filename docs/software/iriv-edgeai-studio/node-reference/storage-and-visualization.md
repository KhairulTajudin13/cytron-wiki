---
title: "IRIV EdgeAI Studio Storage and Visualization Nodes"
sidebar_label: "Storage and Visualization"
sidebar_position: 6
description: "The Storage and Visualization nodes of the IRIV EdgeAI Studio Workflow: Data Table, Query, CSV File, Card Widget and Chart Widget."
---

# Storage and Visualization Nodes

## Storage: Database

### Data Table

Saves a row of information into a database table each time something fires, so you can chart or export it later.

**Example:** Each violation adds a row with the object number and how long it stayed.

| Connection | Description |
|---|---|
| **Goes in** | The moment something fires, and the values for the columns. |
| **Comes out** | A saved row in the database. |
| **Once wired** | Data Table saves a row. |

![Data Table Properties](/img/software/iriv-edgeai-studio/manual/node-output-dataset.webp)

*Figure 1: Data Table Properties*

| Setting | What it does |
|---|---|
| **Table** | Which table to fill in. Tables are designed on the Database page, and this node cannot create one.<br />• **- choose a table -** - No table picked yet. Pick one of the tables below; tables are created on the Database page.<br />• **\*** - Rows are written into this table (or read from it with Select). Switching to another table clears the column settings, because its columns differ. |
| **Operation** | Insert records rows. Select writes nothing and only reads columns back out into cards.<br />• **Insert - record rows** - This node writes new rows into the table. Use it to keep a record of what happened.<br />• **Select - read only** - This node writes nothing. Use it to read columns back out of the table and show them on cards. |
| **Write a row** | When a row is written: when something alerts or turns on (0/1), each time something crosses a line, every few seconds, when a value changes, or each time a value is pushed (same value too).<br />• **when something alerts or turns on (0/1)** - A row is written each time a rule wired into this node alerts, or each time a 0/1 wired into its trigger port turns from 0 to 1 (a Classification's found, an If / Else if port, a Variable). Several can feed one table, each writing its own row.<br />• **each time a value is pushed (same value too)** - A row each time anything wired into a column pushes a value, even the same value again. A Variable pushes each time its wire turns on (1); any other value pushes when it changes.<br />• **each time something crosses a line** - One row the moment an object crosses the line of the Line Counter wired in, either way. The number of rows equals the number of crossings.<br />• **every few seconds** - A row is written on a timer, every so many seconds (5 at the least). Good for logging a level, such as a count through the day.<br />• **when a value changes** - A row is written the moment a wired value changes. You can set a minimum gap so a jittery value does not flood the table. |
| **Every** | Only shown for every few seconds. Seconds between rows. 5 is the lowest. The default is 60. |
| **No faster than** | Only shown for when a value changes. The shortest gap between rows about the same object, to calm a jittery value. 0 writes every change. |
| **When the same object is seen again** | Add a new row keeps every sighting. Update the existing row keeps one row per object. It needs a column that records the object.<br />• **Add a new row** - Every sighting gets its own row, so you keep the full history of the object.<br />• **Update the existing row** - Keeps one row per object and refreshes it with the latest values and the time it was last seen. Needs a column that records the object. |
| **Object IDs in a row** | Only shown when a column records the object. One row per object, or one row for the whole group with the IDs listed together.<br />• **One row per object** - Each object gets its own row.<br />• **One row for the whole group (IDs listed together)** - One row lists every object present, IDs together such as "4, 5". A new row is saved only when that group changes. |
| **Columns** | • **not recorded** - This node leaves the column empty. Choose it for columns you do not need here.<br />• **pick a value** - Fills the column with a value from the workflow, such as a counter's number. Pick which one in the list that appears.<br />• **from the event** - Fills the column with a detail of the moment that wrote the row, such as when it happened or which camera. Pick the detail in the next list.<br />• **fixed value** - Fills the column with the same text every time, such as "night shift". Type it in the box that appears.<br />• **when it happened** - Records the date and time of the event that wrote the row.<br />• **which camera** - Records which camera the event came from.<br />• **which zone** - Records which zone the event happened in.<br />• **which way it crossed (in / out / cross)** - Records the direction of a line crossing: in, out, or cross for a line with no in or out side.<br />• **the tracked object's id** - Records the object's ID, so the table knows which object the row is about. Needed for one row per object.<br />• **what was detected (person, car…)** - Records the class of the object that was detected, such as person or car.<br />• **the alert text** - Records the alert's message text.<br />• **the value that triggered it** - Records the number that set off the event.<br />• **how long the stay lasted, seconds (Time in Zone + OID)** - Records how many seconds the object stayed. Needs a Time in Zone node with object IDs turned on.<br />• **when the object entered (Time in Zone + OID)** - Records the time the object came in. Needs a Time in Zone node with object IDs turned on.<br />• **when the object left (Time in Zone + OID)** - Records the time the object left. Needs a Time in Zone node with object IDs turned on.<br />• **how far past the limit the stay went, seconds (Trigger set to wait for the timer)** - Records how many seconds the stay went over its limit. Needs a Trigger set to wait for the timer to end.<br />• **event type** - Records what kind of event wrote the row.<br />• **severity** - Records how serious the event was, such as alert or violation.<br />• **which AI model** - Records which AI model made the detection.<br />• **how far from the camera, mm (depth camera)** - Records the object's distance from the camera in millimetres. Needs a depth camera.<br />• **measured length, mm (depth camera)** - Records the object's measured length in millimetres. Needs a depth camera and a measurement set up for that class.<br />• **measured width, mm (depth camera)** - Records the object's measured width in millimetres. Needs a depth camera and a measurement set up for that class.<br />• **measured height, mm (depth camera)** - Records the object's measured height in millimetres. Needs a depth camera and a measurement set up for that class.<br />• **distance to the object's top, mm (depth camera)** - Records the distance to the top of the object in millimetres. Needs a depth camera.<br />• **measured diameter, mm (depth camera)** - Records the object's measured diameter in millimetres. Needs a depth camera and a measurement set up for that class. |

### Query

Asks your database a question (using SQL, the database language) and gives the answer, to show on a card or send in a report.

**Example:** How many violations happened yesterday?

| Connection | Description |
|---|---|
| **Goes in** | Your database tables. |
| **Comes out** | The answer, as a table. |
| **Once wired** | Query uses the tables to work out the answer. |

![Query Properties](/img/software/iriv-edgeai-studio/manual/node-storage-query.webp)

*Figure 2: Query Properties*

| Setting | What it does |
|---|---|
| **Query Name** | A required name, so the Dashboard and Analytics editors can list what this query publishes. |
| **Statement** | The question you ask the tables, written as a SELECT. Read the tables you wired in by the names the Database page shows. |
| **Period** | Which rows the statement sees: all time, or follow the Analytics range, today, this week or this month. The statement must use the period placeholders for it to take effect.<br />• **all time** - The statement sees every row ever recorded.<br />• **follow the Analytics range** - The rows follow the date picker on the Analytics page, so the card changes when you pick other dates. With no picker, it uses today.<br />• **today** - The statement sees only rows recorded since midnight today.<br />• **this week** - The statement sees rows from the last 7 days, counting today.<br />• **this month** - The statement sees rows from the last 30 days, counting today. |

### CSV File

Turns a query's rows into a spreadsheet file (CSV) you can attach to an email or a Telegram message.

**Example:** Attach yesterday's violations to the daily report email.

| Connection | Description |
|---|---|
| **Goes in** | The result of a Query. |
| **Comes out** | A CSV file. |
| **Once wired** | CSV File turns the rows into a file. |

![CSV File Properties](/img/software/iriv-edgeai-studio/manual/node-storage-csv.webp)

*Figure 3: CSV File Properties*

| Setting | What it does |
|---|---|
| **File name** | What the attachment is called. Blank borrows the name of the Query wired in. |
| **Rows to include** | All rows from the Query, or only the first few, to keep a message small.<br />• **all rows from the link** - The file holds every row the wired Query returns.<br />• **most rows (a limit)** - The file keeps only the first rows, up to a number you set, to keep a message small. The rest are cut from the end. |
| **Most rows to include** | Only shown when limiting rows. The most rows the file holds, counted from the top. |

## Visualization: Dashboard & Analytics

### Card Widget

Shows one value as a card on your dashboard: a big number, a gauge, or a GOOD or NG verdict.

**Example:** A big number showing how many people were counted today.

| Connection | Description |
|---|---|
| **Goes in** | A value. |
| **Comes out** | Nothing, it appears on a dashboard page. |
| **Once wired** | Card Widget shows it on a card. |

![Card Widget Properties](/img/software/iriv-edgeai-studio/manual/node-dashboard-card.webp)

*Figure 4: Card Widget Properties*

| Setting | What it does |
|---|---|
| **Card Widget Name** | The name shown on the card. Also lists the card in the dashboard editors so it can be placed on another page. |
| **Caption** | Only shown for a single-number tile. The small line under the value. Blank shows nothing. |
| **Show as** | The shape of the card: a tile, a gauge, a status or a table. Only the shapes that suit what feeds the card are offered.<br />• **stat tile - one value (number or text)** - Shows one big value, such as a count or a word. The simplest card and the default.<br />• **gauge - a dial** - Shows the value as a dial between a low and a high end. Good for levels such as how full an area is.<br />• **status - a state** - Shows a big word with a colour, such as COMPLIANT in green. Each number the value can take gets its own label and colour.<br />• **table - the latest rows** - Shown when the Source is recorded events or a data table. Lists the newest recorded rows instead of one value.<br />• **status pill (old)** - Only shown on cards saved with the old OK / ALERT pill. It keeps working, but it is no longer offered for new cards. |
| **Source** | Only shown when nothing wired in decides it. Take the value the rule publishes, the events it raised, or a data table.<br />• **what is wired in - a rule, a column or a Query** - Shows whatever is wired into this widget: a rule's value, a Data Table column or a Query. Nothing wired means nothing to show yet.<br />• **the value it publishes** - Shown when a rule is wired in. The widget shows that rule's live value.<br />• **recorded events** - Counts the events that were saved, so it can answer how many so far. Needs no wire: unwired, every matching event counts.<br />• **the events it raised** - Shown when a rule is wired in. The widget counts the events that rule raised and saved, instead of its live value.<br />• **a data table** - Reads a data table that you name below, instead of a wire. Only offered when the workflow has a Data Table node. |
| **Metric** | Only shown when the wired node publishes several values. Which of them the card shows.<br />• **active** - Offered for a status card. It is 1 while the wired rule's alert condition holds, which is the usual thing a status card shows.<br />• **\*** - Picks which of the wired node's numbers this card shows, when that node gives out more than one. |
| **Date range** | Which period the card covers: the live number, or the recorded period of your choice. Following the Analytics date picker lets that page decide.<br />• **Live value** - For a card fed by a live rule. Shows the number as it is right now. This is the default.<br />• **Date Selection** - For a card fed by a live rule. The date picker on the Analytics page decides which period is shown.<br />• **Today** - Covers today only, from midnight to now.<br />• **Weekly** - For a card fed by a live rule. Shows the rule's count for this week.<br />• **Monthly** - For a card fed by a live rule. Shows the rule's count for this month.<br />• **All time** - For a card reading recorded rows. Uses every row ever recorded.<br />• **Follow the Analytics date picker** - For a card reading recorded rows. The date picker on the Analytics page decides which rows are used.<br />• **This week** - For a card reading recorded rows. Uses the rows from this week.<br />• **This month** - For a card reading recorded rows. Uses the rows from this month.<br />• **Last 3 hours** - Uses the rows from the last 3 hours.<br />• **Last 6 hours** - Uses the rows from the last 6 hours.<br />• **Last 12 hours** - Uses the rows from the last 12 hours.<br />• **Last 24 hours** - Uses the rows from the last 24 hours.<br />• **Past week** - Uses the rows from the last 7 days.<br />• **Past month** - Uses the rows from the last 30 days.<br />• **Past 3 months** - Uses the rows from the last 90 days.<br />• **Past 6 months** - Uses the rows from the last 180 days.<br />• **Past year** - Uses the rows from the last 365 days.<br />• **Pick dates...** - Opens a start and an end date so the card covers an exact stretch of time. |
| **Show the value as** | Only for a tile showing a wired value. Turn a 0 or 1 into words such as YES / NO, or show the number or the text as it is.<br />• **the number itself** - Shows the value as a number. Right for counts and totals.<br />• **the text itself** - Shows the value as written. Use it when the value is a word, such as a class name held in a variable.<br />• **YES / NO** - Shows YES when the value is above 0, and NO otherwise. Good for a found or not found answer.<br />• **ON / OFF** - Shows ON when the value is above 0, and OFF otherwise. Good for a machine or a light.<br />• **TRUE / FALSE** - Shows TRUE when the value is above 0, and FALSE otherwise. |
| **Unit label** | A short unit printed beside the value, such as kg or people. Only shown for shapes that print one. |
| **Which table** | • **- choose a table -** - Pick the data table this widget reads. Tables are the ones recorded by Data Table nodes in this workflow.<br />• **\*** - Reads the rows that this Data Table node records, so you can count or total anything you chose to log. |
| **Work out** | • **total rows** - Counts how many rows were recorded. Works on any column, and is the usual choice for counting events.<br />• **total value** - Adds up the numbers in the chosen column, for example the total parts made. Needs a number column.<br />• **average value** - The average of the numbers in the chosen column, such as the average wait time. Needs a number column.<br />• **smallest value** - The lowest number recorded in the chosen column. Needs a number column.<br />• **largest value** - The highest number recorded in the chosen column, such as the busiest moment. Needs a number column.<br />• **the latest value** - Shows the newest value recorded in the chosen column, like a live reading taken from the table.<br />• **total different values** - Counts how many different values appear, for example how many different cameras or zones raised an event.<br />• **value changes** - Counts how many times the chosen column changed to a new value, for example how often a machine switched state. |
| **Of which column** | • **- choose a column -** - Pick the column to work the answer out of. Until you pick one, there is nothing to total or average.<br />• **\*** - Picks that column of the table. The card or chart then works its answer out of the values recorded in it. |
| **One point per** | • **nothing - one total, or by time** - No column grouping. The card gives one total, or groups by time if a time grouping is set below.<br />• **nothing - group by time** - No column grouping. The points are grouped by time instead.<br />• **\*** - Gives one point or bar for each value of that column, for example one per zone. A time grouping then steps aside. |
| **Group by time** | • **Automatic** - Lets the system pick a sensible gap between points, such as an hour, or a day for longer periods.<br />• **None - one total** - No grouping by time. Everything in the period is added into one total.<br />• **Every minute** - One point for each minute. Good for short, busy periods.<br />• **Every 5 minutes** - One point for each 5 minutes.<br />• **Every 30 minutes** - One point for each half hour.<br />• **Every hour** - One point for each hour. A common choice for a day's view.<br />• **Every 6 hours** - One point for each 6 hours.<br />• **Every 12 hours** - One point for each 12 hours.<br />• **Every day** - One point for each day. A common choice for a week or a month.<br />• **Every week** - One point for each week. Good for a view of several months.<br />• **Every month** - One point for each calendar month. Good for a view of a year.<br />• **Custom...** - Type your own gap: a number plus minutes, hours or days. It must be at least 1 minute and at most 90 days.<br />• **minutes** - Shown for Custom. The number you typed counts in minutes.<br />• **hours** - Shown for Custom. The number you typed counts in hours.<br />• **days** - Shown for Custom. The number you typed counts in days. |
| **Only events of type** | • **any** - Counts every kind of recorded event.<br />• **violation** - Counts only events recorded as violations.<br />• **alert** - Counts only events recorded as alerts.<br />• **info** - Counts only events recorded as information. |
| **And where…** | • **- field -** - Pick a recorded detail to filter on, such as the camera or the zone. All conditions must match for an event to count.<br />• **- value -** - Pick the value that detail must have. The list shows values that were actually recorded.<br />• **\*** - Picking a detail or value limits the count to events where that detail has that value, for example only events from one camera. |
| **Alert when** | • **>** - Holds when the value is greater than the number. Then the pill shows its alert word.<br />• **>=** - Holds when the value is greater than or equal to the number. Then the pill shows its alert word.<br />• **\<** - Holds when the value is less than the number. Then the pill shows its alert word.<br />• **\<=** - Holds when the value is less than or equal to the number. Then the pill shows its alert word.<br />• **==** - Holds when the value is exactly equal to the number. Then the pill shows its alert word.<br />• **!=** - Holds when the value is anything other than the number. Then the pill shows its alert word. |
| **States** | • **green** - Shows this state in green. Use it for the normal, all good state.<br />• **amber** - Shows this state in amber. Use it for a warning.<br />• **red** - Shows this state in red. Use it for a problem or a violation.<br />• **grey** - Shows this state in grey. Use it for idle or no data.<br />• **custom colour…** - Lets you choose an exact colour for this state with the colour box beside it. |
| **What each line does** | • **Publish a value I can wire (no alert)** - Each threshold line becomes a 1 or 0 value that other nodes can use. No event is raised. This is the default.<br />• **...and raise an alert when it is crossed** - Also raises an alert in the events log when the value crosses a line. Then you can set the severity and a quiet period.<br />• **Nothing - the lines only colour the card** - The lines only change the colours. They make no value and no alert. |
| **Severity** | • **Info** - The alert is recorded as information only. Use it for things worth noting but not urgent.<br />• **Warning** - The alert is recorded as a warning. This is the default.<br />• **Critical** - The alert is recorded as critical. Use it for problems that need action right away. |

### Chart Widget

Shows a value as a chart, over time or by group.

**Example:** A line chart of violations by day.

| Connection | Description |
|---|---|
| **Goes in** | A value. |
| **Comes out** | Nothing, it appears on a dashboard page. |
| **Once wired** | Chart Widget draws it on a chart. |

![Chart Widget Properties](/img/software/iriv-edgeai-studio/manual/node-dashboard-graph.webp)

*Figure 5: Chart Widget Properties*

| Setting | What it does |
|---|---|
| **Chart Widget Name** | The name shown on the chart. Also lists the chart in the dashboard editors. |
| **Show as** | Another chart of the same family, such as an area or a line. Every setting carries over. Use Change chart type for a different family.<br />• **Line chart** - Draws the values as a line over time. Good for seeing trends. Every setting carries over when you switch.<br />• **Area chart** - Like a line chart, with the area under the line filled in, to show the amount over time.<br />• **Bar chart (Time based)** - Draws one bar for each time step, such as each hour or day, to compare periods side by side.<br />• **Bar chart (Category)** - Draws one bar for each camera, input or column value, to compare them.<br />• **Radar chart** - Only shown for a chart already saved as a radar. New radar charts cannot be chosen yet.<br />• **Pie chart** - Shows how a total is split into parts, one slice per category.<br />• **Donut chart** - Like a pie chart with an empty centre, to show how a total is split. |
| **Source** | Only shown when nothing wired in decides it. Draw the live value, the events a rule raised, or a data table.<br />• **what is wired in - a rule, a column or a Query** - Shows whatever is wired into this widget: a rule's value, a Data Table column or a Query. Nothing wired means nothing to show yet.<br />• **the value it publishes** - Shown when a rule is wired in. The widget shows that rule's live value.<br />• **recorded events** - Counts the events that were saved, so it can answer how many so far. Needs no wire: unwired, every matching event counts.<br />• **the events it raised** - Shown when a rule is wired in. The widget counts the events that rule raised and saved, instead of its live value.<br />• **a data table** - Reads a data table that you name below, instead of a wire. Only offered when the workflow has a Data Table node. |
| **Metric** | Only shown when the wired node publishes several values. Which of them the chart draws.<br />• **\*** - Picks which of the wired node's numbers this chart draws, when that node gives out more than one. |
| **Which table** | • **- choose a table -** - Pick the data table this widget reads. Tables are the ones recorded by Data Table nodes in this workflow.<br />• **\*** - Reads the rows that this Data Table node records, so you can count or total anything you chose to log. |
| **Only events of type** | • **any** - Counts every kind of recorded event.<br />• **violation** - Counts only events recorded as violations.<br />• **alert** - Counts only events recorded as alerts.<br />• **info** - Counts only events recorded as information. |
| **And where…** | • **- field -** - Pick a recorded detail to filter on, such as the camera or the zone. All conditions must match for an event to count.<br />• **- value -** - Pick the value that detail must have. The list shows values that were actually recorded.<br />• **\*** - Picking a detail or value limits the count to events where that detail has that value, for example only events from one camera. |
| **X axis** | • **Time** - Time runs along the bottom, so you see how the value changes. Then you choose the interval and the date range.<br />• **Database column** - Gives one point for each value of a table column instead of time. Then you pick the column.<br />• **Category** - For a bar chart. Gives one bar per camera, input or column value instead of time. This makes it a category bar chart. |
| **X column** | • **- choose a column -** - Pick the column whose values run along the bottom.<br />• **\*** - Gives one point for each value of that column. |
| **Category field** | • **Camera / Input** - One bar or slice for each wired input, such as each camera.<br />• **\*** - Gives one bar or slice for each value of that column, for example one per zone. |
| **Category / metric** | • **Camera / Input** - One spoke for each wired input, such as each camera.<br />• **\*** - Gives one spoke for each value of that column. |
| **Interval** | • **Hour** - The last 24 hours, one point per hour.<br />• **Day** - The last 7 days, one point per day.<br />• **Week** - Each day of the last week, or each week over a longer range. Choose which under Show.<br />• **Month** - Each day of the last 30 days, or each calendar month. Choose which under Show.<br />• **Custom** - Set your own date range and your own gap between points. |
| **Show** | • **Each day (last 7 days)** - For the Week interval. One point for each of the last 7 days.<br />• **Each week (last 3 months)** - For the Week interval. One point for each week over the last 3 months.<br />• **Each day (last 30 days)** - For the Month interval. One point for each of the last 30 days.<br />• **Each calendar month (last year)** - For the Month interval. One point for each calendar month over the last year. |
| **Group by** | • **Automatic** - Lets the system pick a sensible gap between points, such as an hour, or a day for longer periods.<br />• **Every minute** - One point for each minute. Good for short, busy periods.<br />• **Every 5 minutes** - One point for each 5 minutes.<br />• **Every 30 minutes** - One point for each half hour.<br />• **Every hour** - One point for each hour. A common choice for a day's view.<br />• **Every 6 hours** - One point for each 6 hours.<br />• **Every 12 hours** - One point for each 12 hours.<br />• **Every day** - One point for each day. A common choice for a week or a month.<br />• **Every week** - One point for each week. Good for a view of several months.<br />• **Every month** - One point for each calendar month. Good for a view of a year.<br />• **Custom...** - Type your own gap: a number plus minutes, hours or days. It must be at least 1 minute and at most 90 days.<br />• **minutes** - Shown for Custom. The number you typed counts in minutes.<br />• **hours** - Shown for Custom. The number you typed counts in hours.<br />• **days** - Shown for Custom. The number you typed counts in days. |
| **Date range** | • **All time** - Shown when the X axis is a column. Uses every recorded row, with no date limit.<br />• **Last 3 hours** - Shows the last 3 hours up to now.<br />• **Last 6 hours** - Shows the last 6 hours up to now.<br />• **Last 12 hours** - Shows the last 12 hours up to now.<br />• **Last 24 hours** - Shows the last 24 hours up to now. The default for a time chart.<br />• **Today** - Shows today, from 12 am to now.<br />• **Past week** - Shows the last 7 days up to now.<br />• **Past month** - Shows the last 30 days up to now.<br />• **Past 3 months** - Shows the last 90 days up to now.<br />• **Past 6 months** - Shows the last 180 days up to now.<br />• **Past year** - Shows the last 365 days up to now.<br />• **Follow the Analytics date picker** - The date picker on the Analytics page decides, so one pick there changes every chart that follows it.<br />• **Pick dates...** - Opens a start and an end date so you can chart an exact stretch of time. |
| **Y axis** | • **Automatic - by column type** - Lets the system decide: number columns are averaged and other columns are counted.<br />• **Count records** - Counts how many rows or readings land on each point.<br />• **Count non-null values** - Counts the rows where the chosen column actually has a value, skipping empty ones.<br />• **Count Difference Value** - Counts how many different values the chosen column holds on each point.<br />• **Count Value Changes** - Counts how many times the chosen column changed to a new value on each point.<br />• **Sum** - Adds up the numbers of the chosen column on each point. Needs a number column.<br />• **Average** - The average of the chosen column on each point. Needs a number column.<br />• **Minimum** - The lowest value of the chosen column on each point. Needs a number column.<br />• **Maximum** - The highest value of the chosen column on each point. Needs a number column. |
| **Value** | • **Automatic - by column type** - Lets the system decide: number columns are averaged and other columns are counted.<br />• **Count records** - Counts how many rows or readings land on each point.<br />• **Count non-null values** - Counts the rows where the chosen column actually has a value, skipping empty ones.<br />• **Count Difference Value** - Counts how many different values the chosen column holds on each point.<br />• **Count Value Changes** - Counts how many times the chosen column changed to a new value on each point.<br />• **Sum** - Adds up the numbers of the chosen column on each point. Needs a number column.<br />• **Average** - The average of the chosen column on each point. Needs a number column.<br />• **Minimum** - The lowest value of the chosen column on each point. Needs a number column.<br />• **Maximum** - The highest value of the chosen column on each point. Needs a number column. |
| **Of column** | • **- choose a column -** - Pick the column to work the value out of. Until you pick one, nothing is drawn.<br />• **Use the chart's** - In an input's override. This input uses the same column as the rest of the chart.<br />• **\*** - Picks that column of the table. The card or chart then works its answer out of the values recorded in it. |
| **Calculation** | • **Use the chart's** - This input uses the chart's own calculation. Pick another one only when this input needs a different answer.<br />• **Count records** - Counts how many rows or readings land on each point.<br />• **Count non-null values** - Counts the rows where the chosen column actually has a value, skipping empty ones.<br />• **Count Difference Value** - Counts how many different values the chosen column holds on each point.<br />• **Count Value Changes** - Counts how many times the chosen column changed to a new value on each point.<br />• **Sum** - Adds up the numbers of the chosen column on each point. Needs a number column.<br />• **Average** - The average of the chosen column on each point. Needs a number column.<br />• **Minimum** - The lowest value of the chosen column on each point. Needs a number column.<br />• **Maximum** - The highest value of the chosen column on each point. Needs a number column. |
| **Date column** | • **Automatic (table date, else when saved)** - Uses the table's own date column if it has one, otherwise the moment each row was saved.<br />• **when the row was saved** - Places each row at the moment it was saved.<br />• **\*** - Places each row in time using that date column of the table. |
| **Thresholds for this input** | • **Use the shared thresholds** - This input uses the same threshold lines as the rest of the chart.<br />• **Set thresholds for this input** - Gives this input, for example one camera, its own threshold lines. |
| **What each line does** | • **Publish a value I can wire (no alert)** - Each threshold line becomes a 1 or 0 value that other nodes can use. No event is raised. This is the default.<br />• **...and raise an alert when it is crossed** - Also raises an alert in the events log when the value crosses a line. Then you can set the severity and a quiet period.<br />• **Nothing - the lines only colour the card** - The lines only change the colours. They make no value and no alert. |
| **Severity** | • **Info** - The alert is recorded as information only. Use it for things worth noting but not urgent.<br />• **Warning** - The alert is recorded as a warning. This is the default.<br />• **Critical** - The alert is recorded as critical. Use it for problems that need action right away. |

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
