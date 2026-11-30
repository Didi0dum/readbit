<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/banner-dark.svg">
    <img src="docs/banner-light.svg" alt="Readbit: know how long a page takes to read" width="100%">
  </picture>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-D98BA3?style=flat-square&labelColor=2E2433" alt="MIT license">
  <img src="https://img.shields.io/badge/built%20with-WXT-D98BA3?style=flat-square&labelColor=2E2433" alt="Built with WXT">
  <img src="https://img.shields.io/badge/browser-Chrome%20%7C%20Firefox-FAF3F0?style=flat-square&labelColor=2E2433" alt="Chrome and Firefox">
</p>

Readbit is a browser extension for Chrome and Firefox. It finds the main text of the current page, counts its words and estimates how long it takes to read at your reading speed.

## What it does

- Estimates the reading time of the article, not of the whole page.
- Shows how much of the article you've read and how many minutes are left.
- Can show the estimate on the toolbar icon.
- Lets you type in your reading speed or measure it by reading a short passage.
- Makes no network requests.

<p align="center">
  <img src="docs/screenshot-light.png" alt="Readbit popup, light theme" width="280">
  &nbsp;&nbsp;
  <img src="docs/screenshot-dark.png" alt="Readbit popup, dark theme" width="280">
</p>

## The bunny

The bunny's pose shows the state of the page: no text, just started, reading, almost done, done, or can't be read. While you read it blinks and looks around, and after three minutes without scrolling it falls asleep.

<p align="center">
  <img src="docs/phases.svg" alt="Bunny phases: idle, starting, reading, almost done, done, can't read" width="100%">
</p>

## Install

Download the zips from the [latest release](../../releases/latest).

- **Chrome:** unzip the Chrome zip, open `chrome://extensions`, turn on Developer mode and click Load unpacked.
- **Firefox:** open `about:debugging#/runtime/this-firefox`, click Load Temporary Add-on and pick the Firefox zip.

From source:

```bash
npm ci
npm run build           # Chrome, .output/chrome-mv3
npm run build:firefox   # Firefox, .output/firefox-mv2
npm test
```

## How it works

| Step | What happens |
|---|---|
| Find the text | [Readability](https://github.com/mozilla/readability), the library behind Firefox Reader View, removes menus, ads and comments. |
| Count | `Intl.Segmenter` splits the text into words using the page's language. |
| Time | Words divided by your words per minute. |
| Progress | Measured from the article's first paragraph to its last. Scrolling back up doesn't lower it. |

Permissions: `storage` for the settings, and access to pages to read them. No `tabs` permission, so the extension can't see tab titles or addresses.

## Limitations

- Browser pages, extension stores and PDFs can't be read by extensions.
- Tabs opened before installing need a reload.
- For Chinese or Japanese the estimate is rough, because reading speed there is usually counted in characters.

## License

[MIT](LICENSE). Uses [Readability](public/licenses/readability-LICENSE.md) (Apache 2.0) and [Nunito](public/licenses/nunito-OFL.txt) (OFL). The calibration text is our own translation from *Le Petit Prince* by Antoine de Saint-Exupéry. Bunny and design by Didi.
