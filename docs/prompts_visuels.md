# Convivium : prompts pour générer les visuels (version fusionnée)

20 images pour toute la version 1 (demeure de Paris, B20). Chaque prompt est complet tout seul, style compris.

## Mode d'emploi

1. Génère d'abord l'image **1 (ref_style)**, puis donne-la en référence de style pour toutes les autres (Midjourney : `--sref` ; ChatGPT ou Gemini : joins-la et écris « same style as this image »).
2. Colle le prompt tel quel. Si ton outil propose un **fond transparent**, coche-le ; sinon garde le fond gris, je le retirerai.
3. Enregistre chaque image dans `assets_bruts/` sous le nom indiqué (ex. `assets_bruts/tetes.png`). Je découpe et redimensionne ensuite.
4. Si une planche sort mal (objets mélangés, mauvais nombre de cases), coupe-la en deux et génère chaque moitié séparément. Les n° 3 (20 accessoires) et n° 11 (24 icônes) sont les plus chargés.

★ = indispensable pour l'habillage (étape 6) · ☆ = utile, peut attendre.

Pas besoin pour l'instant : Bourgogne, Venise, miroir, chasseur, comtesse, gazette (après la version 1). Les flèches de regard, la carte de chaleur, les points de méfiance et les gouttes de pâleur sont dessinés par le code.

---

### 1. ref_style.png — référence de style ★ (portrait 9:16)
```
Mobile game screenshot in portrait format 9:16, seen exactly from above (orthographic top-down). Top 12% of the image: a thin Art Nouveau interface bar, burgundy with gold ornaments, with four small round gold icons. Middle 63%: a long vertical rectangular dining table with an ivory tablecloth and a thin gold border, a low oval flower centerpiece of dark red roses in its exact centre, plates and crystal glasses at each place. Four guests seated on the left side and four on the right side, facing each other across the table. Each guest is drawn as a round head seen from high above with one or two layered accessories: black top hat, curled moustache, ivory hair bun, round spectacles, white ostrich feather, gold monocle. A vampire count with slicked black hair, a black cape and a tall stiff collar stands behind the chair of the second guest on the left. Around the table, ten small square floor tiles: one at the top end, one at the bottom end, four along the left side and four along the right side; some dark grey, some amber, two deep red. Bottom 25%: a row of five square burgundy buttons with gold symbols (fangs, speech bubble, wine glass, flame, crossed fork and knife). Style: flat vector illustration, clean geometric shapes, thin near-black outlines, no gradients, no texture. Palette strictly deep burgundy #6B1E2A, near-black #141012, antique gold #C9A227, ivory #EDE3CC, plus muted skin tones. Belle Époque Paris 1895, elegant and slightly humorous. No readable text.
```

---

## Personnages

### 2. tetes.png — 12 têtes d'invités ★ (carré 1024 × 1024)
```
Sprite sheet of 12 heads of Belle Époque dinner guests (Paris, 1895). Layout: square canvas divided into an invisible grid of 4 columns × 3 rows of equal cells; exactly one head per cell, centered, every head exactly the same size (about 60% of the cell width), never touching the cell edges; do not draw grid lines. View: seen from above at a steep high angle (about 70 degrees), so we mostly see the top of the head and only the forehead, eyes and nose of the face; every face points toward the bottom of the image; the outline of each head is a clean circle. No hats, no jewelry, no facial hair, no shoulders, head only. Natural light skin tones, all the same brightness. Reading order, left to right, top to bottom: 1. woman, high black chignon; 2. woman, auburn updo with a burgundy ribbon; 3. woman, blonde curled short bob; 4. woman, brown braided crown; 5. woman, chestnut low bun with a gold comb; 6. elderly woman, grey bun; 7. man, bald crown with dark side hair; 8. man, black hair slicked with a side parting; 9. man, short curly brown hair; 10. elderly man, receding grey hair; 11. man, pomaded black hair with a centre parting; 12. young man, short red hair. Style: flat vector illustration, clean geometric shapes, thin near-black #141012 outline, no gradients, no texture, one flat shade per colour. Background: plain flat light grey #DDDDDD everywhere. No cast shadows, no text, no labels, no numbers, no watermark.
```

