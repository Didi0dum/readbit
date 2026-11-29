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

- **Reading time at a glance.** Finds the main text of the page, counts the words and turns them into minutes using your own reading speed.
- **Knows where you are.** Follows how far you've scrolled and shows what's left: `40% read · ~5 min left`. Scrolling back up to re-read something doesn't take your progress away.
- **On the toolbar.** Optionally shows the time as a badge on the icon, like `8m`, so you don't even have to open it.
- **Measures you, not an average.** Read a short passage from *The Little Prince* and Readbit works out your real words per minute.
- **Any language.** Words are counted with the browser's built-in `Intl.Segmenter`, which also handles languages without spaces.
- **Sends nothing anywhere.** No network requests, no analytics, no remote code or fonts.

<p align="center">
  <img src="docs/screenshot-light.png" alt="Readbit popup, light theme" width="280">
  &nbsp;&nbsp;
  <img src="docs/screenshot-dark.png" alt="Readbit popup, dark theme" width="280">
</p>

## Meet the bunny

The bunny reads along with you, and its pose shows what's going on. While it reads, it blinks, glances around and now and then dozes off over the book.

<p align="center">
  <img src="docs/phases.svg" alt="Bunny phases: idle, starting, reading, almost done, done, can't read" width="100%">
</p>

## Install

Download the latest files from [Releases](../../releases/latest).

**Chrome**

1. Download `readbit-x.y.z-chrome.zip` and unzip it.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and pick the unzipped folder.

**Firefox**

1. Download `readbit-x.y.z-firefox.zip`.
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on…** and pick the zip. Temporary add-ons are removed when Firefox closes.

**From source**

```bash
npm ci
npm run dev            # opens Chrome with the extension loaded
npm run dev:firefox    # same in Firefox
npm run build          # production build in .output/
npm test               # unit tests
```

Requires Node (version in `.node-version`) and npm.

## How it works

| Step | What happens |
|---|---|
| Find the text | [Readability](https://github.com/mozilla/readability), the engine behind Firefox Reader View, picks out the article and skips menus, ads, comments and footers. |
| Count | `Intl.Segmenter` splits the text into words using the page's language; only real words count, not spaces or punctuation. |
| Time | `words ÷ your wpm`, rounded to the nearest minute. |
| Progress | How far you've scrolled from the article's first paragraph to its last, not through the whole page. The furthest point you reached is kept. |
| Keeping up | After you stop scrolling and when you open the popup, Readbit checks whether the page's address or text changed and counts again if it did. |

Pages the browser doesn't let extensions read, like `chrome://` pages and extension stores, show a friendly "can't read this page" state instead of a wrong number.

## Settings

| Setting | Default | Notes |
|---|---|---|
| Reading speed | 230 wpm | Whole number from 50 to 1000, or measure it. |
| Show time on the icon | On | Badge with up to 4 characters: `8m`, `25m`, `1h5m`. |

## Permissions and privacy

| Permission | Why |
|---|---|
| `storage` | Saves your reading speed and the "show time on the icon" setting. |
| Runs on all sites | Readbit has to read the page to count its words and see how far you've scrolled. The time on the icon must be ready before you click, so this can't wait for a click. |

Page text is read in your browser and never leaves it. Readbit does **not** ask for the `tabs` permission, so it can't see the address or title of your tabs.

## Limitations

- Browser pages, extension stores, the PDF viewer and local files can't be read — browsers don't allow extensions there.
- Tabs that were open before Readbit was installed or updated need a reload.
- Tables and lists after the article's last paragraph don't count towards progress.
- A page that swaps its text for another of exactly the same length isn't noticed.
- For Chinese, Japanese and similar languages the estimate is rough — reading speed there is usually measured in characters.

## Built with

[WXT](https://wxt.dev) · plain JavaScript, HTML and CSS · [Mozilla Readability](https://github.com/mozilla/readability) · [Nunito](https://github.com/googlefonts/nunito)

## License and credits

Readbit is released under the [MIT License](LICENSE).

- Mozilla Readability — Apache License 2.0 ([licence](public/licenses/readability-LICENSE.md)).
- Nunito — SIL Open Font License 1.1 ([licence](public/licenses/nunito-OFL.txt)).
- The calibration text is our own English translation of a passage from *Le Petit Prince* by Antoine de Saint-Exupéry (1943).
- Bunny, icon and design by Didi.
