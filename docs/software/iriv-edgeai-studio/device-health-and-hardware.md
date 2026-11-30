---
title: "IRIV EdgeAI Studio Device Health and Hardware"
sidebar_label: "Device Health and Hardware"
sidebar_position: 12
description: "Check the health of the IRIV EdgeAI CM5, the Hailo accelerator and each loaded model from the About page, and use the Live Hardware Guide."
---

# Device Health and Hardware

Open the account menu and click **About** to check the device, the Hailo accelerator and each model.

## Check System Health and Performance

The numbered cards in Figure 7 in [Main Screen and Updates](./main-screen-and-updates.md) show the health of the device.

| Card | What it shows |
|---|---|
| **This board** | The device name, number of CPU cores and load, then **CPU**, **Memory**, **CPU temperature**, **Storage 1 · eMMC** and **Storage 2 · NVMe** usage. |
| **AI accelerator** | The Hailo firmware version and state (for example Idle), then **Hailo HAT** (architecture, for example HAILO8L), **NPU load (estimate)**, **Inference speed** (FPS across all pipelines), **NPU temperature** and **Running pipelines**. |
| **Loaded networks** | The model of every running system and what it is achieving right now. It shows **No model is running** until a system’s detection is running. |

If your model is listed with a steady FPS and the CPU load stays low, the Hailo NPU is handling the AI work correctly.

## Live Hardware Guide

Scroll down the About page to the **IRIV Edge AI CM5** card. It shows every connector of the device and what it is doing right now.

![Live Hardware Guide on the About Page](/img/software/iriv-edgeai-studio/manual/about-2.webp)

*Figure 1: Live Hardware Guide on the About Page*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Summary** | How many connections are active, cannot be read, or quiet. |
| 2 | **Printable guide** | Opens a version of the guide that can be printed. |
| 3 | **Device pictures** | The front, left and right of the device. Click a connector to select it. |
| 4 | **Selected connector** | What the connector is, and its state right now, for example the address of ETH1. |
| 5 | **Connector list** | Grouped as Front (User button, RS485, DI0, DI1, DO0, DO1, L0, L1, ETH0, ETH1), Left (WiFi antenna), Right (USB 3.0 upper and lower) and Inside (Buzzer), each with its live state. |
| 6 | **Inside the box** | Opens the block diagram and board layout. |

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
