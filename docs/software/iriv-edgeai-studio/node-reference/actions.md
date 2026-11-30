---
title: "IRIV EdgeAI Studio Action Nodes"
sidebar_label: "Actions"
sidebar_position: 7
description: "The Action nodes of the IRIV EdgeAI Studio Workflow: Zone Switch, snapshots and clips, MQTT, HTTP, Modbus, Email and Telegram."
---

# Action Nodes

## Actions: Outputs

### Zone Switch

Turns a zone on or off while the workflow is running.

**Example:** Turn a restricted zone off during a break.

| Connection | Description |
|---|---|
| **Goes in** | A value where 1 means do the switch. |
| **Comes out** | Nothing, it changes the zone. |
| **Once wired** | Zone Switch switches the zone. |

![Zone Switch Properties](/img/software/iriv-edgeai-studio/manual/node-output-zone_switch.webp)

*Figure 1: Zone Switch Properties*

| Setting | What it does |
|---|---|
| **Zone to switch** | The zone this node turns on or off while the system runs. The zone's own saved setting returns after a restart.<br />• **choose a zone…** - Pick the zone this node turns on and off.<br />• **\*** - This zone is switched by the wired value while the app runs. After a restart, the zone goes back to its saved setting. |
| **Which value decides** | Only shown when the wired node offers several values. Which of them decides whether the zone is switched.<br />• **\*** - Picks which of the wired node's numbers turns the zone on or off. |
| **When the wired value is 1** | Either enable the zone, or disable it. The opposite happens when the value is 0.<br />• **enable the zone (0 disables it)** - A wired 1 turns the zone on, so it counts and draws; 0 turns it off.<br />• **disable the zone (0 enables it)** - A wired 1 turns the zone off, so it goes silent and invisible; 0 turns it on. |

### Image Snapshot

Saves a photo of the camera picture (with the boxes drawn on it) when something fires. Give it a name: its photos get their own page in Footage.

**Example:** Take a photo each time someone stays over the time limit.

| Connection | Description |
|---|---|
| **Goes in** | The moment something fires. |
| **Comes out** | A saved photo. |
| **Once wired** | Image Snapshot takes a photo. |

![Image Snapshot Properties](/img/software/iriv-edgeai-studio/manual/node-output-snapshot.webp)

*Figure 2: Image Snapshot Properties*

| Setting | What it does |
|---|---|
| **Camera** | Only shown with more than one camera. Which camera it saves from. Follow the rule uses the camera of the rule that fires it.<br />• **Follow the rule** - Saves the picture from the camera of the rule that fires it. The usual choice.<br />• **\*** - Always saves the picture from this camera, even when the rule watches another one. Use it when the view you need is elsewhere. |
| **Take a photo** | Once per violation, once per object, every N seconds, or every alert. Once per violation is the default.<br />• **Once per violation** - One photo per episode. It takes another only after a quiet gap with no alert, which you set below.<br />• **Once per object** - One photo per tracked object, by its object ID, so the same person is never photographed twice.<br />• **Every N seconds** - At most one photo per interval while the alert keeps firing. Set the interval below.<br />• **Every alert** - One photo for every alert. Can be noisy: a rule that fires on every frame saves a photo per frame. |
| **Interval (s)** | Shown for every N seconds, where it is the gap between photos. For once per violation the same box is called Quiet gap that ends the episode (s). |
| **Tag with object ID (when available)** | A tick box. Stamps the object's ID in the corner of the picture and into its file name, when the rule can say which object it was. |
| **Crop the violation** | A tick box. Saves a close-up of the objects that broke the rule beside the full photo. It costs a little disk space. |
| **Image Snapshot Name** | The Footage page this node's photos appear on, apart from other Image Snapshots. Give it a name. |
| **Notice title** | The red heading of the PDF notice. Blank prints VIOLATION NOTICE. |
| **What was detected** | Printed under Observation on the notice. Blank prints the detected class. |
| **Location** | Printed as the place of the violation. Blank prints nothing. |

### Recording Clip

Records a short video clip when something fires, including a few seconds from before it happened. Give it a name: its clips get their own page in Footage.

**Example:** Record 5 seconds before and after a violation.

| Connection | Description |
|---|---|
| **Goes in** | The moment something fires. |
| **Comes out** | A saved video clip. |
| **Once wired** | Recording Clip records a clip. |

![Recording Clip Properties](/img/software/iriv-edgeai-studio/manual/node-output-record.webp)

