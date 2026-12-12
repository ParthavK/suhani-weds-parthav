# Illustration brief

Drop finished files at the paths below. The site picks them up automatically, with no code changes.
Until a file exists, the site shows the P&S monogram (or a line icon) instead.

| File | Required? | Size | Where it appears |
|---|---|---|---|
| `images/couple/hero.png` | **Yes (main)** | 1600 × 2400 (2:3 portrait) | Hero: the couple stands in the arch, with the big names behind their heads |
| `images/couple/story.png` | Nice to have | 1600 × 2000 (4:5) | Above "From a first yes to forever" (photo section) |
| `images/events/mandap.png` … `bhojan.png` | Optional | 1024 × 1024 | Small art on each event card (shown at ~84px) |
| `audio/music.mp3` | Optional | ~1–3 MB | Music button appears automatically; plays when the cover opens |

## Format rules (important)

- **PNG with real transparency (alpha).** The current webp files have a *black speckled* background, which is not transparent and can't sit on the ivory page.
- ChatGPT image generation can output a true transparent PNG when you say "transparent background". Gemini usually can't; it draws black or a fake checkerboard.
- If your tool can't do transparency, ask for a **flat pure white (#FFFFFF) background, no shadow, no floor**. Then remove the background on the Mac: right-click the file in Finder → **Quick Actions → Remove Background**.
- No text, no frame, no watermark (crop out Gemini's ✦ sparkle in the corner).
- Upload 2–3 clear reference photos of both faces with each prompt.

---

## Shared style block (paste into every prompt so the set matches)

> Style: hand-illustrated editorial wedding illustration, soft gouache and watercolour texture with fine warm-brown ink outlines, gentle painterly shading, warm natural Indian skin tones, elegant and minimal, not cartoonish, no thick black outlines. Muted, refined palette that harmonises with ivory (#F6EFE3), deep wine (#6E1626) and antique gold (#B3802C). Transparent background (PNG with alpha): no backdrop, no floor, no ground shadow, no frame, no text, no logo, no watermark.

---

## 1. `hero.png`: wedding-day portrait (main)

> Full-length illustrated portrait of an Indian Gujarati couple on their wedding day, based on the attached reference photos. Faces must closely match the references: the groom wears black rectangular glasses and has a short neat beard; the bride has long dark hair and a warm smile.
>
> Bride: deep red-wine bridal lehenga covered in antique-gold zari floral embroidery, sheer red dupatta with gold border draped over her head, maang tikka, gold kundan choker and jhumkas, red-and-ivory chooda bangles, mehendi on hands.
> Groom: ivory sherwani with tone-on-tone gold embroidery, wine-maroon dupatta with gold tassels over one shoulder, layered pearl mala with emerald beads, ivory safa (turban) with a small gold kalgi, gold mojari shoes.
>
> Pose: standing close side by side, bodies turned slightly toward each other, bride's hand resting on the groom's arm, both looking at the viewer and smiling softly. Head-to-toe and fully visible, nothing cropped.
>
> Composition: vertical 2:3 canvas (1600×2400). The couple is centred and fills about 90% of the height, with the heads near the top (about 5% margin) and the feet about 2% above the bottom edge. Their combined width is no more than 65% of the canvas.
>
> [paste shared style block]

## 2. `story.png`: garba / sangeet portrait

> Illustrated portrait of the same couple (match the reference faces) dancing garba together mid-step, each holding a pair of decorated dandiya sticks, joyful and candid.
>
> Bride: ivory chaniya-choli, indigo Ajrakh / bandhani dupatta with small gold dots, oxidised silver jewellery.
> Groom: ivory kediyu / kurta with an indigo-and-maroon Ajrakh printed stole.
>
> Full length, nothing cropped. 4:5 vertical canvas (1600×2000), couple centred and filling about 85% of the height.
>
> [paste shared style block]

## 3. Event art (optional, one per event, same style)

Each one: *"Small, simple illustrated vignette, centred, filling ~85% of a 1024×1024 square, bold readable shapes because it will be shown very small (~84px), minimal detail."* + the shared style block, plus:

- `mandap.png`: a small decorated wedding mandap with marigold garlands and a kalash; a tiny Ganesh idol in the centre.
- `sangeet.png`: a pair of decorated dandiya sticks crossed over a dhol, with a few marigold flowers.
- `haldi.png`: a brass urli bowl of turmeric paste with mango leaves and scattered marigold and pastel-pink petals.
- `jaan.png`: a groom's ivory safa with a gold kalgi, next to a dhol with wine-and-gold drapes.
- `hast.png`: the bride's mehendi hand (red chooda) joined with the groom's hand over a small havan kund with a soft flame.
- `bhojan.png`: a brass Gujarati thali with small katoris, sweets and a banana-leaf edge.

## 4. Music (optional)

A soft instrumental (shehnai, sitar or flute) of 1–3 minutes, saved as `audio/music.mp3`. It loops quietly after "Open the invitation" is tapped, and guests can mute it with the button in the top-right corner.
