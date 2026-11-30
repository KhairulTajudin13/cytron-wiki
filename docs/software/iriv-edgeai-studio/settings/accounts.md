---
title: "IRIV EdgeAI Studio Accounts, Roles and Sessions"
sidebar_label: "Accounts, Roles and Sessions"
sidebar_position: 1
description: "Manage IRIV EdgeAI Studio user accounts, roles, systems access and active sign-in sessions."
---

# Accounts, Roles and Sessions

Go to Settings > Accounts to manage who can sign in and what they can open. The page has four tabs: **Users**, **Roles**, **Login Sessions** and **Activity Log**.

## Users

![Accounts: Users](/img/software/iriv-edgeai-studio/manual/set-users.webp)

*Figure 1: Accounts: Users*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Settings menu** | Accounts, System, Data Retention, Network, MQTT Broker, Email, Telegram, Board I/O and Front Panel. |
| 2 | **Tabs** | Users, Roles, Login Sessions and Activity Log. |
| 3 | **Search users / Add User** | Find an account by name, or add a user. |
| 4 | **User list** | Every account. The master (Master Admin) opens every system and cannot be frozen or deleted. |
| 5 | **Account buttons** | **Change Username**, **Change Password** and **Add Email Address**. |
| 6 | **System Access / Account Activity** | Which systems the account can open, and a record of what the account has done. |

## Adding a user

Click **Add User**.

![Add User](/img/software/iriv-edgeai-studio/manual/x-adduser.webp)

*Figure 2: Add User*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Username** | The name the user signs in with. |
| 2 | **Email** | Optional; used to reset a forgotten password. |
| 3 | **Password** | At least 8 characters. |
| 4 | **Role** | Engineer, Operator, Viewer, or a role of your own. |
| 5 | **Account Type** | **User** opens only the systems it is granted. **Admin** is chosen here, not as a role. |
| 6 | **System Access** | Tick **All Systems**, or tick each system the user may open. |
| 7 | **Add User** | Creates the account. |

## Changing a password

Select the account and click **Change Password**.

![Change Password](/img/software/iriv-edgeai-studio/manual/x-changepw.webp)

*Figure 3: Change Password*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Current password** | Your present password. |
| 2 | **New password** | At least 8 characters. |
| 3 | **Confirm new password** | The new password again. |
| 4 | **Change Password** | Saves it. You stay signed in on this browser; every other browser signed in as you is signed out. |

**Change Username** renames the account, and **Add Email Address** adds a recovery address. The **Account Activity** tab lists what the selected account has done.

![Account Activity](/img/software/iriv-edgeai-studio/manual/x-account-activity.webp)

*Figure 4: Account Activity*

## Roles

![Accounts: Roles](/img/software/iriv-edgeai-studio/manual/set-roles.webp)

*Figure 5: Accounts: Roles*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Roles tab** | Roles are labels for your users. |
| 2 | **Create Role** | Adds a role of your own. |
| 3 | **Admin note** | Admin is not a role: choose it as the Account Type on the user. |
| 4 | **Built-in roles** | **Engineer** (technical and setup work), **Operator** (runs and watches the systems) and **Viewer** (looks only). Each shows how many users have it. |

:::note

A role is only a label. What an account can open is set by its System Access list.

:::

## Creating a role

Click **Create Role**.

![Create a Role](/img/software/iriv-edgeai-studio/manual/x-createrole.webp)

*Figure 6: Create a Role*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Role name** | Letters, numbers, spaces, - and _, up to 30 characters. It is stored in lower case. |
| 2 | **Create Role** | Adds the role. Click the bin beside a role to delete it. |

## Login Sessions

![Accounts: Login Sessions](/img/software/iriv-edgeai-studio/manual/set-sessions.webp)

*Figure 7: Accounts: Login Sessions*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Login Sessions tab** | The devices signed in to this box. |
| 2 | **Limits** | At most 10 devices per account; a device is removed after 30 days idle; and whether auto sign-out is on. |
| 3 | **Sign Out Other Sessions / Remove Other Devices** | Ends every session except your own. |
| 4 | **This device** | The browser you are using now. Each device shows its browser, operating system, address and when it was last active. |
| 5 | **Remove** | Signs that device out. |

## Activity Log

![Accounts: Activity Log](/img/software/iriv-edgeai-studio/manual/set-activity.webp)

*Figure 8: Accounts: Activity Log*

| No. | Item | What it is and what it does |
|---|---|---|
| 1 | **Activity Log tab** | Sign-ins, failed login attempts and recorded changes made by users on this device. |
| 2 | **Activities** | The newest first, with the time, the user, what was done and from which address. |
| 3 | **Pages** | Choose how many rows per page and move between pages. |

---

**Source:** IRIV EdgeAI Studio User Manual, Rev 1.5 (Draft), Cytron. Written from IRIV EdgeAI Studio version 1.0.16; screens and wording may change in later versions.
