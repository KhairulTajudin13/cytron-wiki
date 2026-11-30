---
title: "IRIV EdgeAI Studio Input Nodes"
sidebar_label: "Input"
sidebar_position: 3
description: "The Input nodes of the IRIV EdgeAI Studio Workflow: Detection Stream, filters, Board I/O and Schedule, with every setting explained."
---

# Input Nodes

## Input: Source

### Detection Stream

The starting point. It hands on everything the AI sees in the camera picture: each object it finds, what it is (person, car, panel) and where it is.

**Example:** A camera watches a staircase, and this node passes on every person the AI spots.

| Connection | Description |
|---|---|
| **Goes in** | The camera picture, read by the AI. |
| **Comes out** | The list of objects the AI found, updated on every picture. |
| **Once wired** | Detection Stream starts reading the camera. |

![Detection Stream Properties](/img/software/iriv-edgeai-studio/manual/node-source-detection.webp)

*Figure 1: Detection Stream Properties*

| Setting | What it does |
|---|---|
| **Capture** | How the camera is read: every frame (Video), or only when something tells it to take a picture (Snapshot). Video is the usual choice.<br />• **Video - every frame** - The AI checks every camera frame, all the time. The usual choice for live counting and alerts.<br />• **Snapshot - only when triggered** - The AI checks only when something wired into the snap input turns on, such as an Inject, a Trigger or a sensor. Use it when a check now and then is enough. |
| **Camera between snaps** | Only shown for Snapshot. Decides whether the camera is closed or kept open between pictures. Leave it on Automatic unless snaps feel slow or the box is busy.<br />• **Automatic** - The app decides: a USB or local camera is closed between snaps, and a network camera stays open but reads slowly. Right for most setups.<br />• **Close the camera (lowest CPU)** - The camera is closed between snaps so the box works the least. Each snap waits about a second for the camera to open.<br />• **Keep it open (fastest snap)** - The camera stays open between snaps, so each snap starts at once. The box works harder while it waits. |
| **Model** | Which AI model looks at the picture. All models uses every model loaded in Camera Setup. Only shown when the system has a model to choose from.<br />• **All models** - This branch uses what every enabled AI model found. Keep it when you do not need to tell the models apart.<br />• **\*** - This branch only sees what this one AI model found. Use it to build a rule for one model's objects. |
| **Camera** | Which camera this branch watches. Every camera runs it on all cameras and adds the results up. Only shown when the system has more than one camera.<br />• **Every camera** - The branch runs on all cameras and adds the results together. Good for rules about objects, but not for rules that use a Zone.<br />• **\*** - The branch watches only this camera. A rule that uses a Zone must use the camera that zone was drawn on. |

## Input: Filters

### Class Filter

Keeps only the kinds of object you choose, such as person or car, and drops the rest.

**Example:** Choose person, and everything after it ignores cars, boxes and anything else.

| Connection | Description |
|---|---|
| **Goes in** | The objects the AI found. |
| **Comes out** | Only the kinds of object you chose. |
| **Once wired** | Class Filter sees only the kinds of object you chose. |

![Class Filter Properties](/img/software/iriv-edgeai-studio/manual/node-filter-class.webp)

*Figure 2: Class Filter Properties*

| Setting | What it does |
|---|---|
| **On / Off switch** | The switch at the top right of the panel. Off pauses the rules after this filter, here and on the dashboard. It is On by default. |
| **Class Filter Name** | How the dashboard lists this filter, so it can be paused there. Needed when the workflow has more than one Class Filter. |
| **Object classes** | Tick the kinds of object to keep, such as person or car. Leave all unticked to keep every class. |

### Zone Filter

Points to an area you drew on the Camera Setup page. Wire it into a node and that node only looks at what is inside the area.

**Example:** Draw a box around a doorway, then count only the people inside that box.

| Connection | Description |
|---|---|
| **Goes in** | Nothing can be wired into this node. Nothing, it names an area you drew. |
| **Comes out** | The area to look at. |
| **Once wired** | Zone Filter names the area to look at. |

![Zone Filter Properties](/img/software/iriv-edgeai-studio/manual/node-zone-ref.webp)

*Figure 3: Zone Filter Properties*

| Setting | What it does |
|---|---|
| **Zone** | Which zone this node points at. Draw and edit the zones on the Zones page, then pick one here.<br />• **- choose a zone -** - Pick the zone this node points at. Draw and edit zones on the Zones page first.<br />• **\*** - Points the branch at this zone, so only detections inside it go on. A zone marked disabled is turned off right now. |

