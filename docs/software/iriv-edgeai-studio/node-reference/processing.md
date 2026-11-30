---
title: "IRIV EdgeAI Studio Processing Nodes"
sidebar_label: "Processing"
sidebar_position: 4
description: "The Processing nodes of the IRIV EdgeAI Studio Workflow: Counter, Classification, Anomaly, Cycle Time, Travel Time and the Math nodes."
---

# Processing Nodes

## Processing: AI Input Processing

### Counter

Counts objects. With a zone it counts what is inside it, with a line it counts what crosses the line, and with neither it counts everything in view.

**Example:** Count how many people are in the waiting room right now.

| Connection | Description |
|---|---|
| **Goes in** | The objects the AI found, and optionally a zone or a line. |
| **Comes out** | A number: how many. |
| **Once wired** | Counter counts them. |

![Counter Properties](/img/software/iriv-edgeai-studio/manual/node-analytics-counter.webp)

*Figure 1: Counter Properties*

| Setting | What it does |
|---|---|
| **Counter Name** | The name shown wherever this counter's numbers appear: cards, pickers and tables. |
| **Count** | Either the number there right now, or a total where each object is counted once. The wording follows what you wired in (a zone, a line, or the whole view).<br />• **How many are in view now** - Shows how many objects are in view this moment. The number goes up and down as things come and go.<br />• **Total seen (each object once)** - A running total where each object is counted once by its object ID. Kept per day on the box, so it survives a restart.<br />• **How many are in the zone now** - Shows how many objects are inside the wired zone this moment. The number goes up and down as things come and go.<br />• **Total that entered (each object once)** - A running total of objects that entered the zone, each counted once by its object ID. Kept per day, so it survives a restart. |
| **OID** | A tick box at the top right of the panel. Ticked, the counter also gives out the ID of each object it counts. |
| **Counting** | Real-time counting counts what is there this moment. Minimum stay counts an object only once it has stayed a while. |
| **Counts as 1 once it has stayed for** | Shown for Minimum stay. Seconds an object must stay before it counts, so something passing through counts for nothing. |
| **Still counts for** | Shown for Minimum stay. Seconds an object keeps counting after it was last seen, so one missed picture does not make the number flicker. |

### Classification

Tells you whether an object of the chosen kind is there. It gives 1 while something is there and 0 when nothing is.

**Example:** Is there a person in the restricted area? 1 means yes.

| Connection | Description |
|---|---|
| **Goes in** | The objects the AI found, and optionally an area to watch. |
| **Comes out** | 1 when something is there, 0 when nothing is. |
| **Once wired** | Classification checks whether any of them are there. |

![Classification Properties](/img/software/iriv-edgeai-studio/manual/node-analytics-object.webp)

*Figure 2: Classification Properties*

| Setting | What it does |
|---|---|
| **Classification Name** | The name shown wherever this node's numbers appear: cards, pickers and tables. |
| **OID** | A tick box at the top right of the panel. Ticked, the node also gives out the ID of each object it finds, so a Data Table can record who each row was about. |
| **Violation timer** | Immediately counts an object the moment it is seen. After a time counts it only if it stays. Immediately is the default. |
| **Counts as found once it has stayed for** | Shown after choosing After a time. How many seconds an object must stay before it counts. Needs a Video stream, not a Snapshot one. |

### Anomaly

Judges each photo as GOOD or NG (not good). It says NG when the photo contains any object of the kind you chose, such as a defect.

**Example:** A product photo: if a scratch is found, the photo is NG.

| Connection | Description |
|---|---|
| **Goes in** | The objects found in photos taken by a Snapshot detection stream. |
| **Comes out** | GOOD or NG for the latest photo. |
| **Once wired** | Anomaly judges each photo as GOOD or NG. |

![Anomaly Properties](/img/software/iriv-edgeai-studio/manual/node-analytics-anomaly.webp)

*Figure 3: Anomaly Properties*

| Setting | What it does |
|---|---|
| **Anomaly Name** | The name shown wherever this node's results appear: cards, pickers and tables. |
| **Violation timer** | Immediately marks NG the moment something is found. After a time marks it only if it stays. Immediately is the default. |
| **Counts as NG once it has stayed for** | Shown after choosing After a time. How many seconds something must stay before it counts as NG. Needs a Video stream. |

### Cycle Time

Measures time. It can time how long each object stays in an area.

**Example:** Time how long a worker stays at a machine, and raise an alert after 20 seconds.

| Connection | Description |
|---|---|
| **Goes in** | The objects the AI found, and optionally a zone. |
| **Comes out** | Times in seconds, such as how long the longest-staying object has been there. |
| **Once wired** | Cycle Time starts timing them. |

![Cycle Time Properties](/img/software/iriv-edgeai-studio/manual/node-analytics-dwell.webp)

*Figure 4: Cycle Time Properties*