*Figure 3: Recording Clip Properties*

| Setting | What it does |
|---|---|
| **Include after the moment (s, max 5)** | How many seconds of video to keep after the moment, up to 5. |
| **Include before the moment (s, max 5)** | How many seconds of run-up to keep, up to 5. Above 0 the camera keeps a short buffer in memory all the time. 0 turns that off. |
| **Recording Clip Name** | The Footage page this node's clips appear on, apart from other Recording Clips. Give it a name. |
| **Camera** | Only shown with more than one camera. Which camera it records. Follow the rule uses the camera of the rule that fires it.<br />• **Follow the rule** - Records from the camera of the rule that fired it. This is what you want in most cases.<br />• **\*** - Always records from this camera, even when the rule watches another one. Use it when the view you need is on a different camera. |
| **Record** | Once per violation, once per object, every N seconds, or every alert. Once per violation is the default.<br />• **Once per violation** - Records one clip per episode. It can record again only after a quiet gap with no new alert.<br />• **Once per object** - Records one clip for each tracked object, so the same person is never recorded twice.<br />• **Every N seconds** - Records at most one clip per interval you set, for as long as the alert keeps firing.<br />• **Every alert** - Records a clip for every alert. Can be noisy and fill storage fast if the alert fires very often. |
| **Interval (s)** | Shown for every N seconds, where it is the gap between clips. For once per violation the same box is called Quiet gap that ends the episode (s). |
| **Tag with object ID (when available)** | A tick box. Stamps the object's ID in the corner of the clip and into its file name, when the rule can say which object it was. |

## Actions: Integration

### MQTT Subscribe

Listens to an MQTT channel (a topic, which is how many devices share messages) and gives you the number it receives.

**Example:** Read a temperature sent by another device.

| Connection | Description |
|---|---|
| **Goes in** | Nothing can be wired into this node. Numbers published to an MQTT topic. |
| **Comes out** | The latest number received. |
| **Once wired** | MQTT Subscribe reads from the topic. |

![MQTT Subscribe Properties](/img/software/iriv-edgeai-studio/manual/node-variable-mqtt.webp)

*Figure 4: MQTT Subscribe Properties*

| Setting | What it does |
|---|---|
| **MQTT Subscribe Name** | The name shown wherever this value appears: cards, pickers and tables. |
| **Connection** | The MQTT broker this listens to. Set it up once and share it between nodes. With none picked it uses this box's own broker. |
| **Topic** | The topic to listen to. Wildcards work: a plus sign matches one level and a hash sign matches everything under it. |
| **Value in the message** | Which field inside the message holds the number, for example data.count. Leave blank if the whole message is the number. |

### MQTT Publish

Sends a value to an MQTT topic when something fires, so other devices can use it.

**Example:** Tell another system that a violation happened.

| Connection | Description |
|---|---|
| **Goes in** | The moment something fires, and a value. |
| **Comes out** | Nothing, it sends a message. |
| **Once wired** | MQTT Publish sends it out. |

![MQTT Publish Properties](/img/software/iriv-edgeai-studio/manual/node-output-mqtt_publish.webp)

*Figure 5: MQTT Publish Properties*

| Setting | What it does |
|---|---|
| **Connection** | The MQTT broker this publishes to. Set it up once and share it between nodes. With none picked it uses this box's own broker. |
| **Topic** | The exact topic to publish to. No wildcards. |
| **Which value** | Only shown when the wired node offers several values. Which one is sent. |
| **retain (late subscribers get the last value)** | A tick box. Ticked, anyone who connects later still receives the most recent message. |

### Webhook / REST

Calls a web address (HTTP) when an alert fires.

**Example:** Notify your own web service.

| Connection | Description |
|---|---|
| **Goes in** | The moment something fires. |
| **Comes out** | Nothing, it calls the web address. |
| **Once wired** | Webhook / REST calls the web address. |

![Webhook / REST Properties](/img/software/iriv-edgeai-studio/manual/node-output-webhook.webp)

*Figure 6: Webhook / REST Properties*

| Setting | What it does |
|---|---|
| **URL** | The web address to send the request to. |
| **Method** | POST sends the payload. GET just asks the address. POST is the default.<br />• **POST** - Sends the payload to the URL. The usual choice for sending data to a service. The default.<br />• **GET** - Calls the URL without sending the payload. Use it when the service only needs to be called. |
| **Payload (JSON)** | The data sent with the request, written as JSON. |
| **Headers** | Extra lines sent with every request, such as a key the service asks for. |
| **Bearer token** | A secret token sent to prove who you are. It replaces any sign-in header you added by hand. |

