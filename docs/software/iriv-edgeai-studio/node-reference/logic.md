---
title: "IRIV EdgeAI Studio Logic Nodes"
sidebar_label: "Logic"
sidebar_position: 5
description: "The Logic nodes of the IRIV EdgeAI Studio Workflow: If / Else if, Multi, Trigger, Recorded Trigger, Function and Change Variable."
---

# Logic Nodes

## Logic: Control

### If / Else if

Checks a value and chooses a way out: if it is over a number, take this way, if not, take another. The first check that is true wins.

**Example:** If the time in the zone is over 20 seconds, raise an alert.

| Connection | Description |
|---|---|
| **Goes in** | A number to check. |
| **Comes out** | A different way out for each check, and one for otherwise. |
| **Once wired** | If / Else if checks it and chooses a way out. |

![If / Else if Properties](/img/software/iriv-edgeai-studio/manual/node-branch-cases.webp)

*Figure 1: If / Else if Properties*

| Setting | What it does |
|---|---|
| **Conditions** | One row per test, each reading its own input. The first row that holds wins, like if, else if. Each row gets its own way out on the node.<br />• **>** - Holds when the input is greater than the value, for example more than 5 people.<br />• **>=** - Holds when the input is greater than or equal to the value.<br />• **\<** - Holds when the input is less than the value.<br />• **\<=** - Holds when the input is less than or equal to the value.<br />• **==** - Holds when the input is exactly equal to the value. Good for 0/1 answers or exact counts.<br />• **!=** - Holds when the input is anything other than the value.<br />• **and** - This extra test must hold as well as the row above it for the condition to pass.<br />• **or** - The condition passes if either this extra test or the row above it holds.<br />• **\*** - Picks which wired input this test reads. Only inputs with a wire into them are listed. |
| **Add an ELSE output for when none of them holds** | A tick box. Ticked, an extra way out fires when none of the conditions holds. It is on by default. |

### Multi

Checks several values at once and combines the answers with AND (all must be true) or OR (any one is enough). It has two ways out: pass and fail.

**Example:** Alert only if there is a person AND the machine is running.

| Connection | Description |
|---|---|
| **Goes in** | Several values. |
| **Comes out** | Pass or fail. |
| **Once wired** | Multi checks all of them together. |

![Multi Properties](/img/software/iriv-edgeai-studio/manual/node-branch-multi.webp)

*Figure 2: Multi Properties*

| Setting | What it does |
|---|---|
| **Passes when** | ALL means every condition must hold. ANY means one is enough.<br />• **ALL conditions hold (AND)** - The node passes only when every condition is true. Use it when several things must be true together.<br />• **ANY condition holds (OR)** - The node passes when at least one condition is true. Use it when any one of them is enough. |
| **Conditions** | One row per test, each reading its own input. The combined answer sends the node out by Pass or Fail.<br />• **>** - Holds when the value is greater than the number.<br />• **>=** - Holds when the value is greater than or equal to the number.<br />• **\<** - Holds when the value is less than the number.<br />• **\<=** - Holds when the value is less than or equal to the number.<br />• **==** - Holds when the value is exactly equal to the number.<br />• **!=** - Holds when the value is anything other than the number.<br />• **\*** - Picks which wired value this condition tests. Only inputs with a wire in them are listed; one marked not wired has lost its wire. |
| **Add an output for when the test fails** | A tick box. Ticked, the Fail way out is there. It is on by default. |

### Trigger

Marks the moment something becomes true and fires it. Everything you wire after it happens at that moment. It can also raise an alert or colour the objects involved.

**Example:** When the time in the zone goes over the limit: raise an alert, take a photo and write a table row.

| Connection | Description |
|---|---|
| **Goes in** | A way out of a check (an If / Else if). |
| **Comes out** | The moment, for other nodes to react to. |
| **Once wired** | Trigger raises the moment. |

![Trigger Properties](/img/software/iriv-edgeai-studio/manual/node-output-trigger.webp)