### Pre-process

Cleans up the camera picture before the AI looks at it, for example by making it black and white or brighter.

**Example:** A dark camera: raise the brightness so the AI can see better.

| Connection | Description |
|---|---|
| **Goes in** | The camera picture. |
| **Comes out** | The improved picture. |
| **Once wired** | Pre-process works from the improved picture. |

![Pre-process Properties](/img/software/iriv-edgeai-studio/manual/node-filter-preprocess.webp)

*Figure 4: Pre-process Properties*

| Setting | What it does |
|---|---|
| **Steps** | A list of picture adjustments done in order before anything is detected. Add steps (Grayscale, Exposure, Sharpness, Blur, Edges, Mask to a zone), switch each on or off, and move them up or down. Order matters.<br />• **+ add a step...** - Pick an adjustment to add to the end of the list. The picture goes through the steps in order. Up to 8 steps.<br />• **Grayscale** - Removes the colour, so every step after it works on a black and white picture.<br />• **Exposure** - Changes the brightness and mid-tones. Use it for a camera that is too dark or washed out.<br />• **Sharpness** - Makes edges and fine detail stand out. Too much can draw halos the detector may mistake for objects.<br />• **Blur** - Smooths the picture. The usual way to stop camera noise looking like movement.<br />• **Edges (Sobel)** - Keeps only the edges of shapes and throws the rest away.<br />• **Mask to a zone** - The detector only sees inside the zones you pick. It hides the picture before the AI runs, unlike a Zone Filter. |
| **Show the processed picture** | Tick to see the adjusted picture in the live preview. It only changes what you see, never what is recorded. |
| **Zones** | The zones the detector is allowed to see. Draw them on the Zones page first.<br />• **- choose a zone -** - Pick a zone the detector is allowed to see. Draw zones on the Zones page first.<br />• **+ add another zone...** - Pick one more zone to add to the mask.<br />• **\*** - Adds that zone to the mask. Use a zone drawn on the same camera, or the wrong part of the picture is hidden. |
| **Invert (keep the outside)** | Off keeps only what is inside the zones. On hides what is inside and keeps the rest. |
| **Fill the hidden part with** | Black is the cheap choice. Blur avoids a hard edge at the border, but costs much more time per picture.<br />• **black - 0.8 ms a frame** - Paints the hidden part black. Fast, and the usual choice.<br />• **blur - no hard edge, 7.8 ms a frame** - Blurs the hidden part, so there is no hard edge at the zone border. About ten times slower, so use it only if the edge causes false detections. |
| **Kind** | • **gaussian - weighted, 0.9 ms at k5** - A soft, smooth blur. Also the faster of the two, so it is the usual choice.<br />• **box - a flat average, 4.1 ms at k5** - A plain average blur. About four times slower than gaussian at the same size. |

## Input: Board I/O

### Board Input (DI)

Reads a switch or sensor wired to the board's input terminals (DI0 or DI1).

**Example:** A foot switch or a light curtain that tells the system a cycle has started.

| Connection | Description |
|---|---|
| **Goes in** | Nothing can be wired into this node. A wire connected to the board's input terminal. |
| **Comes out** | On or off: whether the input is active. |
| **Once wired** | Board Input (DI) reads the input. |

![Board Input (DI) Properties](/img/software/iriv-edgeai-studio/manual/node-variable-board_input.webp)

*Figure 5: Board Input (DI) Properties*

| Setting | What it does |
|---|---|
| **Board Input (DI) Name** | The name shown wherever this input's value appears: cards, pickers and tables. |
| **Port** | Which input terminal on the board to read. Each option shows what it reads right now, so pick the one that is wired.<br />• **- choose a terminal -** - No terminal picked yet. Pick one of the inputs below that your switch or sensor is wired to.<br />• **DI0 - Digital input 0** - Reads digital input 0 on the board's terminal block: 1 while the contact is closed, 0 while open.<br />• **DI1 - Digital input 1** - Reads digital input 1 on the board's terminal block: 1 while the contact is closed, 0 while open.<br />• **BUTTON - User button** - Reads the push button on the board itself. Handy for testing a workflow by hand.<br />• **\*** - Reads this terminal on the board. The text after its name shows what it reads right now, or that another program holds it. |
| **Contact is normally closed (invert)** | A tick box. Tick it if the wired contact is closed when idle, so that closing counts as off and opening as on. |