### Publish to HTTP

Sends a value to a web address every few seconds, whether or not an alert fires.

**Example:** Keep a dashboard on another server up to date.

| Connection | Description |
|---|---|
| **Goes in** | A value. |
| **Comes out** | Nothing, it sends the value. |
| **Once wired** | Publish to HTTP sends it regularly. |

![Publish to HTTP Properties](/img/software/iriv-edgeai-studio/manual/node-output-webhook_publish.webp)

*Figure 7: Publish to HTTP Properties*

| Setting | What it does |
|---|---|
| **URL** | The web address to send the value to. |
| **Method** | POST or GET. POST is the default.<br />• **POST** - Sends the value inside the request body. The usual choice for sending data to a web service.<br />• **GET** - Makes a plain request with no body, so the Body setting is not sent. Use it only if the service expects GET. |
| **Which value** | Only shown when the wired node offers several values. Which one is sent.<br />• **\*** - Sends this number from the node wired in. |
| **Every** | Seconds between requests. It sends the current number on this clock whether or not anything is wrong. The default is 5. |
| **Body** | Just the number, or JSON with the name, the value and the time.<br />• **just the number (3)** - The request body is only the number, such as 3. Simple for services that expect one value.<br />• **JSON - key, value, timestamp** - The body is JSON with the value's name, the value and the time. Better when the service needs to know what the number is. |
| **Headers** | Extra lines sent with every request, such as a key the service asks for. |
| **Bearer token** | A secret token sent to prove who you are. It replaces any sign-in header you added by hand. |

### API Value (fetch)

Fetches a number from a web address (an HTTP API) every few seconds.

**Example:** Read the outside temperature from a weather service.

| Connection | Description |
|---|---|
| **Goes in** | Nothing can be wired into this node. A web address. |
| **Comes out** | The latest number. |
| **Once wired** | API Value (fetch) fetches the value. |

![API Value (fetch) Properties](/img/software/iriv-edgeai-studio/manual/node-variable-api.webp)

*Figure 8: API Value (fetch) Properties*

| Setting | What it does |
|---|---|
| **API Value (fetch) Name** | The name shown wherever this value appears: cards, pickers and tables. |
| **URL** | The web address to fetch the value from. |
| **How often to read** | Seconds between fetches. 2 is the lowest. The default is 5. |
| **Path to the value** | Which value in the answer to use, for example data.count. Leave blank if the answer is the number itself. |
| **Fallback** | The number used until the first successful read. The default is 0. |
| **Headers** | Extra lines sent with every request, such as a key the service asks for. |
| **Bearer token** | A secret token sent to prove who you are. It replaces any sign-in header you added by hand. |

### Modbus Read

Reads values from a Modbus device (a common factory protocol), over the network or the RS485 cable.

**Example:** Read a machine's counter from a PLC.

| Connection | Description |
|---|---|
| **Goes in** | Nothing can be wired into this node. A Modbus device. |
| **Comes out** | The numbers it reads. |
| **Once wired** | Modbus Read reads from the device. |

![Modbus Read Properties](/img/software/iriv-edgeai-studio/manual/node-variable-rs485.webp)

*Figure 9: Modbus Read Properties*

