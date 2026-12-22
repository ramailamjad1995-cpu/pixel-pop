# Level art

Any square picture in this folder can become a level. The game uses it as the hidden painting
and builds the pixel cover from it automatically (it shrinks the picture to `cover` × `cover`
blocks and groups the block colours into at most `colors` buddy colours).

## Add a level

1. Make a square image (1024 × 1024 is ideal) with ChatGPT or the script in `tools/`.
2. Save it here, e.g. `art/marina-dusk.webp` (WebP or JPEG keeps the game small; PNG works too).
3. Add a line to `LEVELS` in `index.html`:

   ```js
   { name:'MARINA DUSK', img:'art/marina-dusk.webp', cover:14, colors:7, cols:3, chunk:[12,15], dock:5, jitter:1 },
   ```

   | Field | Meaning | Typical |
   | --- | --- | --- |
   | `cover` | Pixel cover size (blocks per side) | 12 easy, 14 normal, 16+ hard |
   | `colors` | Most buddy colours the level may use | 5 easy, 7 normal, 9 hard |
   | `cols` | Buddy queues | 2–4 |
   | `chunk` | Ammo sizes a buddy can get | `[10,12]` easy … `[15,20,25]` hard |
   | `dock` | Dock slots | 5 |
   | `jitter` | How shuffled the buddy order is | 0.5 easy … 3 hard |

4. Open the game and play the level. If two colours look too alike, lower `colors`.

## Getting good results from ChatGPT

Pictures that make good levels have **big, clear shapes and a few strong colours**.
Fine detail is still nice: it shows in the revealed painting, but the cover only sees large areas.

Paste this style block, then add the subject:

> Square 1:1 illustration in a bright 1980s Japanese city-pop poster style: flat, clean
> airbrushed colour fields with crisp hard-edged shadows; saturated cerulean sky with large
> rounded cumulus clouds; strong simple shapes; a limited palette of 6–8 bold colours;
> sunny high-contrast light. No people, no text, no logos, no signatures, no borders.
> Subject: …

Example subjects:

- a white modernist villa with a turquoise pool and two palm trees
- a red convertible on a seaside road at sunset
- a marina with white sailboats and a pastel lighthouse
- a rooftop pool bar at dusk with neon pink and cyan reflections
- a pink 1980s diner beside a palm-lined highway

Keep a consistent look across levels by reusing the same style block every time.
Describe the style in words; don't ask for the style of a named living artist, and don't ask
for copies of existing artworks, characters or brands.

## Rights

Check the terms of the tool you use. OpenAI's terms currently assign ownership of the images you
generate to you, but read them yourself before commercial release, and keep the prompt you used for
each image (add it below) in case you ever need to show where an image came from.

| File | Prompt / source | Date |
| --- | --- | --- |
