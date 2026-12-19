# Rumi Daily

A small installable web app that opens one couplet of Rumi each day. The Persian is the public-domain original. The Latin transliteration and the plain English were written for this app. It is not a Coleman Barks rendering, and it does not reuse any other published English translation.

The pack has 30 couplets: 16 from the Masnavi and 14 from the Divan-e Shams. Each one names its book and its line, couplet, or ghazal number. They are presented as literature: the reed, the garden, longing, and the wine.

## Free vs. Pro

The web app is free for its core features (about 27% of the features). A one-time license key unlocks the rest.

**Free for everyone:**

- Today's couplet (Persian, transliteration, English)
- Verses library: first 8 of 30 couplets
- Keep up to 3 favorites

**Pro unlocks:**

- Remaining 22 couplets in the library
- Unlimited favorites
- Share-card PNG download
- Listen aloud (speech)

- [$4.99 App Pro License](https://payhip.com/b/t9xea)
- [$19.99 ClayFolks All-Access Pass (All 12 Apps)](https://payhip.com/b/DQT94)

To activate, click **Unlock Pro** in the app and paste the license key from your Payhip download PDF.
The key is checked on your device, and Pro stays unlocked in that browser until you click **Clear / Lock**.

## Live demo

https://clayfolks.github.io/rumi-daily/

## Features

- One couplet per local day. The same date always selects the same couplet (days since the Unix epoch, modulo 30).
- Persian, transliteration, and plain English on one sheet.
- Keep favorites in this browser. There is no account.
- Draw a paper share card (Persian and English) and download it as a PNG.
- Listen reads the Persian aloud with the browser's speech engine.
- Installable PWA: a web manifest and a service worker, with relative paths so the app works at `/rumi-daily/`.

## Stack

React, TypeScript, Vite, and Tailwind CSS. Persian is [Vazirmatn](https://github.com/rastikerdar/vazirmatn) and English is [Fraunces](https://github.com/undercasetype/fraunces), both SIL Open Font License, bundled through Fontsource so type still works offline.

## Run locally

```bash
npm ci
npm test
npm run dev
```

Open [http://127.0.0.1:47321](http://127.0.0.1:47321).

The dev server is enough to read, keep, and export cards. The installable build (manifest plus service worker) is the static site GitHub Pages publishes:

```bash
npm run build
npm run preview
```

Preview listens on [http://127.0.0.1:47322](http://127.0.0.1:47322). In Chrome, use the install icon in the address bar after the preview build is open.

## Screenshots

Daily couplet, with listen, keep, and share:

![Daily verse](docs/screenshots/daily-verse.png)

The pack of 30, filtered by Masnavi or the Divan:

![Verse list](docs/screenshots/verse-list.png)

The share dialog, and the PNG it exports:

![Share card screen](docs/screenshots/share-card.png)

![Exported share card](docs/screenshots/share-card-image.png)

## Verse notes

- Masnavi Book 1 citations count lines from the opening of the poem (line 1 is the first hemistich of the reed).
- Masnavi Book 2, couplet 1529, and Book 3, couplet 3212, follow the couplet numbers used in the standard commentaries.
- Divan-e Shams numbers are the Foruzanfar ghazal numbers.

## License

[MIT](LICENSE). Copyright (c) 2026 ClayFolks.