| Setting | What it does |
|---|---|
| **Name** | The name shown wherever this reading appears: cards, pickers and tables. |
| **Server** | The Modbus Server this reads from, over a network cable or a serial port. Several nodes can share one.<br />• **none** - No Modbus Server picked yet. Pick one of the servers below, or add one with the plus button.<br />• **\*** - Reads from this Modbus Server, the device connection set up once (over the network or a serial port). Several nodes can share it. |
| **FC** | Which kind of table to read, taken from the device's datasheet: coils, inputs, holding registers or input registers.<br />• **FC 1: Read Coil Status** - Reads coils: on/off points the device can also be told to switch. Pick it when the datasheet lists the value as a coil.<br />• **FC 2: Read Input Status** - Reads on/off inputs the device only reports, such as a contact or a sensor. Read only.<br />• **FC 3: Read Holding Registers** - Reads holding registers: numbers the device stores and that can also be written. The most common choice.<br />• **FC 4: Read Input Registers** - Reads input registers: numbers the device only reports, such as a measured temperature. Read only. |
| **Unit-Id** | The device's address on the line. Blank uses the server's own address. |
| **Address** | Where in the device to start reading. A datasheet's 40001 usually means 0 here. |
| **Quantity** | How many registers to read, counting up from the address, up to 32. (0) is the address itself, (1) the next one, and so on. The default is 1. |
| **Output points** | Shown when Quantity is 2 or more. Tick the registers you want to use: each ticked one becomes its own output point on the node, so you drag from the register you need. The others are still read but not shown. Starts with only (0) ticked. |
| **How often to read** | Seconds between reads. 2 is the lowest. 0 reads only when something wired into its Trigger port fires. The default is 5. |
| **Baud rate** | • **1200** - Talks at 1200 bits per second. It must match the device's own setting, or nothing will be heard.<br />• **2400** - Talks at 2400 bits per second. It must match the device's own setting, or nothing will be heard.<br />• **4800** - Talks at 4800 bits per second. It must match the device's own setting, or nothing will be heard.<br />• **9600** - Talks at 9600 bits per second, the default and the most common speed. It must match the device's own setting.<br />• **19200** - Talks at 19200 bits per second. It must match the device's own setting, or nothing will be heard.<br />• **38400** - Talks at 38400 bits per second. It must match the device's own setting, or nothing will be heard.<br />• **57600** - Talks at 57600 bits per second. It must match the device's own setting, or nothing will be heard.<br />• **115200** - Talks at 115200 bits per second. It must match the device's own setting, or nothing will be heard. |

### Modbus Write

Writes a value to a Modbus device, for example to switch something on a PLC.

**Example:** Tell a PLC to stop the belt when a person is detected.

| Connection | Description |
|---|---|
| **Goes in** | The moment to write, or a value. |
| **Comes out** | Nothing, it writes to the device. |
| **Once wired** | Modbus Write writes to the device. |

![Modbus Write Properties](/img/software/iriv-edgeai-studio/manual/node-output-modbus_write.webp)

*Figure 10: Modbus Write Properties*

| Setting | What it does |
|---|---|
| **Name** | A label for this node. |
| **Unit-Id** | The device's address on the line. Blank uses the server's own address. |
| **FC** | How to write: a single coil, a single register, several coils or several registers. Check the device's datasheet.<br />• **FC 5: Force Single Coil** - Writes one on/off value (a coil) at the address. Use it to switch a single output on a machine.<br />• **FC 6: Preset Single Register** - Writes one number (a register) at the address. This is the default.<br />• **FC 15: Force Multiple Coils** - Writes several on/off values in a row, starting at the address. Quantity says how many.<br />• **FC 16: Preset Multiple Registers** - Writes several numbers in a row, starting at the address. Quantity says how many. |
| **Address** | Where in the device to write. Required. |
| **Quantity** | For writing several coils or registers: how many, counting up from the address. Required. |
| **Delay to activate input** | A tick box. Ticked, anything arriving in the first seconds after the app starts is ignored, so a restart never writes an old value onto a machine. |
| **Start delay (s)** | Only shown when the delay is ticked. How many seconds to ignore after the app starts. The default is 5. |
| **Server** | The Modbus Server this writes through. Set it up once and share it between nodes.<br />• **none** - No server chosen yet. Pick or add a Modbus Server, or the node has nowhere to write.<br />• **\*** - Writes to this Modbus Server, the device set up with its address. Use the pencil to edit it. |

### Email

:::info Important

This node cannot send until an email account (SMTP) is set up in Settings > Email and Email is then switched on in Settings > System. See [Email, Telegram and MQTT](../settings/email-telegram-mqtt.md).

:::

Sends an email when something fires.

**Example:** Email the supervisor when a violation happens.

| Connection | Description |
|---|---|
| **Goes in** | The moment something fires. |
| **Comes out** | Nothing, it sends an email. |
| **Once wired** | Email sends an email. |

![Email Properties](/img/software/iriv-edgeai-studio/manual/node-output-email.webp)

*Figure 11: Email Properties*

| Setting | What it does |
|---|---|
| **To** | The people who receive it, one address per row, up to ten. |
| **Subject** | The subject line. You can place values inside it using the placeholders. |
| **Message** | The body of the email. Buttons under the box insert values from what is wired in. |
| **Send from** | Which mailbox it goes through. Mailboxes are set up once under Settings, Email. Leave on Default mailbox for the usual one. |

### Send Command

