---
title: "IRIV EdgeAI Studio Snapshots and the Footage Page"
sidebar_label: "Snapshots and the Footage Page"
sidebar_position: 7
description: "Take photos with the Image Snapshot node in IRIV EdgeAI Studio and separate them on the Footage page by snapshot name and by camera."
---

# Snapshots and the Footage Page

A snapshot is a photo taken by the Workflow at the moment something happens. Snapshots are not shown on the Dashboard or Analytics page. They are kept on the **Footage** page, where they are separated by snapshot name, by camera and by date. Figure 1 shows the path.

![How a Snapshot Reaches the Footage Page](/img/software/iriv-edgeai-studio/manual/d-info-snap.webp)

*Figure 1: How a Snapshot Reaches the Footage Page*

## Add an Image Snapshot node and give it a name

1. On the Workflow page, open **ACTIONS** > **Outputs** in the palette. Under **FOOTAGE**, drag **Image Snapshot** onto the canvas.
2. The window **Name this Image Snapshot** opens (Figure 2). Type the name (1), for example People Entering. This name becomes the page name in Footage.
3. Click **Add node** (2).

![Name This Image Snapshot](/img/software/iriv-edgeai-studio/manual/d-snap-name.webp)

*Figure 2: Name This Image Snapshot*

:::info Important

The name is what separates the photos. Use one Image Snapshot node, with its own name, for each kind of event you want to keep apart. Two nodes with the same name share one page.

:::

## Wire it to a decision

1. Find the node that gives the decision. In the People Counting system it is **If / Else if**, which has one output for a person coming in and one for a person going out (1 in Figure 3).
2. Drag a wire from that output dot to the input dot on the left of the Image Snapshot node (2).
3. For a second kind of event, add a second Image Snapshot node with another name, for example People Leaving, and wire it to the other output (3).

![Two Image Snapshot Nodes Wired to the Decisions](/img/software/iriv-edgeai-studio/manual/d-snap-wired.webp)

*Figure 3: Two Image Snapshot Nodes Wired to the Decisions*

:::note

An Image Snapshot fires on a decision: a Condition or a Compare wired in front of it, or a Formula wired straight in. It takes a photo whenever the answer is not zero.

:::

## Set when a photo is taken

1. Double-click the Image Snapshot node. Its settings open, as in Figure 4.
2. Set the fields, then click **Save** (7).

![Image Snapshot Properties](/img/software/iriv-edgeai-studio/manual/d-snap-props.webp)

*Figure 4: Image Snapshot Properties*

1. **Take a photo** - see the table below.
2. **Quiet gap that ends the episode (s)** - for Once per violation: how many seconds with no alert must pass before another photo may be taken. For Every N seconds this box is called **Interval (s)**.
3. **Tag with object ID** - prints the object ID in the corner of the photo and puts it in the file name.
4. **Crop the violation** - also saves a close-up of the objects that caused the event. The full photo is always kept.
5. **Image Snapshot Name** - the page name in Footage. Change it here at any time.
6. **Notice title**, **What was detected**, **Location** - text printed on the PDF notice made from a photo. Blank uses standard text.
7. **Save** - saves the node.

| Take a photo | What happens | Use it when |
|---|---|---|
| **Once per violation** | One photo for each episode. Another is taken only after the quiet gap. | The usual choice. It avoids many photos of the same event. |
| **Once per object** | One photo for each tracked object, by its object ID. | You want one photo of each person or vehicle. |
| **Every N seconds** | At most one photo per interval while the alert continues. | You want regular proof during a long event. |
| **Every alert** | One photo for every alert. | Rarely. A rule that fires on every picture saves a photo of every picture and fills the storage quickly. |

When the system has more than one camera, the node also has a **Camera** field: **Follow the rule** saves from the camera of the rule that fired, and a camera name always saves from that camera.

## Switch snapshot saving on

1. In the left menu, click **Camera Setup**.
2. Click **Snapshots** (1 in Figure 5). It turns green, and the message "Capture updated" appears. Green means photos may be saved. Blue means they are not saved.
3. For video clips, click **Clips** (2) in the same way.

![Snapshots and Clips Switches on the Camera Setup Page](/img/software/iriv-edgeai-studio/manual/d-snap-switch.webp)

*Figure 5: Snapshots and Clips Switches on the Camera Setup Page*

:::info Important

An Image Snapshot node saves nothing while the **Snapshots** switch is blue. The text on the node mentions "System Control"; the switch is on the Camera Setup page. The switch can be turned on only when the device has a second storage drive (NVMe), so that photos do not fill the system storage.

:::

## See the photos, separated by snapshot name

1. In the left menu, click **Footage**.
2. Click **All photos** (1 in Figure 6).
3. Each snapshot name is a button with the number of its photos, for example **People Entering (2)** and **People Leaving (2)** (2). Click a name to see only the photos of that Image Snapshot node.
4. Click the same name again to see all photos.

![Footage Page with One Button for Each Snapshot Name](/img/software/iriv-edgeai-studio/manual/d-footage.webp)

*Figure 6: Footage Page with One Button for Each Snapshot Name*

1. **All photos / All clips** - switch between photos and video clips. The number in brackets is how many there are.
2. **Snapshot name buttons** - one for each named Image Snapshot node.
3. **Date range** - the dates shown. The default is the last 7 days.
4. **View buttons** - thumbnails, or a table.
5. **Download all**, **Export evidence**, **Delete** - act on all photos shown, or on the ones you ticked.
6. **Photo** - click it to open it. The time it was taken is under it. Tick the box in its corner to select it.

## Separate the photos by camera

When the system has more than one camera, a row of camera buttons appears on the Footage page: **All**, then one button for each camera with the number of its photos.

1. On the Footage page, click the button of the camera you want. Only the photos from that camera are shown.
2. To narrow it further, also click a snapshot name. Now you see one kind of event from one camera.
3. Click **All** to see every camera again.

With one camera, the camera buttons are not shown, because every photo is from the same camera. You can still read the camera of each photo in the table view:

1. Click the table button beside the thumbnails button.
2. Read the **CAMERA** column (3 in Figure 7). Click a column heading, such as **CREATED** (2), to sort by it.

![Table View of One Snapshot Name](/img/software/iriv-edgeai-studio/manual/d-footage-table.webp)

*Figure 7: Table View of One Snapshot Name*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Snapshot name** | The selected page, here People Entering. |
| 2 | **CREATED** | The date and time of the photo. |
| 3 | **CAMERA** | The camera that took it. |
| 4 | **KIND** | Capture, alert or clip. |

:::note

In this version the Footage page can separate photos by snapshot name, camera and date. It cannot filter by object class. To separate by class, use one Image Snapshot node for each class, each with its own name, after a Class Filter for that class.

:::

## Video clips

A **Recording Clip** node works in the same way as an Image Snapshot node. It also gets a name and its own page under **All clips**.

| Setting | What it does |
|---|---|
| **Recording Clip Name** | The page name in Footage. |
| **Include before the moment (s, max 5)** | Seconds of video kept from before the event. Above 0, the camera keeps a short buffer in memory all the time. |
| **Include after the moment (s, max 5)** | Seconds of video kept after the event. |
| **Record** | Once per violation, Once per object, Every N seconds or Every alert, as for photos. |
| **Tag with object ID** | Prints the object ID on the clip and in its file name. |

:::warning Caution

Photos and clips use storage. They are kept for the period set under Settings > Data Retention (45 days by default), then deleted automatically. Switch **Snapshots** and **Clips** off on the Camera Setup page when you do not need them.

:::

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