### 3. accessoires.png — chapeaux, accessoires et rôles ★ (carré 1024 × 1024)
```
Sprite sheet of 20 small accessories to place on top of round character heads, Belle Époque Paris 1895. Layout: square canvas divided into an invisible grid of 5 columns × 4 rows of equal cells; exactly one accessory per cell, centered, each drawn at the scale it would have on a head 120 pixels wide, never touching the cell edges; do not draw grid lines; no heads, accessories only. View: seen from above at a steep high angle (about 70 degrees), the same angle for every item, front of each item toward the bottom of the image. Reading order, left to right, top to bottom: 1. black silk top hat; 2. black bowler hat; 3. wide burgundy lady's hat with a white ostrich feather; 4. small tilted ivory lady's hat with a short black veil; 5. dark blue officer's kepi with a gold band; 6. straw boater with a black ribbon; 7. curled waxed black moustache; 8. thick grey walrus moustache; 9. pointed brown goatee; 10. round gold-rimmed spectacles; 11. pince-nez with a thin chain; 12. gold monocle with a gold chain; 13. single white ostrich feather; 14. red flower hair pin; 15. pearl necklace; 16. black bow tie; 17. white lace collar; 18. small silver tiara with red jewels; 19. doctor's set: stethoscope worn around the neck with a small black leather doctor's bag; 20. priest's set: black skullcap, white clerical collar and a small silver cross. Style: flat vector illustration, clean geometric shapes, thin near-black #141012 outline, no gradients, no texture. Palette: deep burgundy #6B1E2A, near-black #141012, antique gold #C9A227, ivory #EDE3CC, silver grey #9A9A9A. Background: plain flat light grey #DDDDDD everywhere. No cast shadows, no text, no labels, no numbers, no watermark.
```

### 4. comte.png — le comte, 3 poses ★ (paysage 3:1, ou carré)
```
Sprite sheet of the same vampire count in 3 poses, Belle Époque Paris 1895. Layout: canvas divided into an invisible grid of 3 columns × 1 row of equal cells; one pose per cell, centered, the same character at exactly the same scale in each cell, never touching the cell edges; do not draw grid lines. View: seen from above at a steep high angle (about 70 degrees), the same angle in every cell; we see the top of his head, his shoulders and his cape spread around him; he faces the bottom of the image. Character: slicked-back black hair, very pale grey-white skin, thin black moustache, black cape with a deep burgundy lining, tall stiff collar, round gold clasp at the neck. Pose 1 (left): standing still, arms hidden under the cape. Pose 2 (middle): leaning forward over the back of an empty dining chair as if whispering to someone seated there; elegant and discreet; no blood, no visible fangs. Pose 3 (right): seated in a grand armchair with a tall carved back and burgundy velvet, hands folded. Style: flat vector illustration, clean geometric shapes, thin near-black #141012 outline, no gradients, no texture. Palette: deep burgundy #6B1E2A, near-black #141012, antique gold #C9A227, ivory #EDE3CC. Background: plain flat light grey #DDDDDD everywhere. No cast shadows, no text, no watermark.
```

### 5. portraits.png — le comte et le vieux vampire de la boutique ☆ (paysage 2:1)
```
Two bust portraits side by side, front view, chest up, each centered in its half of the canvas, same size, not touching. Left: the vampire count, very pale grey-white skin, slicked-back black hair, thin black moustache, tall stiff collar, black cape with burgundy lining, gold clasp, a faint knowing smile, holding a crystal glass of red wine at chest height. Right: an ancient vampire shopkeeper, bald with long thin white hair on the sides, round dark-tinted spectacles, deep wrinkles, burgundy velvet waistcoat over a white shirt, holding a small corked glass vial of red liquid. Belle Époque Paris 1895, Art Nouveau poster feeling. Style: flat vector illustration, clean geometric shapes, thin near-black #141012 outline, no gradients, no texture. Palette: deep burgundy #6B1E2A, near-black #141012, antique gold #C9A227, ivory #EDE3CC. Background: plain flat light grey #DDDDDD. No text, no watermark.
```

---

## Mobilier et décor

### 6. table_paris.png — la table ★ (portrait 9:16, la plus haute possible)
```
A single long rectangular dining table seen exactly from above (orthographic top-down, no perspective at all), standing vertically in the centre of a portrait canvas. Proportions of the table: exactly 2 units wide by 4.5 units long; the table fills about 85% of the canvas height. Ivory damask tablecloth with a subtle woven floral pattern and a thin antique gold embroidered border, hanging slightly over all four edges. The table is completely empty: no plates, no glasses, no flowers, no objects. Belle Époque Paris 1895. Style: flat vector illustration, clean geometric shapes, thin near-black #141012 outline, no gradients, no texture. Palette: ivory #EDE3CC, antique gold #C9A227, dark wood brown edges. Background: plain flat light grey #DDDDDD. No cast shadows, no text, no watermark.
```

