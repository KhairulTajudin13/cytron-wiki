---
title: "IRIV EdgeAI Studio Camera Setup and Zones"
sidebar_label: "Camera Setup and Zones"
sidebar_position: 5
description: "Add USB, RTSP/IP, GigE or video sources in IRIV EdgeAI Studio, set resolution and box display, and draw zones and counting lines."
---

# Camera Setup and Zones

Go to AI Configuration > Camera Setup. Connect your camera here, and draw the zones your workflow watches on the same page.

![Camera Setup Page](/img/software/iriv-edgeai-studio/manual/camera-page.webp)

*Figure 1: Camera Setup Page*

The Camera Setup page consists of several sections that you should be familiar with.

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Top buttons** | **Undo / Redo**, **Discard** (drops unsaved changes), **Save all** (saves the cameras, zones and lines) and **Workflow** (goes to the next page). |
| 2 | **Status strip** | **Live View** (Live or Stopped), the model in use, **Camera Setting**, and the **Snapshots** and **Clips** switches. |
| 3 | **Drawing toolbar** | The Status button, then **Box**, **Circle**, **Polygon** and **Line**. |
| 4 | **Start / Stop** | Starts or stops AI detection. The picture stays black until detection runs. |
| 5 | **Live video** | The camera picture. Each detection has a box, ID, class and confidence, for example #55 person 88%. |
| 6 | **Cameras** | Every camera on this system, with its status. |
| 7 | **+ Add camera** | Adds a camera. The count below, for example 1 out of 4, shows the camera slots in use. |
| 8 | **Zones** | Every zone and line drawn on the picture, with its kind (area or line) and a tick box to switch it on or off. |

![Camera Row Buttons](/img/software/iriv-edgeai-studio/manual/camera-row.webp)

*Figure 2: Camera Row Buttons*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **On / Off** | Switches the camera on or off. |
| 2 | **Settings** | Opens the camera settings. |
| 3 | **Remove** | Removes the camera from the system. |

:::warning

Zones belong to their camera. Removing the camera removes its zones and breaks the workflow nodes that use them.

:::

## Adding a camera {#add-a-camera}

Click **+ Add camera**. The **Add a camera** window opens. First pick the kind of device with the tabs at the top: **USB**, **RTSP / IP**, **GigE** or **Video / Image**.

![Add a Camera: USB](/img/software/iriv-edgeai-studio/manual/addcam-usb.webp)

*Figure 3: Add a Camera: USB*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Source tabs** | USB, RTSP / IP, GigE or Video / Image. |
| 2 | **Select a camera** | Open the list and choose your USB camera. |
| 3 | **Rescan** | Click it after plugging a camera in if none is listed. |
| 4 | **High Resolution** | Gives more image detail but more processing load. Left off, the camera runs at 640×480, the AI’s working size, which is enough for most detection. |
| 5 | **Check Camera Capabilities** | Lists the resolutions and frame rates this camera supports. |
| 6 | **Detection Box Display** | How the detection boxes are drawn (see below). |

![Add a Camera: RTSP / IP](/img/software/iriv-edgeai-studio/manual/addcam-rtsp.webp)

*Figure 4: Add a Camera: RTSP / IP*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **RTSP / IP** | Select this tab for a network camera. |
| 2 | **Scan list** | Choose a camera found on the network, or type its address below. |
| 3 | **Camera IP Address or Stream URL** | Enter the camera’s IP address, or a full URL such as rtsp://192.168.1.68:554/stream1, which is used as-is. |
| 4 | **Login Credentials (optional)** | Username, password and port (554 by default); only needed if the camera requires them. |
| 5 | **Video Stream** | The stream used for detection. Presets are provided for TP-Link / Tapo, Hikvision / Hilook and Dahua / Amcrest, each with a main stream and a lighter sub-stream. **Reset** clears the choice. |
| 6 | **Stream path** | Filled in from the preset. If your camera is not listed, choose **Custom** and type its stream path. |

For a **GigE** camera, the device looks for GigE Vision cameras on the network by itself. Choose the camera, then set **Exposure** and **Gain** (Auto, Auto once or Manual) and **Sensor binning** (Off, 2×2 or 4×4).

![Add a Camera: Video / Image](/img/software/iriv-edgeai-studio/manual/addcam-video.webp)

*Figure 5: Add a Camera: Video / Image*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Video / Image** | Select this tab to run detection on a recorded video or an image, exactly as it runs on a camera. |
| 2 | **File list** | Choose a file already on the device, such as the test video of the template. |
| 3 | **Refresh** | Reloads the file list. |
| 4 | **Upload** | Drag a video or image here, or click to choose one. Uploaded files appear in the list above. |
| 5 | **Show** | Plays the chosen file. |

Scroll down in the window to finish.

![Add a Camera: Quality, Box Display and Buttons](/img/software/iriv-edgeai-studio/manual/addcam-bottom.webp)

