---
name: "Obex"
order: 1
# One line: shown under the name on the card and on this page.
tagline: "A secure self-hosted password and secure document manager"
# Two or three sentences: shown on the home page card.
summary: "/ˈoʊ.bɛks/ — Latin for 'barrier'. Obex is a personal password manager built from scratch with Rust and Flutter. It replaces conventional password managers like Bitwarden or 1Password. It currently runs on Linux, Windows, and Android OS."
role: "OWNER"
timeline: "2025 – PRESENT"
status: "IN USE"
stack: ["Rust", "Flutter", "SQLite", "Tailscale"]

# Optional link to the code or a live site. Remove the "# " to use it.
# link:
#   label: "Source on GitHub"
#   url: "https://github.com/your/repo"

# Screenshots: the image files are in the "obex" folder next to this file.
# "cover" is the main screenshot (card and top of this page); "gallery" images show in the
# Screenshots section. All of them come from a test build with a made-up person's vault.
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
    caption: "Lock-screen implementation"
---

## Overview
The idea for Obex was conceived when LastPass reported multiple data breaches in 2022. I wanted a secure password vault that I could easily access without needing to blindly trust a 3rd-party with the safe handling of my passwords. BitWarden seems like a great alternative, but I wanted features that are locked behind their premium-tier. Obex ended up becoming a fantastic learning experience, and my family and I use this as our primary password vault. 

## How it works

Obex works by encrypting everything locally on the device or devices that you install the app on. A central server handles syncing and password history by only storing the ciphers in a small Sqllite database. Tailscale ensures my network remains secure and only authorized devices are allowed access. A browser extension handles auto-fill and password generation.

## What I learned

This was my first large project using Rust. I leaned heavily on agentic coding to quickly learn the language. This project went through a few prototypes before I eventually landed on the encryption strategy featured in the project today. I also got hands-on experience configuring Tailscale and the challenges of building cross-OS support for the app.