*Figure 3: Trigger Properties*

| Setting | What it does |
|---|---|
| **Trigger Name** | A name for this moment, shown in the workflow and in alerts. Required. |
| **Firing** | How often it may fire: every time, at most once every N seconds, once for each object ID, or when a new object ID appears. |
| **Seconds between two fires** | Only shown for at most once every N seconds. The shortest gap, from 1 to 86400 seconds. It applies to the alert and the payload alike. |
| **Raise an alert** | A tick box. Ticked, firing also raises an alert. |
| **Severity** | Only shown when raising an alert. How serious it is: a note, an alert or a violation. |
| **Message (optional)** | Only shown when raising an alert. The text of the alert. Blank falls back to the output name. |
| **Raise again every (s)** | Only shown when raising an alert and firing every time. How often the alert repeats while the moment keeps holding. The default is 30. |
| **Highlight objects** | A tick box. Ticked, the objects of the rule are drawn in a colour while it holds. |
| **Bounding box colour** | Only shown when highlighting objects. The colour of their boxes. Red is the default. |
| **Only boxes inside the zone** | Only shown when a zone is wired in. Ticked, only objects inside it take the colour. |
| **Highlight the zone** | A tick box. Ticked, the zone itself changes colour while the rule holds. |
| **Zone colour** | Only shown when highlighting the zone. The colour the zone turns while the rule holds. |
| **Payload when triggered** | A tick box that lets you choose what is sent when it fires. Otherwise it sends 1. |
| **Payload when not triggered** | A tick box that lets you choose what is sent when it is not triggered. Otherwise it sends 0. |
| **Output behavior** | Follow the condition live, re-check every N seconds, or stay active for N seconds and then turn off. A box appears for the seconds when needed. |
| **Skip an object the table already holds** | In Advanced. Ticked, an object already saved in your Data Table is not sent again. Wire the table's object ID column into the Current OID port. |
| **Total difference threshold** | Only shown with the skip option. How much the value must change before the same object is sent again. 0 means any change counts. |
| **Wait for the timer to end** | A tick box. The alert fires now, but the table row and the photo after it are finished once the object has left. Only works behind a timer. |

### Recorded Trigger

Like a Trigger, but for totals that have been recorded instead of what the camera sees right now. It checks a query on a timer and sends a message once when its number crosses a limit. For live moments, use Trigger.

**Example:** Message me when more than 50 violations have been recorded today.

| Connection | Description |
|---|---|
| **Goes in** | A Query. |
| **Comes out** | A message when the limit is crossed. |
| **Once wired** | Recorded Trigger keeps watching the number. |

![Recorded Trigger Properties](/img/software/iriv-edgeai-studio/manual/node-integration-watch.webp)

*Figure 4: Recorded Trigger Properties*

| Setting | What it does |
|---|---|
| **Recorded Trigger Name** | What this Recorded Trigger is called in the message and the log. |
| **Check every** | How often the Query runs, in minutes. The default is 15. It checks on a timer and does not react live. |
| **Over which period** | Which stretch of time the Query looks at, from the last hour to all time. Today is the default.<br />• **Last hour** - Looks at the 60 minutes up to the moment it runs. A rolling hour, so a check at 14:05 covers 13:05 to 14:05.<br />• **Last 24 hours** - Looks at the full 24 hours up to the moment it runs, whatever the time of day.<br />• **Today** - Looks at today only, from midnight on the box's clock. Early in the morning that is only a few hours.<br />• **Yesterday** - Looks at the whole of yesterday, midnight to midnight. Good for a report about the previous day.<br />• **This week** - Looks at this week so far, starting from Monday at midnight.<br />• **Last 7 days** - Looks at today and the six days before it, whatever day the week starts on.<br />• **This month** - Looks at this month so far, from the 1st at midnight.<br />• **Last 30 days** - Looks at today and the 29 days before it.<br />• **All time** - No time limit: every row the Query can find is counted. Use it when the Query already says which rows it wants. |
| **Send when** | A comparison against the first number the Query returns, such as greater than 10.<br />• **>** - Sends when the Query's number is greater than the value you type. Use it for 'more than 10 violations'.<br />• **≥** - Sends when the Query's number is greater than or equal to the value you type.<br />• **\<** - Sends when the Query's number is less than the value you type, for example too few items packed.<br />• **≤** - Sends when the Query's number is less than or equal to the value you type.<br />• **=** - Sends only when the Query's number is exactly the value you type.<br />• **≠** - Sends whenever the Query's number is anything other than the value you type. |
| **Then stay quiet for** | After sending, say nothing more for this many minutes, even if it crosses again. The default is 60. |

