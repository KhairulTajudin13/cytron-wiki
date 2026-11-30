---
title: "IRIV EdgeAI Studio AI Models"
sidebar_label: "AI Models"
sidebar_position: 4
description: "Choose the built-in YOLOv8 models or upload your own Hailo .hef model in IRIV EdgeAI Studio, and set confidence and classes to keep."
---

# AI Models

Go to AI Configuration > AI Models. Nothing can be detected until a model is in use.

![AI Models Page](/img/software/iriv-edgeai-studio/manual/models-page.webp)

*Figure 1: AI Models Page*

The AI Models page consists of several sections that you should be familiar with.

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Default Model** | The built-in models. The badge shows which one is running, for example running yolov8s. |
| 2 | **+ Add a model** | Fills in a default detector for you. |
| 3 | **Model card** | Shows the model name, its tags (built-in, hailo8l, .hef on this box) and a short description. |
| 4 | **Add onto this system / Only this** | **Add onto this system** runs this model as well as the current one. **Only this** stops the others and runs only this model. |
| 5 | **Active model** | The model in use shows **Active**, and its button changes to **In use · click to stop**. |
| 6 | **Details arrow** | Opens the Detection settings of the model. |
| 7 | **Custom Models** | Your own trained models. A model is a .hef + .json pair with one name. |
| 8 | **+ Upload a model** | Uploads the pair from your computer. You can also copy the pair into /mnt/nvme/model on the board, then click the reload icon. |
| 9 | **Advanced** | Opens the object tracking settings. |
| 10 | **Camera Setup** | Goes to the next page. |
| 11 | **Page guide** | The AI Models guide, shown here minimised. |
| 12 | **Setup guide** | Shows Step 1 of 6 and the **Next: Camera Setup** button. |

| Built-in model | Use |
|---|---|
| **yolov8n** | YOLOv8-nano, 80 COCO classes. Fastest; best for the Hailo-8L or four or more camera streams. |
| **yolov8s** | YOLOv8-small, 80 COCO classes. A good balance of speed and accuracy for most setups. |

## Detection settings

Click the arrow at the bottom of the model card to open its Detection settings.

![Detection Settings of a Model](/img/software/iriv-edgeai-studio/manual/models-settings.webp)

*Figure 2: Detection Settings of a Model*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **In use · click to stop** | Switches this model off. |
| 2 | **Minimum confidence** | How sure the model must be before it reports something (for example 0.45). Lower it to catch more objects; raise it to ignore weak guesses. It is checked on the accelerator, so raising it costs nothing. |
| 3 | **Kept classes** | The classes you keep appear as tags; click × on a tag to remove it. |
| 4 | **Search classes** | Find a class in a long list. |
| 5 | **Class list** | Tick what you want to detect. For people counting, tick only person. Anything left unticked is ignored everywhere in the Workflow. |
| 6 | **Class count** | How many classes are kept, for example 1 of 80 classes kept. |
| 7 | **Clear classes** | Unticks them all. |
| 8 | **Save settings** | Saves the confidence and classes. It is available once you have changed something. |

:::note

Classes can only be added or removed while AI detection is stopped. Stop it on the Camera Setup page or the Dashboard, change the classes, save, then start it again.

:::

## Advanced - object tracking

:::note

The advice on when to raise or lower each tracking setting describes how this kind of tracker normally behaves. It has not been tested on every scene. Change one setting at a time and check the result on your own camera.

:::

Click **Advanced** to change how the tracker decides that two boxes on consecutive frames are the same object. The defaults suit most systems.

![Advanced Object Tracking Settings](/img/software/iriv-edgeai-studio/manual/models-advanced.webp)

*Figure 3: Advanced Object Tracking Settings*

| No. | Setting | Range | Default |
|---|---|---|---|
| 1 | KALMAN_DIST_THR | 0.05 to 1 | 0.8 |
| 2 | IOU_THR | 0.05 to 0.98 | 0.9 |
| 3 | INIT_IOU_THR | 0.05 to 0.98 | 0.7 |
| 4 | KEEP_NEW_FRAMES | 1 to 30 | 2 |
| 5 | KEEP_TRACKED_FRAMES | 1 to 300 | 15 |
| 6 | KEEP_LOST_FRAMES | 0 to 300 | 2 |

Tracking gives every detected object an ID number and keeps that ID while the object moves from frame to frame. Every count that follows an object over time depends on this ID: unique visitors, line crossings, dwell time, travel time and cycle time. A wrong value here does not show an error. The numbers still look reasonable, but they are wrong. Leave the defaults unless you see one of the problems listed below.

### What each setting does

The three **_THR** settings are match tolerances: a higher value is more permissive, so boxes are matched to an existing ID more easily. The three **KEEP_** settings are counted in frames. For example, when the system runs at 15 frames per second, 15 frames is about one second.