Answers a command typed in Telegram, such as /summary, and can offer buttons that run a query.

**Example:** Type /summary in Telegram to get today's numbers.

| Connection | Description |
|---|---|
| **Goes in** | A Telegram command. |
| **Comes out** | Buttons that run your queries. |
| **Once wired** | Send Command answers the command. |

![Send Command Properties](/img/software/iriv-edgeai-studio/manual/node-integration-command.webp)

*Figure 12: Send Command Properties*

| Setting | What it does |
|---|---|
| **Command** | The word people type after a slash in Telegram, such as summary. Letters, numbers and underscores only. |
| **Menu heading** | Shown above the buttons when someone sends the command. Blank uses the command word. |
| **Note under the heading (optional)** | One line of context, such as what the report covers. |
| **Buttons** | One row per button: its label, the period it covers, and whether the answer is a table, a bar, a line or a pie chart. Each button gets a port that a Query is wired into. |
| **(no label)** | • **Last hour** - The button reports on the 60 minutes up to the moment it runs. A rolling hour, so a check at 14:05 covers 13:05 to 14:05.<br />• **Last 24 hours** - The button reports on the full 24 hours up to the moment it runs, whatever the time of day.<br />• **Today** - The button reports on today only, from midnight on the box's clock.<br />• **Yesterday** - The button reports on the whole of yesterday, midnight to midnight. Good for a report about the previous day.<br />• **This week** - The button reports on this week so far, starting from Monday at midnight.<br />• **Last 7 days** - The button reports on today and the six days before it, whatever day the week starts on.<br />• **This month** - The button reports on this month so far, from the 1st at midnight.<br />• **Last 30 days** - The button reports on today and the 29 days before it.<br />• **All time** - The button runs its Query with no time limit. Use it when the Query already says which rows it wants.<br />• **Ask for dates** - When the button is tapped, the bot asks the person to type the dates. One date means that day; two dates mean a range, up to a year.<br />• **Table** - The answer arrives as a text table of the rows. The safe choice; it suits any result.<br />• **Bar** - The answer arrives as a bar chart: the first column gives the labels, the first number column after it gives the bar heights.<br />• **Line** - The answer arrives as a line chart, good for a trend over time such as a count per day. The first column is the labels.<br />• **Pie** - The answer arrives as a pie chart, good for shares of a whole such as counts per class. The first column is the slice names. |

### Send Images

Sends back recent photos in Telegram when someone taps a button.

**Example:** Tap Photos to see the last 10 violation photos.

| Connection | Description |
|---|---|
| **Goes in** | A Telegram button. |
| **Comes out** | Recent photos. |
| **Once wired** | Send Images sends the photos. |

![Send Images Properties](/img/software/iriv-edgeai-studio/manual/node-integration-photos.webp)

*Figure 13: Send Images Properties*

| Setting | What it does |
|---|---|
| **Camera** | Which camera's pictures to send. Blank sends whatever any camera saved in the period.<br />• **Any camera** - Sends snapshots saved by any camera in the time window.<br />• **\*** - Sends only the snapshots that camera saved in the time window. |
| **How many to send** | All of them (up to 60), or a number from 1 to 60. When there are more, the newest are sent. The default is 10. |

### Send Message

Sends a Telegram message when something fires.

**Example:** Message the team when a violation happens.

| Connection | Description |
|---|---|
| **Goes in** | The moment something fires. |
| **Comes out** | Nothing, it sends a message. |
| **Once wired** | Send Message sends a message. |

![Send Message Properties](/img/software/iriv-edgeai-studio/manual/node-output-telegram.webp)

*Figure 14: Send Message Properties*

| Setting | What it does |
|---|---|
| **Posts as** | Shown for information. The bot assigned to this system under Settings, Telegram. One system uses one bot. |
| **Send to** | All linked people, only the people you tick, or one chat ID for advanced use. People follow the list under Settings, Telegram.<br />• **All linked people** - Sends to everyone linked to this system's bot under Settings, Telegram. People linked later are included automatically.<br />• **Selected people** - Sends only to the people or groups you tick in the list that appears. Someone removed under Settings gets nothing more.<br />• **A chat ID (advanced)** - Sends to one chat whose number you type. The person must message the bot first, and the bot must be in a group to post there. |
| **Chat ID** | Only shown for a chat ID. The number of the person, group or channel. A person must message the bot once first. |
| **Message** | The text sent. Buttons under the box insert values from what is wired in. |

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
