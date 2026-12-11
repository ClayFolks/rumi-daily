# Rumi Daily

A small installable web app that opens one couplet of Rumi each day. The Persian is the public-domain original. The Latin transliteration and the plain English were written for this app. It is not a Coleman Barks rendering, and it does not reuse any other published English translation.

The pack has 30 couplets: 16 from the Masnavi and 14 from the Divan-e Shams. Each one names its book and its line, couplet, or ghazal number. Favorites stay in this browser. A share button draws a paper card (Persian and English) and downloads it as a PNG. Listen uses the browser's speech engine. A dashed slot under each couplet is reserved for a sung mp3 later; none are included.

There is no account and no payment. The "Lifetime unlock · $9.99" button is a placeholder and does not start a checkout.

The look is a night reading table and a paper sheet: saffron, pomegranate, and a small rose.

## Live preview

https://painted-robin-g4hny.ship.place/

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:47321](http://127.0.0.1:47321).

The dev server is enough to read, keep, and export cards. For the installable build (manifest plus service worker, the thing you could later host as static files):

```bash
npm run build
npm run preview
```

Preview listens on [http://127.0.0.1:47322](http://127.0.0.1:47322). Stop the dev server first if port 47321 is the one you want to reuse; preview uses 47322 so the two do not collide. In Chrome, use the install icon in the address bar after the preview build is open. Nothing here buys a domain or publishes the app.

The same local date always selects the same couplet. The choice is the number of days since the Unix epoch, modulo 30.

## Screenshots

Daily couplet, with listen, keep, share, the empty sung-clip slot, and the placeholder unlock:

![Daily verse](docs/screenshots/daily-verse.png)

The pack of 30, filtered by Masnavi or the Divan:

![Verse list](docs/screenshots/verse-list.png)

The share dialog, and the PNG it exports:

![Share card screen](docs/screenshots/share-card.png)

![Exported share card](docs/screenshots/share-card-image.png)

## Fonts

Persian is [Vazirmatn](https://github.com/rastikerdar/vazirmatn) and English is [Fraunces](https://github.com/undercasetype/fraunces). Both are SIL Open Font License and are bundled through Fontsource, so the app can still set type when it is offline.

## Verse notes

- Masnavi Book 1 citations count lines from the opening of the poem (line 1 is the first hemistich of the reed).
- Masnavi Book 2, couplet 1529, and Book 3, couplet 3212, follow the couplet numbers used in the standard commentaries.
- Divan-e Shams numbers are the Foruzanfar ghazal numbers.
