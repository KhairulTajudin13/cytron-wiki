---
title: "IRIV EdgeAI Studio"
sidebar_label: "IRIV EdgeAI Studio"
description: "IRIV EdgeAI Studio is the complimentary no-code software that comes with every IRIV EdgeAI CM5: connect a camera, connect the blocks, and get a live dashboard, analytics and data logging, all running locally on the device."
---

# IRIV EdgeAI Studio

**Build your own object detection system within 10 minutes. Drag. Connect. Detect.**

Every [IRIV EdgeAI CM5](../../products/iriv-edgeai-cm5/index.md) comes with IRIV EdgeAI Studio, complimentary no-code software. Connect a camera, connect the blocks, and get a live dashboard, analytics and data logging. Everything runs locally on the device, in a web browser, with no cloud connection or subscription.

:::note Runs on
IRIV EdgeAI Studio runs on the **IRIV EdgeAI CM5** (with its Hailo AI HAT+ and an NVMe drive). It is not for IRIV PiControl, IRIV IO Controller or IRIV SmartHub CM5.
:::

![IRIV EdgeAI Studio, an all-in-one AI vision platform](/img/software/iriv-edgeai-studio/image142.webp)

## How It Works

From camera to dashboard in four steps:

1. **Connect** - plug in a network, USB or GigE camera, or use a video file.
2. **Drag and drop** - connect blocks to say what to detect, where, and what to do about it.
3. **Dashboard** - watch live video, counts and zone status on one screen.
4. **Analytics** - detection events are recorded, charted and ready as a PDF report.

Each project is called a **system**. A system has an AI model, a camera with the zones or lines you draw on its picture, a workflow made of blocks, and a dashboard.

:::note
The blocks are called **nodes** inside the software and in the user manual pages. Both words mean the same thing.
:::

## What Is Included

| Part | What it does |
|---|---|
| Workflow builder | Drag-and-drop blocks, with a built-in step-by-step guide on every page. |
| Zones and lines | Draw Box, Circle and Polygon zones, or a Line for counting, on the camera picture. |
| Dashboard builder | Live video, number tiles, gauges, status cards, charts and tables. Drag to move and resize. |
| Analytics pages | Six chart types and five card types over any date range. Download the page as a PDF report, or a table card as a CSV file. |
| Footage | Snapshots and short clips saved when a trigger fires. |
| Database | Your own data tables, an SQL playground and CSV export. |
| Events log | Every event with its time, zone and camera. |
| Several systems on one device | Run more than one system side by side, each with auto-start. |
| Your own templates | Save any system as a template, export it to a file and import it on another device. |
| User roles | Engineer, Operator and Viewer accounts, with access set per system and per page. |
| Connections | MQTT, Modbus (TCP or RS485), Webhook / REST, Telegram and email, plus the digital inputs, digital outputs and buzzer of the IRIV. |

## Templates

Four templates come with IRIV EdgeAI Studio. Each one arrives with its workflow already wired and its dashboard already built.

| Template | What it does | Tutorial |
|---|---|---|
| People Counting | Counts people crossing a line and standing inside an area. | [People Counting](./tutorials/people-counting.md) |
| Restricted Zone | Alerts when someone enters an area that should stay clear. | [Restricted Zone](./tutorials/restricted-zone.md) |
| AI Smart Parking | Counts cars in and out of a lot and watches each parking bay. | [Smart Parking](./tutorials/smart-parking.md) |
| Object Classification | Tells six part types apart, with a count and a log for each. It comes with its own trained model. | No tutorial yet |

**Blank Canvas** is not a template. It opens an empty workflow so you can build your own system block by block. See [Create a System](./create-a-system.md).

:::note
The tutorials were written for an earlier version of the software, so some screens and names in them differ from version 1.0.16. The [AI Object Detection](./tutorials/object-detection.md) tutorial uses a template of that name, which is not in the list above.
:::

## Supported Cameras

Choose one input type for each setup.

| Input | How many | Resolution |
|---|---|---|
| Network (IP) camera | Up to 4 | Up to 720p |
| USB camera | 1 | Up to 2K |
| GigE camera | 1 | Up to 2K |
| Image or video file | - | For testing without a camera |

Cameras that need their own driver are not supported.

## Which Objects It Can Detect

- **Included:** the YOLOv8n and YOLOv8s models with the standard COCO class labels, such as people, vehicles and other common objects. The Object Classification template also comes with its own trained model for six part types.
- **Your own object:** to detect anything else, such as your own product, part, defect or safety gear, prepare your own `.hef` model and upload it with its `.json` file on the [AI Models](./ai-models.md) page.
- **Not included:** dataset collection, annotation, model training, fine-tuning and custom model development.

