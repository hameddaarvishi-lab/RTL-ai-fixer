# RTL AI Fixer

A lightweight browser extension that fixes Persian (RTL) text alignment and font rendering in AI chat interfaces like Claude and ChatGPT.

---

## Problem

AI chat interfaces often display Persian (RTL) text incorrectly when mixed with English (LTR), making messages hard to read.

---

## Solution

This extension automatically:

- Fixes RTL alignment for Persian text
- Applies a readable Persian font (Vazirmatn)
- Keeps UI elements like code blocks, buttons, and icons unchanged

---

## Features

- Automatic RTL detection
- Improved Persian text readability
- Safe UI handling (no breaking of layout)
- Lightweight and fast

---

## Installation

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer Mode**
4. Click **Load unpacked**
5. Select the project folder

---

## Privacy

No data is collected, stored, or sent anywhere.  
All processing happens locally in the browser.

---

## Tech

- JavaScript
- MutationObserver
- DOM manipulation