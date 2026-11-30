---
title: "IRIV EdgeAI Studio Connect and Sign In"
sidebar_label: "Connect and Sign In"
sidebar_position: 1
description: "Connect a computer to the IRIV EdgeAI CM5 by hotspot, Ethernet or Wi-Fi, open IRIV EdgeAI Studio in a browser, create the master account and reset a forgotten password."
---

# Connect and Sign In

## Power Up the IRIV EdgeAI

Power on the IRIV EdgeAI CM5. If this is your first time setting up the device, refer to the [Getting Started with IRIV EdgeAI CM5](https://my.cytron.io/tutorial/getting-started-with-iriv-edgeai-cm5) tutorial for guidance.

When the software is ready, the OLED display on the front panel shows the Identity screen. Press the **USER** button to step through the other screens.

![Identity Screen on the OLED Display](/img/software/iriv-edgeai-studio/manual/oled-identity.webp)

*Figure 1: Identity Screen on the OLED Display*

## Connect Computer to the IRIV

IRIV EdgeAI Studio runs as a **server on the device** and can **only** be opened from another computer **on the same network**. If you are setting up the device for the first time, follow **Option A** below.

### Option A: Connect via Hotspot (Access Point Mode, Default)

1. Press the **USER** button repeatedly until the OLED display shows the **ACCESS DASHBOARD** screen with **1. Connect WiFi AP**.
2. On your computer, open the Wi-Fi settings and connect to the network name (SSID) shown on the OLED display.
3. Enter the Wi-Fi password shown on the OLED display.

![Access Dashboard in Access Point Mode](/img/software/iriv-edgeai-studio/manual/oled-ap.webp)

*Figure 2: Access Dashboard in Access Point Mode*

4. Press the **USER** button again until the **IP ADDRESSES** screen appears. If the address shown for wlan0 is **10.42.0.1**, the device is in Hotspot (Access Point) mode.

![Hotspot IP Address](/img/software/iriv-edgeai-studio/manual/oled-hotspot-ip.webp)

*Figure 3: Hotspot IP Address*

:::note

Change the default hotspot password later in Settings > Network.

:::

### Option B: Ethernet Connection

1. Connect the IRIV EdgeAI to your router or switch with an Ethernet cable. Press the **USER** button repeatedly until the **IP ADDRESSES** screen appears.
2. Read the IP address listed under **eth0** or **eth1**, depending on which Ethernet port is connected.

![Ethernet IP Address](/img/software/iriv-edgeai-studio/manual/oled-eth-ip.webp)

*Figure 4: Ethernet IP Address*

### Option C: Wi-Fi Connection

1. Join the device to your site Wi-Fi first in Settings > Network > Wi-Fi Connection (see [Network](./settings/network.md)).
2. Press the **USER** button repeatedly until the **IP ADDRESSES** screen appears.
3. Read the address shown for **wlan0**. If it is different from **10.42.0.1**, the device is in Wi-Fi mode.

### Device Address

The **ACCESS DASHBOARD** screen with **2. Open this url** shows the device name. You can type this name in the browser instead of the IP address, for example https://iriv-edgeai-studio.local/.

![Device Address on the OLED Display](/img/software/iriv-edgeai-studio/manual/oled-url.webp)

*Figure 5: Device Address on the OLED Display*

## Open IRIV EdgeAI Studio and Sign In

Open a web browser on your computer and enter the following address in the address bar:

```text
https://<IRIV-IP-address>/
```

Replace \<IRIV-IP-address> with the IP address shown on the OLED **IP ADDRESSES** screen, for example https://192.168.1.153/. The connection is encrypted (HTTPS), and pages opened over HTTP are sent to the HTTPS address automatically.

### 1. Handle the browser security warning

When you first open IRIV EdgeAI Studio, your browser may show a **“Your connection is not private”** warning. This happens because the device uses its own security certificate, which your browser does not trust yet.

1. Check that the address in the address bar is the IP address of your IRIV EdgeAI.
2. Click **Advanced** on the warning page.
3. Click **Proceed to \<IRIV-IP-address> (unsafe)** to continue to the sign-in page.

:::note

Proceed only if you have confirmed that the IP address belongs to your IRIV EdgeAI device.

:::

### 2. Create the master account (first use only)

On first use no account exists yet, so the device asks you to set up the master account.

1. **Username** - one word: letters, digits and underscores.
2. **Password** and **Confirm password** - at least 8 characters.
3. **Recovery email** - optional; used to send a reset link if the password is forgotten.
4. **Set up password** - click it to create the master account.

:::note

Choose a secure password and keep it safe.

:::

### 3. Sign in

When the sign-in page appears, enter your account details.

![IRIV EdgeAI Studio Sign-In Page](/img/software/iriv-edgeai-studio/manual/login.webp)

*Figure 6: IRIV EdgeAI Studio Sign-In Page*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Username** | Enter your account username. |
| 2 | **Password** | Enter your password. Click the eye icon to show or hide it. |
| 3 | **Sign in** | Click to sign in and open the Home page. |
| 4 | **Forgot password?** | Opens the Reset password page. |

The icon at the top right of the page switches between the light and dark themes.

### 4. Forgot the master password {#forgot-the-master-password}

Click **Forgot password?** on the sign-in page, then choose the **At the box (master)** tab. No email is needed for this method.

![Reset the Master Password at the Device](/img/software/iriv-edgeai-studio/manual/forgot-box.webp)

*Figure 7: Reset the Master Password at the Device*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **At the box (master)** | Select this tab. |
| 2 | **Code on the screen** | On the IRIV device, press and hold the **USER** button for 5 seconds. A 6-digit code appears on the OLED display and stays valid for **10 minutes**. Type it here. |
| 3 | **New master password** | At least 8 characters. |
| 4 | **Repeat new password** | Type the new password again. |
| 5 | **Set master password** | Click to complete the reset. |
| 6 | **Back to sign in** | Returns to the sign-in page. |

Other accounts, and a master account that has a recovery email, can use the **By email** tab instead.

![Reset a Password by Email](/img/software/iriv-edgeai-studio/manual/forgot-email.webp)

*Figure 8: Reset a Password by Email*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **By email** | Select this tab. |
| 2 | **Email** | Type the email address on your account. |
| 3 | **Send reset link** | Sends a link to choose a new password. An administrator may need to approve the request first. |

:::note

Reset by email works only after an email account (SMTP) is set up in Settings > Email and Email is then switched on in Settings > System.

:::

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
