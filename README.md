# Okean Perps brand

The Okean Perps logo, wordmark and X banner, with the colours and the rules for using them.

## Files

| File | What it is |
| --- | --- |
| `logo/okean-perps-logo-dark.svg`, `-dark-1024.png`, `-dark-512.png` | The mark on the dark background, square |
| `logo/okean-perps-logo-light.svg`, `-light-1024.png`, `-light-512.png` | The mark on the light background, square |
| `wordmark/okean-perps-wordmark-dark.svg`, `.png` | The mark and the name, for dark backgrounds, transparent |
| `wordmark/okean-perps-wordmark-light.svg`, `.png` | The mark and the name, for light backgrounds, transparent |
| `banner/okean-perps-x-banner.svg`, `.png` | The X header, 1500 by 500 |

The square logos are made for profile pictures: a circle crop keeps the whole mark.

## The mark

An open ring, the world-ocean that circles everything, around a single wave. It is drawn in one
colour on a 32-unit grid, so it stays legible at 16 px. Its paths are in
[src/brand.mjs](src/brand.mjs).

## Colours

| Theme | Background | Mark |
| --- | --- | --- |
| Dark | `#0a0f19` | `#40c1bd` |
| Light | `#f8f7f4` | `#006967` |

Use the dark mark colour only on the dark background and the light mark colour only on the light
one. In the wordmark, the name is `#f0eeeb` and "Perps" `#a9aeb8` on dark; `#18181b` and `#525259`
on light.

## Clear space

Keep clear space on every side of the mark or the wordmark equal to a quarter of the mark's
height: 8 of its 32 grid units. Nothing else, text, edges or other logos, goes inside it. The
files already include it.

The mark stays legible down to 16 px. The app shows the wordmark with a 28 px mark; keep it at
least that size.

## Do

- Use the files as they are, scaled evenly.
- Put the dark versions on dark backgrounds and the light versions on light ones.
- Leave the clear space around the mark and the wordmark.

## Don't

- Redraw, stretch, rotate, outline or add effects to the mark or the wordmark.
- Change the colours, or put the mark on a busy photo or a background without enough contrast.
- Rearrange the mark and the name, or set the name in another typeface.
- Combine the mark with another logo, or use it in a way that suggests Okean Perps endorses you.

## Rendering

Every file is rendered from [src/brand.mjs](src/brand.mjs), which copies the mark's paths and
colours from the web app in [okean-perps](https://github.com/okeanperps/okean-perps). The name
and the banner's copy are set in DM Sans and DM Mono, drawn as outlines, so no file needs a font.

```
npm ci
npm run render   # writes every file
npm run check    # fails if any file differs from a fresh render
```

## License

All rights reserved; you may use the marks unmodified to refer to Okean Perps. See
[LICENSE](LICENSE).