### 7. mobilier.png — bouquet, chaises, couverts ★ (carré 1024 × 1024)
```
Sprite sheet of 6 dining room objects, Belle Époque Paris 1895. Layout: square canvas divided into an invisible grid of 3 columns × 2 rows of equal cells; exactly one object per cell, centered, never touching the cell edges; do not draw grid lines. View: every object seen exactly from above (orthographic top-down, no perspective). Reading order, left to right, top to bottom: 1. low oval floral table centerpiece, twice as wide as it is deep, dark red roses, white lilies and trailing ivy in a long silver bowl; 2. dining chair with a carved dark wood frame and a burgundy velvet seat, its backrest toward the top of the image; 3. grand host's armchair, wider, with a taller carved backrest with gold details and burgundy velvet, backrest toward the top; 4. place setting: ivory porcelain plate with a gold rim, silver knife and fork on each side, a crystal wine glass and a water glass at the top right; 5. the same place setting with a half-eaten serving of roast and vegetables on the plate; 6. the same place setting with an empty plate and a knocked-over wine glass with a small red wine stain. Style: flat vector illustration, clean geometric shapes, thin near-black #141012 outline, no gradients, no texture. Palette: deep burgundy #6B1E2A, near-black #141012, antique gold #C9A227, ivory #EDE3CC, silver grey #9A9A9A. Background: plain flat light grey #DDDDDD everywhere. No cast shadows, no text, no labels, no numbers, no watermark.
```

### 8. salle_paris.png — la salle à manger ★ (portrait 9:16)
```
Full background image, portrait format 9:16: a grand Belle Époque dining room in a Paris mansion, 1895, seen exactly from above (orthographic top-down, no perspective). Dark herringbone parquet floor. A large burgundy carpet with gold Art Nouveau whiplash patterns covers the central 60% of the image. The central rectangle of the carpet (about 45% of the width and 60% of the height) is left completely empty and flat: a table will be placed there later. Along the top edge: a white marble fireplace with a gold mirror frame. In each of the four corners: a tall bronze candelabra with lit candles seen from above, casting soft warm circles of light. Along the left and right edges: heavy burgundy velvet curtains. Dim, warm, intimate candlelight mood. Style: flat vector illustration, clean geometric shapes, thin near-black #141012 outlines, flat colours, very soft light circles only around candles. Palette: deep burgundy #6B1E2A, near-black #141012, antique gold #C9A227, ivory #EDE3CC, dark wood brown. No people, no furniture in the centre, no text, no watermark.
```

### 9. plats.png — les plats du menu ★ (carré 1024 × 1024)
```
Sprite sheet of 9 Belle Époque dishes (Paris, 1895). Layout: square canvas divided into an invisible grid of 3 columns × 3 rows of equal cells; exactly one dish per cell, centered, all dishes at a similar size (about 65% of the cell), never touching the cell edges; do not draw grid lines. View: every dish seen exactly from above (orthographic top-down). Reading order, left to right, top to bottom: 1. four champagne coupes filled with pale gold bubbly wine on a round silver tray; 2. six open oysters on crushed ice on a round silver platter with lemon halves; 3. a round silver tin of black caviar with small blinis around it; 4. a whole roast duck on an oval platter with bright blue flambé flames rising from it; 5. dark venison stew in a round copper pot; 6. a tall croquembouche cone of cream puffs with golden spun sugar, seen from above as concentric rings; 7. three small glasses of amber calvados, each with a scoop of pale green apple sorbet; 8. an ivory porcelain teacup of tisane on a saucer with a red poppy flower beside it; 9. a plain white soup bowl with a slice of bread (simple default dish). Style: flat vector illustration, clean geometric shapes, thin near-black #141012 outline, no gradients, no texture. Palette: deep burgundy #6B1E2A, near-black #141012, antique gold #C9A227, ivory #EDE3CC, silver grey #9A9A9A, plus natural food colours. Background: plain flat light grey #DDDDDD everywhere. No cast shadows, no text, no labels, no numbers, no watermark.
```

---

## Interface

### 10. icones_actions_services.png — actions et services ★ (paysage 5:2, ou carré)
```
Icon sheet of 10 game icons. Layout: canvas divided into an invisible grid of 5 columns × 2 rows of equal cells; exactly one icon per cell, centered, all icons exactly the same size (about 75% of the cell), never touching the cell edges; do not draw grid lines. Every icon is the same round badge: a flat deep burgundy #6B1E2A disc with a thin ivory #EDE3CC rim, and a bold, simple symbol in antique gold #C9A227 with a thin near-black #141012 outline, front view, readable at 48 pixels, identical stroke width on all icons. Reading order, left to right, top to bottom: 1. two elegant pointed vampire fangs (bite); 2. a speech bubble with a small curl (conversation topic); 3. a stemmed wine glass (serve wine); 4. a flame rising from a serving dish (incident); 5. an hourglass (wait); 6. a crossed fork and knife (pretend to eat); 7. a soup tureen with a lid (starter course); 8. a silver serving cloche (main course); 9. a slice of layered cake (dessert course); 10. a small stemmed liqueur glass (digestif course). Style: flat vector, no gradients, no texture, Art Nouveau elegance. Background: plain flat light grey #DDDDDD everywhere. No text, no letters, no numbers, no watermark.
```

