---
title: "IRIV EdgeAI Studio Email, Telegram and MQTT"
sidebar_label: "Email, Telegram and MQTT"
sidebar_position: 5
description: "Set up IRIV EdgeAI Studio email mailboxes, Telegram bots and the built-in MQTT broker, including login and who can connect."
---

# Email, Telegram and MQTT

## MQTT Broker

The device has its own MQTT broker for the Workflow MQTT nodes and for other machines on the network. Go to Settings > MQTT Broker.

![MQTT Broker: Status, Login and Ports](/img/software/iriv-edgeai-studio/manual/set-mqtt-1.webp)

*Figure 1: MQTT Broker: Status, Login and Ports*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Broker Status** | Whether the broker is running, its port and who can connect, and the addresses other devices can reach it at, each with a **Copy** button. |
| 2 | **Require a username and password to connect** | Tick it to protect the broker. |
| 3 | **Authentication Disabled** | Appears while devices can connect without a login. |
| 4 | **Username and Password** | What other devices must log in with. The password is 8 to 128 characters. |
| 5 | **MQTT Port and WebSocket Port** | The MQTT port is 1883 by default. The WebSocket port is for browser clients; leave it blank to turn it off. |

![MQTT Broker: Who Can Connect](/img/software/iriv-edgeai-studio/manual/set-mqtt-2.webp)

*Figure 2: MQTT Broker: Who Can Connect*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Who Can Connect** | **This Device Only** accepts only applications running on this device. **Devices on the Network** lets other devices connect. |
| 2 | **Warning: Unprotected MQTT Access** | Appears when any device on the network can connect without a password. |
| 3 | **Reset / Apply** | **Apply** saves the settings and restarts the broker, so connected clients must reconnect. **Reset** undoes your changes. |

:::warning Caution

An open broker with no password lets anyone on the network read every message and publish to any topic, including ones that machines act on. Set a username and password unless the network is fully trusted and isolated.

:::

## Email and Telegram

### Email

Go to Settings > Email and click **Add Email Account**. The account is set up once here and chosen by name wherever email is sent: in a Workflow Email node, or to email footage from the Footage page.

:::info Important

No email can be sent until an email account (SMTP) is saved on this page. Set up the email account first, then switch Email on in Settings > System. This applies to the Workflow Email node, to emailing footage from the Footage page, and to password reset links.

:::

![Add Email Account](/img/software/iriv-edgeai-studio/manual/set-email.webp)

*Figure 3: Add Email Account*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Using Gmail?** | Gmail needs an App Password, not your normal password (Google Account > Security > 2-Step Verification > App passwords). |
| 2 | **Account Name** | The name you pick in the Workflow, for example Line Alerts. If blank, the sending address is used. |
| 3 | **Sending Email Address** | The address recipients see as the sender. |
| 4 | **App Password** | The app password created in the security settings of your email account. |
| 5 | **Outgoing Mail Server (SMTP)** | Smtp.gmail.com for Gmail. |
| 6 | **SMTP Port** | 587 (STARTTLS). A port that expects SSL from the start, such as 465, will not work. |
| 7 | **Save Email Account** | Saves the account. |

:::note

Set up this email account first. No email can be sent without it. Then switch Email on in Settings > System.

:::

### Telegram

First create a bot with @BotFather in Telegram to get its token. Then go to Settings > Telegram and click **Add Telegram Bot**.

![Add Telegram Bot](/img/software/iriv-edgeai-studio/manual/set-telegram.webp)

*Figure 4: Add Telegram Bot*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **How to create a Telegram bot** | The steps to create the bot and add it to your chat or group. |
| 2 | **Bot Name** | The name of the bot on this device. |
| 3 | **Assigned System** | The system that uses this bot. Each system uses one bot and each bot serves one system. |
| 4 | **Test Chat ID (optional)** | The chat where test messages are sent. A workflow Telegram step that does not name its own chat also sends here. |
| 5 | **Allowed Email Addresses** | One address per line. Only these people can use the bot’s commands; each sends /start to the bot and then their address. Only add people you know and trust. |

Scroll down for the **Welcome Message (optional)**, which is the reply to /start, and the **Telegram Bot Token** from @BotFather. Keep the token private. Click **Save Telegram Bot** to finish.

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
