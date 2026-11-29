# 🐰 Readbit

**How long will this article take to read — at *your* speed?**

[![License: MIT](https://img.shields.io/badge/License-MIT-pink.svg)](LICENSE)
![Chrome](https://img.shields.io/badge/Chrome-MV3-orange.svg)
![Firefox](https://img.shields.io/badge/Firefox-MV2-orange.svg)

Readbit is a browser extension that finds the main text of the page you're
on, counts its words and tells you how long it will take you to read. A
little bunny keeps you company and shows how far along you are.

![Readbit popup: main screen in light and dark theme, and settings](docs/screenshot.png)

---

## ✨ What it does

- **Reading time for the article, not the whole page.** Menus, ads and
  comments are left out — the text is found with
  [Mozilla Readability](https://github.com/mozilla/readability), the engine
  behind Firefox Reader View.
- **Your own reading speed.** Set it in words per minute, or measure it: read
  a short passage from *The Little Prince* and Readbit works it out.
- **Progress.** How much you've read and how many minutes are left, updated
  as you scroll. Scrolling back up to re-read something doesn't take your
  progress away. The bunny opens the book, reads, perks its ears up near the
  end and hugs the book when you're done.
- **Time on the icon.** `8m`, `1h5m`… on the toolbar button, for every tab
  (can be turned off).
- **Any language.** Words are counted with the browser's built-in
  `Intl.Segmenter`, which also handles languages without spaces.
- **Light and dark theme**, following your system.

## 📦 Install

Download the latest files from [Releases](../../releases).

**Chrome**
1. Download `readbit-<version>-chrome.zip` and unzip it.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and pick the unzipped folder.

**Firefox**
1. Download `readbit-<version>-firefox.zip`.
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on…** and pick the zip. (Temporary add-ons are
   removed when Firefox closes.)

**From source**

```sh
npm ci
npm run build          # Chrome → .output/chrome-mv3
npm run build:firefox  # Firefox → .output/firefox-mv2
```

Requires Node (version in `.node-version`) and npm.

## 🔒 Permissions and privacy

| Permission | Why |
|---|---|
| `storage` | Saves your reading speed and the "show time on the icon" setting. |
| Runs on all sites (`<all_urls>`) | Readbit has to read the page to count its words and to see how far you've scrolled. The time on the icon must be ready before you click, so this can't wait for a click. |

**Readbit sends nothing anywhere.** It makes no network requests, has no
analytics and loads no remote code or fonts. Page text is read in your
browser and never leaves it. Your settings are kept in your browser's
extension storage (synced by the browser if you use browser sync).

It does **not** ask for the `tabs` permission, so it can't see the address
or title of your tabs.

## ⚠️ Limitations

- Browser pages (`chrome://`, `about:`), extension stores, the PDF viewer and
  local files can't be read — browsers don't allow extensions there.
- Tabs that were open before Readbit was installed or updated need a reload.
- Readbit counts again when the page's address or amount of text changes
  (checked after you scroll and when you open the popup). A page that swaps
  its text for another of exactly the same length isn't noticed.
- Progress runs from the first to the last paragraph of the text Readability
  found. Content after the last paragraph, quote or code block (tables,
  lists) doesn't count. If no paragraph can be matched, the whole page is
  used.
- For Chinese, Japanese and similar languages the estimate is rough — reading
  speed there is usually measured in characters, not words.

## 🛠️ Development

```sh
npm run dev           # Chrome with hot reload
npm run dev:firefox   # Firefox with hot reload
npm test              # unit tests (node:test)
```

Built with [WXT](https://wxt.dev), plain JavaScript, HTML and CSS — no UI
framework.

## 📄 License and credits

Readbit is released under the [MIT License](LICENSE).

- [Mozilla Readability](https://github.com/mozilla/readability) — Apache
  License 2.0 ([licence](public/licenses/readability-LICENSE.md)).
- [Nunito](https://github.com/googlefonts/nunito) font — SIL Open Font
  License 1.1 ([licence](public/licenses/nunito-OFL.txt)).
- The calibration text is our own English translation of a passage from
  *Le Petit Prince* by Antoine de Saint-Exupéry (1943).
- Bunny, icon and design by Didi.