### Function

A box that holds a piece of workflow you want to use again. Start sits on its left edge and End on its right; any node you drop inside the box becomes part of it. Use a Call Function node to run it anywhere, as often as you like.

**Example:** Build the steps that find a chair once, inside a Function called find_chair, then run it from three different places with a Call Function each.

| Connection | Description |
|---|---|
| **Goes in** | Nothing can be wired into this node. Nothing, its Start hands its inputs to the nodes inside. |
| **Comes out** | Nothing, its End hands the result to each Call Function. |
| **Once wired** | Function holds the steps until a Call Function runs them. |

| Setting | What it does |
|---|---|
| **Function Name** | What the function is called. Renaming it also renames its Start, its End and every Call Function that runs it. |
| **Parameters (Start outputs)** | The values the function takes in. Each name becomes a dot on the Start and a matching dot on every Call Function. With none, a single run dot is the way in. |
| **Returns (End inputs)** | The values the function gives back. Each name becomes a dot on the End and on every Call Function. The type beside each name is a label to help you read it. |
| **On the canvas** | Drag the title bar to move the function with everything inside. Drag the orange corner to make it bigger. The arrow on the left folds it to one bar. |
| **Used by** | How many Call Function nodes run this function. Each one runs its own copy. |

## Logic: Variables

### Change Variable

Stores a value in a Variable, so other nodes can read it later.

**Example:** Remember the last object number that was seen.

| Connection | Description |
|---|---|
| **Goes in** | The variable, and the value to store. |
| **Comes out** | The stored value. |
| **Once wired** | Change Variable stores the value. |

![Change Variable Properties](/img/software/iriv-edgeai-studio/manual/node-math-setvar.webp)

*Figure 5: Change Variable Properties*

| Setting | What it does |
|---|---|
| **Value type** | What the variable holds: a decimal, a whole number or text. Auto reads it from the value.<br />• **auto (now: whole number)** - Auto: the type is read from the value, and right now it is a whole number. Typing 12 gives whole, 4.5 decimal, words give text.<br />• **auto (now: whole number, from the Variable)** - Auto: the type is read from the value, and right now it is a whole number, because the wired Variable says so.<br />• **auto (now: decimal)** - Auto: the type is read from the value, and right now it is a decimal number. Typing 12 gives whole, 4.5 decimal, words give text.<br />• **auto (now: decimal, from the Variable)** - Auto: the type is read from the value, and right now it is a decimal number, because the wired Variable says so.<br />• **auto (now: text)** - Auto: the type is read from the value, and right now it is text. Typing 12 gives whole, 4.5 decimal, words give text.<br />• **auto (now: text, from the Variable)** - Auto: the type is read from the value, and right now it is text, because the wired Variable says so.<br />• **decimal** - Stores the number exactly as it comes, decimals kept. A type set on the wired Variable wins over this.<br />• **whole number** - Rounds the value to a whole number, wired values too. Use it for counts like 12 people.<br />• **text** - Stores a word, such as a shift name. Cards and Data Tables can show it, but formulas cannot calculate with it. |
| **Variable to set** | Wire the Variable you want to change into this input. It is not typed here. |
| **Set it to** | The new value: type a number or text, or wire a value in. |

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
