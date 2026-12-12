# Suhani & Parthav · Wedding Invitation (2027)

A static site built from plain HTML, CSS and JS, with no build step. It works on GitHub Pages as-is.

## Edit content
- **Events, times, gallery captions, RSVP number, music path:** the `CONFIG` block at the top of `js/main.js`.
- **Names, parents, blessing text:** in `index.html`.
- **Colours:** the theme variables at the top of `css/style.css` (ivory backgrounds, wine, gold). `js/main.js` uses the same variables, so change a colour there and it changes everywhere.
- **Logo:** `images/brand/` (`emblem.png` and `monogram.png`, unchanged from the original site).

## Add illustrations
See `IMAGE_PROMPTS.md`. Drop files at `images/couple/hero.png`, `images/couple/story.png`, `images/events/<id>.png` and `audio/music.mp3`; each one appears automatically when present.

## Optional
- **RSVP via WhatsApp:** set `rsvpWhatsApp: '91XXXXXXXXXX'` in `js/main.js`.
- Linking to `.../#events` skips the cover and jumps straight to the events.

## Preview locally
```
python3 -m http.server 8000
```
Then open http://localhost:8000.
