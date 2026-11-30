---
title: "IRIV EdgeAI Studio Network"
sidebar_label: "Network"
sidebar_position: 4
description: "IRIV EdgeAI Studio network settings: Wi-Fi and hotspot, fixed IP on Ethernet, dashboard port, device name (.local) and HTTPS certificates."
---

# Network

Go to Settings > Network to connect the device to your network, set its addresses and name, and see its secure addresses.

:::note

Changing network settings may disconnect your current session. If possible, set up the network through a wired Ethernet connection.

:::

![Network: Wi-Fi Connection and Device Hotspot](/img/software/iriv-edgeai-studio/manual/set-network-1.webp)

*Figure 1: Network: Wi-Fi Connection and Device Hotspot*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Wi-Fi Connection** | Switch it on to join an existing Wi-Fi network instead of using the device hotspot. |
| 2 | **Device Hotspot** | Lets phones and computers connect directly to the device. A new device starts with its hotspot on. |
| 3 | **Network name (SSID)** | The Wi-Fi name shown when connecting to this device. |
| 4 | **Hotspot password** | At least 8 characters. |
| 5 | **Hotspot IP address** | Devices on the hotspot open the device at this address and get addresses in the same range. The default is 10.42.0.1. |
| 6 | **Save Changes / Reset Settings** | Save the new details, or bring back the original hotspot settings. |
| 7 | **Refresh** | Reloads the network status. |

After saving, connected devices must reconnect with the new details.

## Ethernet ports

Each Ethernet port (eth0 and eth1) has its own card.

![Network: Ethernet Connections](/img/software/iriv-edgeai-studio/manual/set-network-2.webp)

*Figure 2: Network: Ethernet Connections*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Ethernet Connection 1 (eth0)** | Shows **Not connected** when no cable is detected. Saved settings apply when a cable is connected, with no reboot. |
| 2 | **Ethernet Connection 2 (eth1)** | Shows **Connected**. **You Are Connected Through This Port** warns that changing this port may drop the page you are using. |
| 3 | **Automatic IP address (DHCP)** | On by default. Switch it off to set a fixed IP address. |
| 4 | **Current IP address** | The address the port has now. |
| 5 | **Advanced Network Settings** | Expand it for the fixed IP address, subnet mask, gateway and DNS servers. |
| 6 | **Save Network Settings** | Saves the settings of this port. |

## Advanced network settings

Expand **Advanced Network Settings** on an Ethernet card to give the port a fixed address. Switch **Automatic IP address (DHCP)** off first.

![Advanced Network Settings](/img/software/iriv-edgeai-studio/manual/x-net-advanced.webp)

*Figure 3: Advanced Network Settings*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **IP address** | The fixed address of the port. It is used when DHCP is off. |
| 2 | **Test** | Checks that no other device already uses the address. |
| 3 | **Subnet mask** | For example 255.255.255.0, which is /24. |
| 4 | **Default gateway (optional)** | Leave it blank on a machine-only network, such as one with only a PLC and cameras. |
| 5 | **Preferred / Alternate DNS server** | Optional. |
| 6 | **Save Network Settings** | Saves the settings of this port. |

## Device name and secure connection {#dashboard-access-and-device-name}

![Network: Device Name and Secure Connection (HTTPS)](/img/software/iriv-edgeai-studio/manual/set-network-3.webp)

*Figure 4: Network: Device Name and Secure Connection (HTTPS)*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Device hostname** | A name that is easy to recognise on your network. Use letters, numbers and hyphens, with no spaces. |
| 2 | **Your device address** | The device can be reached at \<hostname>.local. A new name takes effect after the device restarts. |
| 3 | **Device Name Already in Use** | Appears when another device on the network uses the same name. This device then answers on a different name, for example iriv-edgeai-studio-2.local. Choose a different name to avoid conflicts. |
| 4 | **Save Device Name** | Saves the hostname. |
| 5 | **Secure Connection (HTTPS)** | Shows that the connection is encrypted. Pages opened over HTTP are sent to HTTPS automatically. |
| 6 | **Dashboard addresses** | Every address the device can be opened at, each with a copy button. |

:::note

Give each IRIV on the same network its own hostname.

:::

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