| Setting | What it does |
|---|---|
| **Cycle Time Name** | The name shown wherever this node's times appear: cards, pickers and tables. |
| **What to measure** | Time present measures how long objects stay. Countdown gives each arrival a time budget. Occupied clock runs while the place is in use at all.<br />• **Time present** - Measures how long each object stays, in the zone or in the whole view. Use it for waiting times or loitering.<br />• **Countdown** - Gives a time budget that each arrival uses up. Watch the time left and alert when it reaches 0.<br />• **Occupied clock** - One clock that runs while anything is in the zone and stops when it is empty. Needs a Zone wired in. |
| **OID** | A tick box at the top right of the panel, shown for Time present. Ticked, the node also records each stay with the object's ID. |
| **Time budget (s)** | Shown for Countdown. The seconds the countdown starts from. The default is 60. |
| **Each arrival uses (s)** | Shown for Countdown. How many seconds each new arrival takes off the budget. The default is 1. |
| **Start over** | Shown for Countdown. Every day refills the budget at midnight. Never keeps spending it until detection restarts.<br />• **every day** - The time budget fills up again at midnight each day.<br />• **never** - The budget keeps going down until detection restarts. |
| **Tolerance (seconds)** | Shown for Time present. Extra time past the limit that is still allowed before a test on this time raises a violation. 0 means none. |
| **Per-object time arrives** | Shown when OID is ticked. Live gives the running clock of the stay in progress. Once records each finished stay when the object leaves.<br />• **Live, continuously** - Gives the running time of each stay while the object is still there. Good for cards and limits.<br />• **Once, when they leave** - Records each finished stay once, with the object ID, how long it stayed and when it came and left. Good for a Data Table. |

### Travel Time (A → B)

Measures how long an object takes to go from line A to line B, or how fast it moves between them.

**Example:** How many seconds a forklift takes to go from the gate to the loading dock.

| Connection | Description |
|---|---|
| **Goes in** | The objects the AI found, and two lines. |
| **Comes out** | The trip time and the speed. |
| **Once wired** | Travel Time (A → B) times trips between the two lines. |

![Travel Time (A → B) Properties](/img/software/iriv-edgeai-studio/manual/node-analytics-travel.webp)

*Figure 5: Travel Time (A → B) Properties*

| Setting | What it does |
|---|---|
| **Travel Time (A → B) Name** | The name shown wherever this node's trip times appear: cards, pickers and tables. |
| **Also show speed** | Off measures trip times only. On also works out speed, which needs the real distance between the two lines.<br />• **Off** - Measures only how long each trip takes. Nothing else to set.<br />• **On** - Also works out speed. You must enter the real distance between the two lines. |
| **Distance between the lines (m)** | Shown when speed is on. The real distance on the ground from the entrance line to the exit line, in metres. The default is 10. |
| **Speed unit** | Shown when speed is on. Show speed in km/h, mph or m/s. The default is km/h.<br />• **km/h** - Shows speed in kilometres per hour, common for cars and roads.<br />• **mph** - Shows speed in miles per hour.<br />• **m/s** - Shows speed in metres per second, handy for people walking or slow machines. |

## Processing: Math

### Total Value

Adds things up over time: how many times something happened, or how much a value has grown. It can start again each day.

**Example:** Total the number of alerts today.

| Connection | Description |
|---|---|
| **Goes in** | A number or an event. |
| **Comes out** | A running total. |
| **Once wired** | Total Value adds it to the running total. |

![Total Value Properties](/img/software/iriv-edgeai-studio/manual/node-analytics-total.webp)

*Figure 6: Total Value Properties*

| Setting | What it does |
|---|---|
| **Total Value Name** | The name shown wherever this total appears: cards, pickers and tables. |
| **Accumulate** | Count events adds 1 each time the wired value turns on. Increment adds every rise in the value. A drop never takes anything away.<br />• **count events (+1 each time it turns on)** - Adds 1 each time the wired value goes from 0 to above 0. Use it to count how many times something happened.<br />• **increment (adds every increase)** - Adds every rise of the wired value to the total. Drops never subtract. Use it to total a growing number. |
| **Ignore blips shorter than (s)** | A change only counts once it has lasted this many seconds, so a one-frame flicker does not add up. 2 to 3 seconds is a good start. 0 reacts at once. |
| **Start over** | Never keeps adding until detection restarts. Every day resets the total at midnight. Never is the default.<br />• **never** - The total keeps adding up and only resets when detection restarts or the Reset port is used.<br />• **every day** - The total goes back to zero at midnight, local time. Use it for daily totals. |
| **After a restart** | Start from zero begins again after a restart. Continue from the last saved total picks up where it left off.<br />• **start from zero** - When detection restarts, the total starts again from 0.<br />• **continue from the last saved total** - When detection restarts, the total carries on from the number it had, which is saved on this box. |

### Arithmetic

Adds, subtracts, multiplies or divides the values wired in.

**Example:** The total of two counters.

| Connection | Description |
|---|---|
| **Goes in** | Two or more numbers. |
| **Comes out** | The answer. |
| **Once wired** | Arithmetic does the sum. |

![Arithmetic Properties](/img/software/iriv-edgeai-studio/manual/node-math-arith.webp)