### Board Output (DO)

Switches the board's output terminals (DO0 or DO1) on or off when something happens.

**Example:** Turn on a warning light when an alert fires.

| Connection | Description |
|---|---|
| **Goes in** | The moment something fires. |
| **Comes out** | Nothing, it switches a real output. |
| **Once wired** | Board Output (DO) switches the output. |

![Board Output (DO) Properties](/img/software/iriv-edgeai-studio/manual/node-output-io_out.webp)

*Figure 6: Board Output (DO) Properties*

| Setting | What it does |
|---|---|
| **Port** | Which output terminal on the board this drives. Each option shows whether it is ready or already in use.<br />• **- choose a terminal -** - No terminal picked yet. Pick one of the outputs below that your relay or device is wired to.<br />• **DO0 - Digital output 0** - Drives digital output 0 on the board's terminal block. Pick it if your relay or device is wired there.<br />• **DO1 - Digital output 1** - Drives digital output 1 on the board's terminal block. Pick it if your relay or device is wired there.<br />• **\*** - Drives this terminal on the board. The text after its name shows its live state: ready, or in use by another program. |
| **When this fires** | Turn it on and leave it on, turn it off, pulse it, or toggle it. A latched On stays put until another node turns it off.<br />• **turn it on (and leave it on)** - Switches the output on and keeps it on after the alert clears. Pair it with a second node set to turn it off.<br />• **turn it off** - Switches the output off. Use it on the rule that ends the condition, to release an output left on.<br />• **pulse it** - Switches the output on for a short time, then releases it. Set the length in milliseconds below.<br />• **toggle it** - Flips the output each time this fires: on if it was off, off if it was on. |
| **Pulse length** | Only shown for pulse. How many milliseconds it stays on before it releases. The default is 500. |
| **Active high (uncheck for a relay that closes on 0)** | A tick box. Leave it ticked for most relays. Untick it for a relay that closes when the signal is low. |

### Buzzer

Sounds the board's buzzer when something happens.

**Example:** Beep when someone enters a danger zone.

| Connection | Description |
|---|---|
| **Goes in** | The moment something fires. |
| **Comes out** | Nothing, it makes a sound. |
| **Once wired** | Buzzer sounds the buzzer. |

![Buzzer Properties](/img/software/iriv-edgeai-studio/manual/node-output-buzzer.webp)

*Figure 7: Buzzer Properties*

| Setting | What it does |
|---|---|
| **When this fires** | Turn the buzzer on, turn it off, pulse it, or toggle it. Pulse is the sensible choice, because a buzzer left on is an alarm nobody can silence.<br />• **turn it on (and leave it on)** - The buzzer starts and keeps sounding after the alert ends. You need another node set to turn it off.<br />• **turn it off** - The buzzer stops. Use it on the rule that ends the problem, after another node turned it on.<br />• **pulse it** - The buzzer sounds for the pulse length you set, then stops by itself. The sensible choice for most alarms.<br />• **toggle it** - Each time this fires, the buzzer switches: off becomes on, on becomes off. |
| **Pulse length** | Only shown for pulse. How many milliseconds the buzzer sounds. The default is 500. |

### Board PWM (L0/L1)

Sets the brightness or strength (from 0 to 255) of the board's L0 or L1 outputs.

**Example:** Dim a light depending on how many people are in the room.

| Connection | Description |
|---|---|
| **Goes in** | A number. |
| **Comes out** | Nothing, it sets an output level. |
| **Once wired** | Board PWM (L0/L1) sets the output level. |

![Board PWM (L0/L1) Properties](/img/software/iriv-edgeai-studio/manual/node-output-io_pwm.webp)

*Figure 8: Board PWM (L0/L1) Properties*