### 11. icones_sujets_jauges_ameliorations.png — 24 icônes ★ (carré 1024 × 1024)
```
Icon sheet of 24 game icons. Layout: square canvas divided into an invisible grid of 6 columns × 4 rows of equal cells; exactly one icon per cell, centered, all icons exactly the same size (about 75% of the cell), never touching the cell edges; do not draw grid lines. Every icon is the same round badge: a flat deep burgundy #6B1E2A disc with a thin ivory #EDE3CC rim, and a bold, simple symbol in antique gold #C9A227 with a thin near-black #141012 outline, front view, readable at 48 pixels, identical stroke width on all icons. Reading order, left to right, top to bottom. Conversation topics: 1. an opera mask with a small lyre; 2. a curled hunting horn; 3. a Belle Époque electric tramway car; 4. a half-open lady's folding fan; 5. a compass rose over a globe; 6. a magnifying glass over a round glass flask; 7. a painter's palette with a brush; 8. a stack of coins on a closed ledger. Gauges: 9. a single drop of blood, coloured red #A01020 instead of gold; 10. a small corked glass vial filled with red; 11. a burning torch; 12. a wine bottle; 13. a single white drop; 14. an eye with one raised eyebrow; 15. a small skull; 16. a closed envelope with a wax seal. Manor upgrades: 17. a crystal chandelier; 18. a white glove holding a small bell; 19. a powder puff on an open compact; 20. a card with small circles arranged around a rectangle (seating plan); 21. an arched cellar door with an iron key; 22. a three-panel folding screen; 23. a small round bottle of smelling salts; 24. a wine rack with bottles. Style: flat vector, no gradients, no texture, Art Nouveau elegance. Background: plain flat light grey #DDDDDD everywhere. No text, no letters, no numbers, no watermark.
```

### 12. icones_raisons.png — mini-icônes des regards ★ (paysage 3:2, ou carré)
```
Icon sheet of 6 ultra-minimal pictograms meant to be displayed at only 16 pixels. Layout: canvas divided into an invisible grid of 3 columns × 2 rows of equal cells; exactly one pictogram per cell, centered, all exactly the same size (about 70% of the cell); do not draw grid lines. Every pictogram: a flat near-black #141012 disc with a very bold, very thick ivory #EDE3CC symbol, maximum simplicity, no small details, no thin lines. Reading order, left to right, top to bottom: 1. a speech bubble; 2. a wine glass; 3. a round plate seen from above; 4. an open eye; 5. a die showing three dots; 6. a five-pointed star. Background: plain flat light grey #DDDDDD everywhere. No text, no letters, no numbers, no watermark.
```

### 13. interface_kit.png — cadres, boutons, carte d'invitation ★ (carré 1024 × 1024)
```
Game user interface kit in Art Nouveau style, Belle Époque Paris 1895, front view, perfectly flat, all elements laid out with generous empty space between them and never overlapping. Top half: one large empty rectangular panel (about 80% of the width), flat deep burgundy #6B1E2A fill, a thin antique gold #C9A227 border, and a gold whiplash-curve ornament in each of the four corners; the four sides between the corners are plain and straight so the panel can be stretched. Middle row, three identical rectangular buttons side by side (each about 25% of the width): left, normal state, burgundy with a gold border; middle, pressed state, darker burgundy with an inner shadow line; right, disabled state, dark grey #3A3A3A with a faded gold border. Bottom left: a blank dinner invitation card, portrait orientation, ivory #EDE3CC card stock, a fine gold Art Nouveau border, a round burgundy wax seal at the top centre, the centre completely blank, slightly rounded corners. Bottom right: a thin horizontal gold divider line with a small central floral ornament. Style: flat vector, clean geometric shapes, thin near-black #141012 outlines, no gradients, no texture. Background: plain flat light grey #DDDDDD everywhere. No text, no letters, no numbers, no watermark.
```