| No. | Setting | What it does | What happens when you change it |
|---|---|---|---|
| 1 | **KALMAN_DIST_THR** | How far an object may move between two frames and still keep its ID, when its old and new boxes no longer overlap. | **Higher:** fast objects keep their ID, but in a crowd an ID can jump to a neighbour.<br />**Lower:** safer in a crowd, but a fast object gets a new ID and may be counted again. |
| 2 | **IOU_THR** | How loosely a box may overlap a confirmed object (one that already has an ID) and still be matched to it. | **Higher:** an object keeps its ID even when its box shifts a lot, but two objects passing close together can swap IDs.<br />**Lower:** fewer swapped IDs, but an object can lose its ID more easily. |
| 3 | **INIT_IOU_THR** | The same tolerance, used only while an object is still new and has no ID yet. It is stricter than IOU_THR on purpose, so a false detection must keep matching tightly before it earns an ID. | **Higher:** new objects get an ID more easily, and so do false detections.<br />**Lower:** false detections rarely get an ID, but a fast object may be confirmed late. |
| 4 | **KEEP_NEW_FRAMES** | How many frames a new object must be seen before it is confirmed and given an ID. A detection that flickers for one frame never gets an ID. | **Higher:** flicker cannot inflate the counts, but each object gets its ID a few frames later.<br />**Lower:** objects are confirmed sooner, but flicker can be counted. |
| 5 | **KEEP_TRACKED_FRAMES** | How many frames a confirmed object is kept when the detector stops seeing it, for example when it is briefly hidden. | **Higher:** the object keeps its ID through longer gaps, but an old ID can stay behind and be given to a different object in the same place.<br />**Lower:** IDs are released quickly, but a short gap creates a new ID and a second count. |
| 6 | **KEEP_LOST_FRAMES** | Extra frames the object is kept in the lost state after setting 5 runs out. After that the object is gone for good, and anything that comes back counts as new. | **Higher:** a returning object is still treated as the same one for longer.<br />**Lower:** a returning object is counted as new sooner. |

### When to change a setting

| Problem you see | Change this |
|---|---|
| A fast object, such as a vehicle, gets a new ID every few frames and is counted more than once. | Raise **KALMAN_DIST_THR**. If it is already at 1, lower **KEEP_NEW_FRAMES** to 1. |
| In a crowd, an ID jumps from one person to the person beside them. | Lower **KALMAN_DIST_THR**. |
| Two objects pass close to each other and swap IDs. | Lower **IOU_THR**. |
| False detections that appear for a moment (reflections, shadows) are counted. | Raise **KEEP_NEW_FRAMES**, or lower **INIT_IOU_THR**. |
| An object crosses the counting line before it gets an ID, so it is not counted. | Lower **KEEP_NEW_FRAMES**. |
| An object is hidden for a moment, for example behind a pillar, comes back with a new ID and is counted twice. | Raise **KEEP_TRACKED_FRAMES**. Raise **KEEP_LOST_FRAMES** too if the gap is long. |
| A person leaves, a different person enters at the same place and takes the old ID, so the second person is not counted. | Lower **KEEP_TRACKED_FRAMES** and **KEEP_LOST_FRAMES**. |

### How to change a setting

1. Start AI detection and open the Camera Setup page or the Dashboard in a second browser tab, so you can watch the ID numbers on the live video.
2. On the AI Models page, click **Advanced**.
3. Click the **i** beside a setting to read what it does.
4. Drag the slider, or type a value in the box beside it. The allowed range and the default are shown under each setting.
5. Change one setting only, then click **Save** (8). Save is available only after a value has changed.
6. Watch the live video for a minute or two and check that the problem is gone and the counts are correct.
7. If the result is worse, open **Advanced** again and click **Reset to defaults** (7), then **Save**.

### What happens when you save

1. The message **Tracking updated** appears, and the new values are applied within a few seconds.
2. AI detection does not stop or restart.
3. Objects that are on screen keep their IDs, so counts in progress are not reset.
4. Only new tracking decisions use the new values. Counts and events that were already recorded are not changed.
5. The values are saved for this system only. Other systems on the device keep their own values.
6. **Cancel** or the **x** closes the window without changing anything.

:::warning Caution

Change one setting at a time and watch the live video after each change. If several settings are changed together, it is not possible to tell which one caused a wrong count.

:::

## Custom models

The built-in models detect the 80 standard COCO classes. To detect a custom object, prepare your own .hef model and its .json file, then upload the pair under **Custom Models**. The model appears as a card with its size, type and number of classes, and is used in the same way as a built-in model.

![Custom Objects Need Your Own .hef Model](/img/software/iriv-edgeai-studio/manual/info-custom.webp)

*Figure 4: Custom Objects Need Your Own .hef Model*

:::note

IRIV EdgeAI Studio runs models; it does not train them. Dataset annotation, training and conversion to .hef are done outside the software.

:::

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
