<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/banner-dark.svg">
    <img src="docs/banner-light.svg" alt="Readbit — know how long a page takes to read" width="100%">
  </picture>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-D98BA3?style=flat-square&labelColor=2E2433" alt="MIT license">
  <img src="https://img.shields.io/badge/built%20with-WXT-D98BA3?style=flat-square&labelColor=2E2433" alt="Built with WXT">
  <img src="https://img.shields.io/badge/browser-Chrome%20%7C%20Firefox-FAF3F0?style=flat-square&labelColor=2E2433" alt="Chrome and Firefox">
</p>

<p align="center">
  A tiny browser extension that counts the words in the article you're on<br>
  and tells you how long it'll take <em>you</em> to read it.
</p>

---

## What it does

- **Reading time at a glance.** Finds the article, counts the words and turns them into minutes at your reading speed.
- **Knows where you are.** `40% read · ~5 min left`, updated as you scroll.
- **On the toolbar.** Shows the time on the icon, like `8m`, if you want it to.
- **Measures you, not an average.** Read a short bit of *The Little Prince* and it works out your words per minute.
- **Keeps it to itself.** No network requests, no analytics. The page never leaves your browser.

<p align="center">
  <img src="docs/screenshot-light.png" alt="Readbit popup, light theme" width="280">
  &nbsp;&nbsp;
  <img src="docs/screenshot-dark.png" alt="Readbit popup, dark theme" width="280">
</p>

## Meet the bunny

The bunny reads along with you. It blinks, looks around, and if you stop scrolling for a while, it dozes off.

<p align="center">
  <img src="docs/phases.svg" alt="Bunny phases: idle, starting, reading, almost done, done, can't read" width="100%">
</p>

## Install

Grab the zips from the [latest release](../../releases/latest).

- **Chrome:** unzip `readbit-x.y.z-chrome.zip`, open `chrome://extensions`, turn on **Developer mode** and click **Load unpacked**.
- **Firefox:** open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on…** and pick `readbit-x.y.z-firefox.zip`.

**From source**

```bash
npm ci
npm run build           # Chrome  → .output/chrome-mv3
npm run build:firefox   # Firefox → .output/firefox-mv2
npm test
```

## How it works

| Step | What happens |
|---|---|
| Find the text | [Readability](https://github.com/mozilla/readability), the engine behind Firefox Reader View, skips menus, ads and comments. |
| Count | `Intl.Segmenter` splits the text into words in the page's language, so it works without spaces too. |
| Time | `words ÷ your wpm`. |
| Progress | From the article's first paragraph to its last. Scrolling back up doesn't undo it. |

It only needs `storage` (for your settings) and access to pages (to read them). No `tabs`, so it can't see your tab titles or addresses.

## Good to know

- Browser pages, extension stores and PDFs are off-limits to extensions.
- Tabs opened before installing need a reload.
- For Chinese or Japanese the estimate is rough: reading speed there is usually counted in characters.

## License

[MIT](LICENSE). Uses [Readability](public/licenses/readability-LICENSE.md) (Apache 2.0) and [Nunito](public/licenses/nunito-OFL.txt) (OFL). The calibration text is our own translation from *Le Petit Prince* by Antoine de Saint-Exupéry. Bunny and design by Didi.
