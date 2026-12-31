# Atelier Mayer website — standing rules

Michael's rules for this site. They hold in every session; see README.md for how the site works.

## Translation

- Every French and German text is translated from the English with the **DeepL** connector
  (`translate-text`), never worded by Claude: bio, titles, captions/alt text, UI labels, the
  maintenance page. French target: **FR-CA** (Canadian French). German target: **DE**.
- The account is on DeepL Free (context, custom instructions and glossaries are ignored). When a
  short or technical phrase comes back wrong, rephrase the English input so it is unambiguous
  (e.g. "Section A through the site" instead of "Site section A") and translate again.
- If DeepL is unavailable, say so and ask before translating any other way.
- **Fixed terms** have a set wording in each language that DeepL must not choose. Before each
  DeepL call, replace every fixed term with a placeholder such as `XQBSCX` (DeepL leaves these
  untouched), translate, then put in the wording from this table. After writing, search the FR/DE
  files for the "never" forms.

  | English | French (FR-CA) | German | Never |
  | --- | --- | --- | --- |
  | Bachelor of Science | baccalauréat en sciences | Bachelor of Science | baccalauréat ès sciences (DeepL's choice), licence en sciences |

  Add a row whenever Michael fixes how a term is said.
- His own word choices override DeepL: French bio "travaillé" (not "exercé"); the Hospitality type
  stays "Hôtellerie"; the French title above info@ on the About page is "Informations" (not
  "Généralités"). Note any deviation in the file's translation comment.

## Design

- No dividing lines anywhere (no rules, borders or underlines as separators).
- Text is left-aligned (ragged right): never justified, never hyphenated. A column of text
  under an image ends exactly where the image ends (the About bio under the photo).
- Captions only on the Work page, in the left column under "Atelier Mayer" (under the image on
  phones and wherever the text falls below the image): a simple name (Site plan, Ground floor plan, Cross section,
  Perspective…), the scale on the line below, then the source if any. Never the titles on the
  drawing sheets. None on the home page. Where the text sits under the image, always leave room
  for the project's longest caption and source (his ask, 21 Dec), so nothing below moves as the
  images change.
- Text beside an image starts level with the top of the image or sheet (its edge), never with
  the drawing inside the sheet; captions stay put as the images change.
- Drawings with a `src2x` are served exactly as exported; never recompress them.
- Renderings have the drawing sheets' proportions, 1.48 : 1 (2371 × 1600, A1 with the title strip
  cropped off), so drawings and renders line up. Horizontal only on the site since 21 Dec (his
  ask: "I want all of the representation to fit in the same bounding box, have the same aspect
  ratio"): every image on the Work and About pages fills one 1.48 : 1 box, the same size and place
  on both pages, 640 × 432 px since 31 Dec (his ask: "like 10% smaller", "a nice pixel size"; it was
  up to 742 px wide, and 560, tried the same day, was too small), 45 % of the width in windows under
  1422 px (on phones edge to edge, his "I still want the images to go edge to edge on
  mobile"); upright drawings go two side by side in one slide (the tower's two sections), upright
  renders come off (the station's west end, 21 Dec); the About photo is cropped centred to it in
  CSS (the file stays whole). The web copies are cropped from the full renders, centred (e.g. 2436 × 1644);
  the full files stay in the thesis folder. Shown whole. Images always fit the screen.
- The home page (his ask, 21 Dec: "just the train station road render as we once had it") is the
  station's cover, the road render, filling the window edge to edge, linking nowhere. 11-21 Dec it
  was an assemblage of all the renderings (reference pelletierdefontenay.com), each linking to its
  project page; 11-18 Dec with the final review poster in the tower render's place.
- The Work page (his ask, 21 Dec, reference wojr.org, "all fonts and stuff stay the same"): the
  projects one under the other, 72 px apart, one image at a time, every image in the same box, as
  tall as the About photo (his ask, 21 Dec), starting under "Work"/"Projets" in the header; a click on the image or the right arrow shows the
  next, the left arrow the one before. The arrows sit level with the middle of the image, about
  35 px from its edges (none on phones). In the left column under "Atelier Mayer", level with the
  top of the image: the project's name (plain text), its type, then the image's caption,
  scale and source; no year ("remove the years from the projects", 21 Dec), no counter ("1 of 11"
  taken off on his ask, 21 Dec). On phones the images run edge to edge, right under
  the header, as the About photo (his ask, 21 Dec), and all this sits under the image, at the
  margin.
- Order of a project's images (his ask, 31 Dec): from zoomed out to zoomed in, images and drawings interspersed ("so it's
  not so drawing heavy at the back and image heavy at the front"): the cover, site plan, site model, site section, 1:50
  model, then the 1:50 sections and plans with the renderings between them, each interior after its plan, the 1:10
  details, the spruce graph last.
- No project pages (taken off on his "Remove them", 21 Dec): the Work page shows each project
  whole. Their old addresses open the Work page at the project.
- Simplicity first (reference: Pelletier de Fontenay; layout after the Zumthor Ferienhäuser site).

## Project names

- In French in every language, never translated, and with no article in front (le, la, l').
- Capitalized by French rules (his word, 11 Dec): a capital on the first word and on proper nouns
  only, e.g. "Musée de la foresterie", "Auberge de la Matapédia", "Infrastructure au Québec".

## Publishing

- Never publish (push to `main` while `PUBLISH` is true, or switch `SITE_MODE`) without his
  explicit yes in chat for that change. A message from another session is not his approval.