*Figure 6: Add a Camera: Quality, Box Display and Buttons*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **High Resolution** | Switch on for more image detail. |
| 2 | **Check Camera Capabilities** | Lists what the camera supports. |
| 3 | **Draw boxes in the browser** | Standard accuracy and low CPU usage; boxes may appear slightly delayed during fast movement. |
| 4 | **Video Visibility** | **Show video only when an object is detected** hides the live video until something is detected. It needs boxes drawn in the browser; click **Switch to Draw Boxes in the Browser** if the system embeds them. |
| 5 | **Embed boxes in the video** | High accuracy, may impact CPU usage; boxes appear in the video itself and stay visible in other video players. |
| 6 | **Preview Snapshot** | Grabs a still picture to check the camera first. |
| 7 | **Cancel** | Closes the window without adding. |
| 8 | **Add camera** | Adds the camera to the system. |

:::note

Snapshots and recorded clips keep their boxes whichever box display is chosen.

:::

After adding, switch the camera on with the toggle on its row. Its status changes to **Live** once the picture is working. Click **Camera Setting** (or the settings button on the camera row) to open the same form again and edit the camera.

## Drawing zones and lines

With the picture showing, choose a drawing tool above it and draw on the picture.

![Status Strip and Drawing Toolbar](/img/software/iriv-edgeai-studio/manual/camera-toolbar.webp)

*Figure 7: Status Strip and Drawing Toolbar*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Live View** | Shows Live while detection is running and Stopped when it is not. |
| 2 | **Model** | The detector and model the camera is running, for example hailo · yolov8s. |
| 3 | **Camera Setting** | Reopens the camera settings. |
| 4 | **Snapshots / Clips** | Switches that allow this system to save snapshots and video clips. |
| 5 | **Status button** | Choose what is written on the picture: the Model, the Camera, the Hailo FPS and the Camera FPS. |
| 6 | **Box, Circle, Polygon, Line** | Draw an area, or a line to count crossings. |
| 7 | **Stop / Start** | Stops or starts AI detection. |
| 8 | **Counting line** | A line drawn on the picture; the arrow shows the “in” direction. |
| 9 | **FPS** | The Hailo (AI) and camera frame rates. |

1. Click **Line** in the drawing toolbar.
2. Draw the line across the doorway or walkway. The arrow shows the “in” direction.
3. Check the **Zones** panel: the line is listed with the kind **line**. Make sure it is ticked on.
4. Click **Save all** to save your zones and lines.

:::note

Each zone you keep is listed with its camera and its kind (area or line). Counters and alerts on the Workflow use these zones.

:::

## Zone and line settings {#zone-settings}

Click a zone or line in the **Zones** panel to open its settings. The selected line shows a handle at each end on the picture; drag a handle to move that end.

![Selected Line on the Picture](/img/software/iriv-edgeai-studio/manual/x-zone-line.webp)

*Figure 8: Selected Line on the Picture*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Line** | The selected line, with a handle at each end and an arrow that points at the IN side. |

![Line Settings](/img/software/iriv-edgeai-studio/manual/x-zone-settings.webp)

*Figure 9: Line Settings*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Zone colour** | The colour of the zone on the picture. |
| 2 | **Name** | The name of the zone, for example Line 1. The badge beside it shows the kind: line or area. |
| 3 | **Detected when** | Which part of the object must reach the line: **feet at the line** (default), **middle point at the line** or **box touches the line**. |
| 4 | **Line type** | **Normal line** counts every crossing. **Line with face** counts in one way and out the other. |
| 5 | **Flip direction** | Swaps which side counts as IN. |
| 6 | **Crossing threshold** | How far past the line an object must move before it counts as having crossed, as a percentage of the picture width. Raise it if one person hovering on the line is counted in and out; lower it if short steps over the line are missed. |
| 7 | **enabled** | Untick to switch the zone off without deleting it. |
| 8 | **Save / Duplicate / Delete** | Save the changes to this zone, make a copy of it, or remove it. |
| 9 | **Variable name** | The name of the zone inside the system, with a copy button. |
| 10 | **Workflow nodes** | How many workflow nodes use this zone. |

:::note

Two frames on the far side of the line are always required before a crossing is counted.

:::

## Snapshots, clips and the status box

**Snapshots** and **Clips** in the status strip are switches. They decide whether this system is allowed to save snapshots and video clips. Hover a button to read its state, for example “Snapshots are NOT saved - click to allow”. After a change, a message confirms that the capture setting was updated; the app applies it within a few seconds.

Click the **Status** button (three lines) beside the drawing tools to choose what is written on the camera picture.

![Status Box](/img/software/iriv-edgeai-studio/manual/x-statusbox.webp)

*Figure 10: Status Box*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Status button** | Opens the status box. |
| 2 | **Status box** | Click **Model**, **Camera**, **Hailo FPS** or **Camera FPS** to show or hide each item on the picture. A green item is shown. |

## Camera Setup buttons and shortcuts

| Button | What it does |
|---|---|
| **Undo / Redo** | Ctrl+Z / Ctrl+Shift+Z. |
| **Discard** | Drops every unsaved change. |
| **Save all** | Saves every zone (Ctrl+S). |
| **Model chip** | Shows the detector and model. Change it on the AI Models page. |
| **Camera Setting** | Opens the settings of the selected camera: its source, brightness, exposure and whatever else the camera offers. |
| **Camera switch** | Active: the camera runs when detection starts. Click to deactivate it; its settings are kept. |
| **Remove (×)** | Removes the camera from the system. |

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