| Setting | What it does |
|---|---|
| **Port** | Which board terminal gets the varying signal.<br />• **- choose a terminal -** - Pick which board terminal this node drives.<br />• **L0 - LED / PWM 0** - Drives the L0 terminal on the board, used for an LED or a dimmable output.<br />• **L1 - LED / PWM 1** - Drives the L1 terminal on the board, used for an LED or a dimmable output.<br />• **L0 - LED / PWM 0 - ready** - Drives the L0 terminal on the board, used for an LED or a dimmable output. It is free to use.<br />• **L1 - LED / PWM 1 - ready** - Drives the L1 terminal on the board, used for an LED or a dimmable output. It is free to use.<br />• **L0 - LED / PWM 0 - in use by another program** - L0 is already held by another program. Free it there, or this node cannot drive it.<br />• **L1 - LED / PWM 1 - in use by another program** - L1 is already held by another program. Free it there, or this node cannot drive it. |
| **Level comes from** | A fixed level you type, or the value wired into this node.<br />• **a fixed level** - Always sets the same level, which you type from 0 (off) to 255 (full). 128 is half.<br />• **the value wired into this node** - The level follows a wired value, scaled between the low and high numbers you set, for example dimming with a count. |
| **Level** | Only shown for a fixed level. From 0 to 255: 0 is off, 128 is half and 255 is full. |
| **Which value** | Only shown when following a wired value that offers several. Which of them sets the level.<br />• **\*** - Picks which of the wired node's numbers sets the level. |
| **Value range** | Only shown when following a wired value. What counts as 0 and what counts as full, so a value that only reaches 12 does not look like a broken lamp. |
| **Update** | Change the level only when the rule fires, or continuously as the value moves.<br />• **when the rule fires** - Sets the level each time the wired rule fires. This is the default.<br />• **continuously (follow the value)** - Keeps changing the level to follow the wired value all the time, with no rule needed. Only one wire may feed it. |
| **Frequency** | How fast the signal switches, in hertz. 1000 suits a lamp. It is not accurate enough for a servo. |

## Input: Schedule

### Schedule

Does something at set times: every few minutes, every hour, every day, every week or every month.

**Example:** Send a daily report by email at 8 in the morning.

| Connection | Description |
|---|---|
| **Goes in** | Nothing can be wired into this node. Nothing, the clock starts it. |
| **Comes out** | A signal at each set time. |
| **Once wired** | Schedule waits for the set time. |

![Schedule Properties](/img/software/iriv-edgeai-studio/manual/node-variable-schedule.webp)

*Figure 9: Schedule Properties*

| Setting | What it does |
|---|---|
| **Schedule Name** | The name shown wherever this schedule appears. |
| **Runs** | How often it comes round: every few minutes, hourly, daily, weekly or monthly. The other settings follow from this choice.<br />• **Every N minutes** - Runs every so many minutes, counted from midnight, so 15 lands on :00, :15, :30 and :45.<br />• **Hourly** - Runs once an hour, at the minute past the hour you choose.<br />• **Daily** - Runs once a day at the time you choose, on the box's clock.<br />• **Weekly** - Runs once a week, on the day and at the time you choose.<br />• **Monthly** - Runs once a month, on the day and at the time you choose. |
| **Time** | Shown for daily, weekly and monthly. The time of day it runs, on the box's own clock. The default is 12:00. |
| **Every** | Shown for every few minutes. The gap in minutes, counted from midnight, so 15 lands on :00, :15, :30 and :45. |
| **Minutes past the hour** | Shown for hourly. Which minute of each hour it runs. |
| **Day** | Shown for weekly. Which day of the week it runs.<br />• **Monday** - Runs every Monday at the time you choose.<br />• **Tuesday** - Runs every Tuesday at the time you choose.<br />• **Wednesday** - Runs every Wednesday at the time you choose.<br />• **Thursday** - Runs every Thursday at the time you choose.<br />• **Friday** - Runs every Friday at the time you choose.<br />• **Saturday** - Runs every Saturday at the time you choose.<br />• **Sunday** - Runs every Sunday at the time you choose. |
| **Which day** | Shown for monthly. Pick a day yourself, or the last day of the month.<br />• **A day I pick** - Runs on the day of the month you type. A month too short for that day runs on its last day instead.<br />• **The last day of the month** - Runs on the last day of every month, whether it has 28, 30 or 31 days. Good for a month-end report. |
| **Day of the month** | Shown when you pick a day yourself. A month too short for it runs on its last day. |
| **Send it when the box comes back** | A tick box in Advanced. Off skips a run the box slept through. On sends it as soon as the box is back, with the values as they are at that moment. |
| **Only between** | In Advanced, when it may run. A daily window such as 08:00 to 17:00. Blank means any time. A window across midnight works for night shifts. |
| **Only on** | In Advanced, when it may run. Pick the weekdays it counts on. None selected means every day. |
| **Only between the dates** | In Advanced, when it may run. Two dates, both included, for something that only matters during a trial or shutdown. Blank means no end. |

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