## What You Need

| Item | Notes |
|---|---|
| IRIV EdgeAI CM5 | With its Hailo AI HAT+ and an NVMe drive. |
| Camera | See [Supported Cameras](#supported-cameras) above. |
| Power supply | See [Getting Started with the IRIV EdgeAI CM5](../../products/iriv-edgeai-cm5/getting-started.md). |
| Computer with a browser | On the same network as the IRIV. |
| Ethernet cable (optional) | To join your local network instead of using the Wi-Fi hotspot of the device. |

## Limits

- One IRIV runs up to **4 systems, 4 AI processes and 4 cameras** at the same time when using IP cameras, subject to the available resources of the device. The capacity monitor at the top of every page shows the counts.
- USB and GigE cameras place more load on the CPU, which can limit the number of cameras or systems that can run together.
- With **High Resolution** off, a camera runs at 640×480, the working size of the AI, which is enough for most detection. Switching it on gives more image detail but more processing load.

## Words You Will See

| Word | Meaning |
|---|---|
| System | One AI vision project: camera, AI model, workflow and dashboard. |
| Template | A ready-made system you can start from, for example People Counting. |
| Block / Node | One step in a workflow. "Node" is the name used inside the software. |
| Workflow | The chain of blocks that decides what happens with each detection. |
| Model (.hef) | The AI that recognises objects. A `.hef` file is a model compiled for the Hailo AI chip. |
| Class | A type of object the model knows, for example person or car. |
| Zone / Line | An area or line you draw on the camera picture to count or watch. |
| NPU / Hailo | The AI chip inside the IRIV that runs the model fast. |
| RTSP | The video stream address used by IP (network) cameras. |

## Where to Start

1. **New to the software?** Start with [Connect and Sign In](./connect-and-sign-in.md), then [Create a System](./create-a-system.md).
2. **Want a ready-made project?** Pick one of the [templates](#templates) above.
3. **Looking for one screen or setting?** Use the user manual pages:

| Page | Covers |
|---|---|
| [Connect and Sign In](./connect-and-sign-in.md) | Hotspot, Ethernet or Wi-Fi, the browser warning, master account, password reset |
| [Main Screen and Updates](./main-screen-and-updates.md) | Home page, capacity monitor, notifications, account menu, My Templates, software update |
| [Create a System](./create-a-system.md) | Explore a template, name the system, the system card, the setup guide |
| [AI Models](./ai-models.md) | Included YOLOv8 models, detection settings, object tracking, custom .hef models |
| [Camera Setup and Zones](./camera-setup.md) | Adding a camera, drawing zones and lines, zone settings, snapshots and clips |
| [Workflow and Nodes](./workflow.md) | The canvas, the node list, the debug panel, the People Counting example |
| [System Control and Dashboard](./run-and-dashboard.md) | Starting and stopping systems, the Dashboard and its builder, Live Preview |
| [Analytics and Footage](./analytics-and-footage.md) | Charts over a date range, customising the page, captured photos and clips |
| [Events Log and System Log](./logs.md) | Alerts, violations and what the device has been doing |
| [Dashboard and Analytics](./dashboard-and-analytics/index.md) | Step-by-step guide: cards and charts from the Workflow to the page, every chart type, colours, new Analytics pages, snapshots by name and camera |
| [Node Reference](./node-reference/index.md) | Every Workflow node with its inputs, outputs and settings |
| [Database and Dataset](./database-and-dataset.md) | Tables, SQL Playground, dataset capture for training |
| [Performance](./performance.md) | CPU, RAM, storage, temperatures, NPU load, FPS |
| [Device Health and Hardware](./device-health-and-hardware.md) | The About page health cards and the Live Hardware Guide |
| [Settings](./settings/accounts.md) | Accounts, data retention, Board I/O, front panel, network, HTTPS, email, Telegram, MQTT |
| [Troubleshooting](./troubleshooting.md) | Common problems and fixes |

## Related Pages

- [IRIV EdgeAI CM5 AI Quick Start](../../products/iriv-edgeai-cm5/ai-quickstart.md): check the Hailo accelerator from the command line.
- [IRIV EdgeAI CM5 I/O Reference](../../products/iriv-edgeai-cm5/io-reference.md): wiring for the terminals IRIV EdgeAI Studio can drive.
- [IRIV EdgeAI Safety Box Kit](../../kits/iriv-edgeai-safety-box-kit.md) and [IRIV EdgeAI Industry 4.0 Vision Training](../../kits/iriv-edgeai-vision-training.md).

---

**Sources:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron, and the IRIV EdgeAI Studio product page text. Checked against IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