### 14. logo.png — le logo ☆ (paysage 2:1)
```
Game logo: the single word "CONVIVIUM" in capital letters, ornate Art Nouveau display lettering with elegant whiplash curves, letters in antique gold #C9A227 with a thin near-black #141012 outline. The letter V is shaped by two small elegant vampire fangs, with one small red #A01020 drop falling from the tip of one fang. The word is centered on one single line, perfectly horizontal, every letter spelled correctly: C-O-N-V-I-V-I-U-M. Flat vector, no gradients, no texture, no other text. Background: plain flat light grey #DDDDDD.
```

---

## Écrans ☆

### 15. menu_fond.png — écran titre (portrait 9:16)
```
Full illustration, portrait format 9:16, title screen of a mobile game. Scene: a long candlelit dinner table seen from a high angle (about 45 degrees), receding toward the top of the image. At the far end, a vampire count stands at the head of the table: slicked-back black hair, very pale skin, black cape with burgundy lining, tall stiff collar, raising a crystal glass of red wine with a faint smile. Eight elegant Belle Époque guests (Paris, 1895) sit on both sides, laughing and chatting, none of them looking at him: top hats, feathers, chignons, monocles, evening dresses. Warm gold candlelight on the table, deep burgundy and near-black shadows around. The top 25% of the image is a calm dark area for the game logo. Style: flat vector illustration, clean geometric shapes, thin near-black #141012 outlines, flat colours, no gradients except soft candle glow. Palette: deep burgundy #6B1E2A, near-black #141012, antique gold #C9A227, ivory #EDE3CC. No text, no watermark.
```

### 16. confrerie_fond.png — la boutique (portrait 9:16)
```
Full illustration, portrait format 9:16: interior of a secret Belle Époque apothecary shop in Paris, 1895, called the Brotherhood, front view. Tall dark wooden shelves covering the back wall, filled with rows of small corked glass vials glowing deep red. Behind a carved dark wood counter stands an ancient vampire shopkeeper: bald with long thin white hair on the sides, round dark-tinted spectacles, burgundy velvet waistcoat. Two candles on the counter, heavy burgundy velvet curtains at the sides. The bottom third of the image is the empty flat top of the counter, kept plain for interface panels. Style: flat vector illustration, clean geometric shapes, thin near-black #141012 outlines, flat colours, soft glow only around vials and candles. Palette: deep burgundy #6B1E2A, near-black #141012, antique gold #C9A227, ivory #EDE3CC. No text, no watermark.
```

### 17 à 21. Les 5 fins de saison (portrait 9:16, un fichier chacune)

Pour chacune, colle la scène, puis ce style commun juste après :
```
Full illustration, portrait format 9:16, Belle Époque Paris 1895. Style: flat vector illustration, clean geometric shapes, thin near-black #141012 outlines, flat colours, no gradients except soft light glows. Palette: deep burgundy #6B1E2A, near-black #141012, antique gold #C9A227, ivory #EDE3CC. The vampire count always has slicked-back black hair, very pale skin, a black cape with burgundy lining and a tall stiff collar. No gore, no blood, no text, no watermark.
```

**17. fin_torches.png** (défaite : la Rumeur)
```
Night. Seen from the street, low angle: a crowd of angry Parisian townspeople with torches and pitchforks gathers at the tall wrought-iron gates of an elegant mansion. In a single lit window on the upper floor, the small pale silhouette of the vampire count watches them. Orange torchlight below, dark blue-black sky above. Dramatic, slightly theatrical.
```

**18. fin_frenesie.png** (défaite : la soif)
```
Inside a dark dining room at night, seen from a high angle: the vampire count stands alone, both hands gripping the edge of a long table, head bowed, cape spread. Two chairs are knocked over, candles are blown out and smoking. Behind him, a tall window shows an enormous red full moon. Tense and dramatic.
```

**19. fin_cercle.png** (fin secrète : 2 complices)
```
A moonlit stone balcony overlooking the rooftops of Paris at night, seen from behind and slightly above. The vampire count stands in the middle, flanked by two pale, elegant companions in evening dress, a man and a woman. All three raise crystal glasses of red wine toward the city. Mysterious and triumphant.
```

**20. fin_gentilhomme.png** (fin secrète : aucune faute)
```
A glittering Belle Époque ballroom under huge crystal chandeliers, seen from a high angle. In the centre, the vampire count bows gracefully, one hand on his chest. Around him, high society in evening dress applauds, led by a stout prefect with a sash and medals. Warm golden light. Triumphant, slightly ironic.
```

**21. fin_survie.png** (fin normale)
```
Dawn on a snowy Paris avenue lined with bare trees and gas lamps, seen from a high angle. A black closed carriage pulled by two black horses drives away toward the pale horizon. In its window, a pale gloved hand draws a burgundy curtain shut. Calm, melancholic, quietly victorious.
```
