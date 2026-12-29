---
name: "Obex"
order: 1
tagline: "A secure self-hosted password and document manager"
summary: "Obex is a personal password manager built from scratch with Rust and Flutter. It replaces conventional password managers like Bitwarden or 1Password. It currently runs on Linux, Windows, and Android OS."
role: "Sole developer"
timeline: "2025 – Present"
status: "In use"
stack: ["Rust", "Flutter", "SQLite", "Tailscale"]
cover:
  src: ./obex/cover.png
  alt: "Obex with a list of saved entries on the left and a bank login open on the right, showing its username, hidden password, one-time code and website."
gallery:
  - src: ./obex/vault-health.png
    alt: "Obex's Vault Health screen listing two weak passwords and one login saved with an unencrypted address."
    caption: "A health screen that provides insights into password strength and lets you know if your password has been leaked by querying https://haveibeenpwned.com"
  - src: ./obex/generator.png
    alt: "Obex's password generator over the vault, with a 20-character password, a length slider and character options."
    caption: "A parameterized password generator"
  - src: ./obex/lock-screen.png
    alt: "Obex's lock screen asking for the master password."
    caption: "App locks after five minutes of idle or when device goes to sleep"
---

## Overview
Obex (/ˈoʊ.bɛks/) is Latin for 'barrier'.

The idea for Obex was conceived when LastPass reported multiple data breaches in 2022. I wanted a secure password vault that I could easily access without needing to blindly trust a third party with the safe handling of my passwords. Bitwarden seems like a great alternative, but I wanted features that are locked behind their premium tier. Obex ended up becoming a fantastic learning experience, and my family and I use this as our primary password vault. 

## Features

### Vault

- Logins, secure notes, cards, identities and documents
- One-time codes (TOTP) for two-factor sign-ins
- Password and passphrase generator
- Search, type filters and favorites
- Encrypted documents such as PDFs and scans, up to 100 MB each, with a built-in viewer
- Vault Health report: weak passwords, unencrypted addresses, passwords unchanged for a year, and an optional check against known leaks
- Import from Bitwarden, KeePass, 1Password and browser exports

### Sharing and history

- Shared vaults with Owner, Editor and Viewer roles
- History for every entry, with rollback and a trash to restore from, kept for one year
- Activity log of what changed, who changed it and when
- Offline reading and editing; changes merge field by field at the next sync

### Security

- End-to-end encryption: the server stores only ciphertext
- A Recovery Key per device to reset a forgotten master password
- Quick unlock with a fingerprint on Android or a PIN on Linux
- Locks after five idle minutes and on sleep; copied passwords are cleared from the clipboard after 30 seconds

### Autofill

- Android autofill, including saving new logins
- Browser extension that fills logins, suggests strong passwords on sign-up forms and offers to save new logins
- Keyboard shortcut that fills logins into desktop apps on Linux

## How it works

Obex works by encrypting everything locally on the device or devices that you install the app on. A central server handles syncing and password history by only storing the ciphers in a small SQLite database. Tailscale ensures my network remains secure and only authorized devices are allowed access. A browser extension handles auto-fill and password generation.

## What I learned

This was my first large project using Rust. I leaned heavily on agentic coding to quickly learn the language. This project went through a few prototypes before I eventually landed on the encryption strategy featured in the project today. I also got hands-on experience configuring Tailscale and the challenges of building cross-OS support for the app.