*Figure 7: Arithmetic Properties*

| Setting | What it does |
|---|---|
| **Operation** | Add, subtract, multiply, divide or remainder.<br />• **Add** - Adds the wired values together. Use it to total several counts.<br />• **Subtract** - Takes each next value away, working top to bottom. Use it for a difference, such as in minus out.<br />• **Multiply** - Multiplies the values together, for example a count times a weight per item.<br />• **Divide** - Divides by each next value, working top to bottom. Use it for a ratio or a rate.<br />• **Remainder** - Divides and keeps only what is left over, so 7 and 3 give 1. Useful for every-Nth patterns. |
| **Input a** | The first number. Wire a value in, or type a number if nothing is wired. |
| **Input b** | The second number. Wire a value in, or type a number. Use the Add input button for more numbers. |
| **Period** | • **all time** - Uses every row ever recorded in the wired table column.<br />• **today** - Uses only the rows recorded today.<br />• **this week** - Uses only the rows recorded this week.<br />• **this month** - Uses only the rows recorded this month. |

### Logic

Combines yes or no answers: AND is yes only if all are yes, OR is yes if any one is, and NOT flips the answer over.

**Example:** Alert only when a person is inside AND the machine is on.

| Connection | Description |
|---|---|
| **Goes in** | Yes or no answers. |
| **Comes out** | One yes or no answer. |
| **Once wired** | Logic combines the answers. |

![Logic Properties](/img/software/iriv-edgeai-studio/manual/node-math-andor.webp)

*Figure 8: Logic Properties*

| Setting | What it does |
|---|---|
| **Operation** | And is 1 when every answer is true. Or is 1 when any is. Not flips a single true or false answer over.<br />• **And** - Gives 1 only when every wired answer is true, and 0 otherwise.<br />• **Or** - Gives 1 when at least one wired answer is true, and 0 when none is.<br />• **Not** - Flips one 0/1 answer: 1 becomes 0 and 0 becomes 1. |
| **Input a** | The first answer. Wire a value in, or type 0 or 1 if nothing is wired. |
| **Input b** | The second answer. Not shown for Not. Use the Add input button for more answers. |
| **Period** | • **all time** - Only for an input fed by a Data Table column. Uses every row ever recorded.<br />• **today** - Only for an input fed by a Data Table column. Uses rows recorded since midnight today.<br />• **this week** - Only for an input fed by a Data Table column. Uses rows from the last 7 days, counting today.<br />• **this month** - Only for an input fed by a Data Table column. Uses rows from the last 30 days, counting today. |

### Custom Formula

Calculates with your values using a formula, like adding, rounding or finding a percentage.

**Example:** Work out the time over the allowed limit: time minus 20.

| Connection | Description |
|---|---|
| **Goes in** | One or more numbers. |
| **Comes out** | The answer, as a number. |
| **Once wired** | Custom Formula calculates with it. |

![Custom Formula Properties](/img/software/iriv-edgeai-studio/manual/node-analytics-expr.webp)

*Figure 9: Custom Formula Properties*

| Setting | What it does |
|---|---|
| **Custom Formula Name** | The name shown wherever this formula's answer appears: cards, pickers and tables. |
| **Expression** | The calculation itself, written with the names of the values wired in. Use the templates and the buttons for operators if you are not sure how to start.<br />• **Templates…** - A list of ready-made formulas. Pick one to put it in the Expression box, then wire values into the inputs its names create.<br />• **Violation percentage: (violation_count / max(object_count, 1)) \* 100** - Fills the Expression box with this formula, replacing what was there. It gives what percent of objects are in violation. Wire a violation count and an object count into its inputs.<br />• **Total: a + b** - Fills the Expression box with this formula, replacing what was there. It adds two values. Wire one value into each input.<br />• **Difference: entry_count - exit_count** - Fills the Expression box with this formula, replacing what was there. It takes one value away from another, such as people out from people in.<br />• **Average of two: (a + b) / 2** - Fills the Expression box with this formula, replacing what was there. It gives the average of two values. Wire one value into each input.<br />• **Percentage: (part / total) \* 100** - Fills the Expression box with this formula, replacing what was there. It shows one value as a percent of another. Wire the part and the total into its inputs.<br />• **Occupancy %: people_inside / capacity \* 100** - Fills the Expression box with this formula, replacing what was there. It shows how full a place is, as a percent. Wire the count inside and the capacity into its inputs.<br />• **Remaining capacity: capacity - people_inside** - Fills the Expression box with this formula, replacing what was there. It shows how many more can come in. Wire the capacity and the count inside into its inputs.<br />• **Alert flag: iff(violations_now > 0, 1, 0)** - Fills the Expression box with this formula, replacing what was there. It gives 1 while there is any violation and 0 when there is none, handy for an alarm or a light.<br />• **Clamped 0..100: clamp(value, 0, 100)** - Fills the Expression box with this formula, replacing what was there. It keeps a value between 0 and 100, so a percent never goes below 0 or above 100. |

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
