# Convivium : prompts pour générer les visuels

Tout ce dont le jeu a besoin pour la version 1 (demeure de Paris uniquement, B20).
Les prompts sont en anglais : les générateurs d'images le comprennent mieux.

## Mode d'emploi

1. **Commence par l'image de référence (section 1).** Elle fixe le style. Ensuite, donne-la en référence à chaque génération (Midjourney : `--sref` avec son lien ; ChatGPT / Gemini : « même style que cette image », en la joignant).
2. **Ajoute le bloc de style** à la fin de chaque prompt : bloc A pour les personnages, meubles et plats ; bloc B pour les icônes d'interface.
3. **Fond :** si ton outil propose « fond transparent », coche-le. Sinon, garde le fond gris uni demandé dans le prompt : je le retirerai.
4. **Planches :** plusieurs objets sur une même image, bien séparés dans une grille. C'est voulu : le style reste cohérent et je découpe ensuite.
5. **Taille :** carré 1024 × 1024 sauf mention contraire. Je redimensionne moi-même.
6. **Rangement :** mets chaque image dans le dossier `assets_bruts/` du projet, avec le nom de fichier indiqué (ex. `assets_bruts/tetes_femmes.png`).
7. Les générateurs écrivent mal le texte : aucun prompt n'en demande, sauf le logo. Les textes du jeu seront écrits par le code.

Priorité : ★ = indispensable pour l'habillage (étape 6), ☆ = utile, peut attendre.

---

### Bloc de style A (personnages, meubles, plats, décor)
```
Flat vector illustration, clean geometric shapes, bold simple silhouettes, no gradients, no texture, only subtle single-tone shading, thin dark outline. Belle Époque Paris, 1895. Strict palette: deep burgundy #6B1E2A, near-black #141012, antique gold #C9A227, ivory #EDE3CC, plus muted natural skin tones. Elegant, slightly humorous, mysterious mood. Isolated on a plain flat light grey background (#DDDDDD), no cast shadow on the ground, no text, no watermark.
```

### Bloc de style B (icônes d'interface)
```
Flat vector game icon, front view, centered, bold readable silhouette, consistent stroke width, antique gold #C9A227 symbol on a deep burgundy #6B1E2A round badge with a thin ivory #EDE3CC rim, Art Nouveau elegance, readable at 48 pixels, plain flat light grey background (#DDDDDD), no text, no watermark.
```

---

## 1. Image de référence de style ★

**`ref_style.png`** (format portrait 9:16)
```
Mobile game screenshot, portrait, top-down view of an elegant Belle Époque dinner table in a Paris mansion, 1895. A long table with an ivory tablecloth, a floral centerpiece, plates and crystal glasses. Eight guests seated, four per side, each drawn as a round head seen from high above with layered accessories: top hat, curled moustache, hair bun, round spectacles, ostrich feather, monocle. A vampire count in a black cape with a high collar stands behind one guest's chair. Around the table, small square floor tiles in dark grey, amber and deep red. Ornate Art Nouveau interface frames at the top and bottom. Flat vector art, palette strictly burgundy, black, gold and ivory.
```

---

## 2. Personnages (vue de dessus, plongée) ★

Dans le jeu, chaque invité est une tête ronde vue d'en haut, sur laquelle on superpose des accessoires. La pâleur est ajoutée par le code (teinte plus blanche) : génère des visages de teint normal.

**`tetes_femmes.png`** ★
```
Sprite sheet, 3 columns by 2 rows, six female heads of Belle Époque dinner guests, seen from high above at a steep angle (about 70 degrees) so the top of the head and a little of the face are visible. Each head is round, the same size, centered in its cell, with generous empty space around it. No hats, no jewelry. Hairstyles: high chignon, updo with ribbon, curled short bob, braided crown, low bun with a comb, grey bun of an older lady. Varied hair colors: black, auburn, blonde, brown, grey, chestnut.
```
*+ bloc A*

**`tetes_hommes.png`** ★
```
Sprite sheet, 3 columns by 2 rows, six male heads of Belle Époque dinner guests, seen from high above at a steep angle (about 70 degrees) so the top of the head and a little of the face are visible. Each head is round, the same size, centered in its cell, with generous empty space around it. No hats, no facial hair. Hairstyles: bald crown with side hair, slicked side parting, short curly hair, receding grey hair, pomaded centre parting, short red hair.
```
*+ bloc A*

**`chapeaux.png`** ★
```
Sprite sheet, 3 columns by 2 rows, six Belle Époque hats seen from high above at a steep angle, each sized to fit on a round head, centered in its cell, generous spacing: black top hat, bowler hat, wide lady's hat with an ostrich feather, small tilted lady's hat with a short veil, officer's kepi, straw boater with a black ribbon.
```
*+ bloc A*

**`accessoires.png`** ★
```
Sprite sheet, 4 columns by 3 rows, twelve small accessories for Belle Époque characters seen from high above at a steep angle, each centered in its cell, generous spacing, sized to sit on a round head: curled waxed moustache, thick walrus moustache, pointed goatee, round spectacles, pince-nez, monocle with a gold chain, single ostrich feather, flower hair pin, pearl necklace, black bow tie, white lace collar, small jeweled tiara.
```
*+ bloc A*

**`roles.png`** ★ (les 2 rôles spéciaux de la version 1)
```
Sprite sheet, 2 columns by 1 row, two role accessories for round character heads seen from high above at a steep angle, centered, generous spacing: left, a doctor's set (stethoscope around the neck and a small black doctor's bag); right, a priest's set (black skullcap, white clerical collar and a small silver cross on the chest).
```
*+ bloc A*

**`comte.png`** ★ (l'hôte, joué par le joueur)
```
Sprite sheet, 3 columns by 1 row, the same vampire count seen from high above at a steep angle, centered, generous spacing: slicked black hair, very pale skin, black cape with burgundy lining and a tall stiff collar, gold clasp. Pose 1: standing still. Pose 2: leaning discreetly over the back of a chair as if whispering, elegant, not gory, no blood. Pose 3: seated in a grand armchair, hands folded.
```
*+ bloc A*

**`portraits.png`** ☆ (pour le menu et la boutique, vue de face)
```
Two bust portraits side by side, front view, Belle Époque poster style: left, the vampire count, pale, black slicked hair, high collar, faint knowing smile, holding a crystal glass of red wine; right, an ancient vampire shopkeeper, bald, long white side hair, round smoked glasses, velvet waistcoat, standing among glowing glass vials.
```
*+ bloc A (fond gris)*

---

## 3. Mobilier et décor (vue de dessus) ★

**`table_paris.png`** ★ (format portrait, 1024 × 1792)
```
A long rectangular dining table seen exactly from above (orthographic top-down), vertical orientation, proportions about 2 wide by 4.5 long, ivory damask tablecloth with a thin gold embroidered border hanging slightly over the edges, completely empty: no plates, no objects.
```
*+ bloc A*

**`bouquet.png`** ★ (le surtout de table, qui coupe les regards)
```
A low floral table centerpiece seen exactly from above, wide oval shape about twice as wide as it is deep, dark red roses, white lilies and ivy spilling from a long silver bowl.
```
*+ bloc A*

**`chaises.png`** ★
```
Sprite sheet, 2 columns by 1 row, seen exactly from above: left, a Belle Époque dining chair with a carved dark wood frame and a burgundy velvet seat; right, a grand host's armchair, taller back, gold carvings, burgundy velvet.
```
*+ bloc A*

**`couverts.png`** ★
```
Sprite sheet, 3 columns by 1 row, place settings seen exactly from above: left, a full setting with an ivory porcelain plate with a gold rim, silver cutlery, a crystal wine glass and water glass; middle, the same with a half-eaten plate of food; right, the same with an empty plate and a red wine glass knocked over.
```
*+ bloc A*

**`salle_paris.png`** ★ (fond d'écran du dîner, format portrait 9:19.5, 1024 × 2218)
```
A grand Belle Époque dining room in a Paris mansion seen exactly from above, portrait format: dark parquet floor, a large burgundy carpet with gold Art Nouveau patterns in the centre, the edges of the room with a marble fireplace at the top, tall candelabras in the four corners and heavy burgundy curtains on the sides. The centre of the carpet is left completely empty (a table will be placed there). Dim warm candlelight.
```
*+ bloc A, mais remplace « Isolated on a plain flat light grey background » par « full scene, no background »*

---

## 4. Plats du menu (vue de dessus) ★

Les 8 plats de la version 1, plus le plat par défaut (gratuit, sans effet).

**`plats.png`** ★
```
Sprite sheet, 3 columns by 3 rows, nine Belle Époque dishes seen exactly from above, each on its own serving piece, centered in its cell, generous spacing: champagne coupes on a silver tray; oysters on crushed ice on a round platter; caviar in a silver tin with blinis; a roast duck with bright blue flambé flames; venison stew in a copper pot; a tall croquembouche (pièce montée) with spun sugar; small glasses of calvados with a scoop of apple sorbet (trou normand); a porcelain teacup of tisane with a red poppy flower beside it; a simple bowl of soup with bread (plain default dish).
```
*+ bloc A*

---

## 5. Interface ★

**`icones_actions.png`** ★ (barre d'actions en bas de l'écran)
```
Icon sheet, 3 columns by 2 rows, six game action icons, each in its own badge, generous spacing: two elegant vampire fangs (bite); a speech bubble with a flourish (start a conversation topic); a wine glass (serve wine); a flame rising from a serving dish (incident); an hourglass (wait); crossed fork and knife (pretend to eat).
```
*+ bloc B*

**`icones_raisons.png`** ★ (petites icônes de 16 px au bout des flèches de regard)
```
Icon sheet, 3 columns by 2 rows, six ultra-minimal pictograms readable at 16 pixels, ivory symbols on a near-black circle, thick strokes, no detail: a speech bubble, a wine glass, a plate seen from above, an open eye, a die showing three dots, a star.
```
*+ bloc B (remplace la ligne des couleurs par « ivory on near-black »)*

**`icones_sujets.png`** ★ (les 8 sujets de conversation)
```
Icon sheet, 4 columns by 2 rows, eight conversation topic icons, each in its own badge, generous spacing: an opera mask with a lyre (opera); a curled hunting horn (hunting); a Belle Époque electric tramway car (politics); a lady's folding fan hiding a whisper (gossip); a compass over a globe (travel); a brass magnifying glass with a glass flask (science); a painter's palette with a brush (art); a stack of gold coins on a ledger (business).
```
*+ bloc B*

**`icones_jauges.png`** ★ (haut de l'écran et fiches)
```
Icon sheet, 4 columns by 2 rows, eight small game interface symbols, each in its own badge, generous spacing: a drop of blood (thirst); a small corked glass vial of blood (currency vial); a burning torch (rumor); a wine bottle; a white drop (paleness); a small eye with a raised eyebrow (suspicion); a silver serving cloche (course); a skull with a red cross mark (danger, death warning).
```
*+ bloc B*

**`icones_services.png`** ★ (les 4 pastilles de service)
```
Icon sheet, 4 columns by 1 row, four dinner course icons, each in its own badge: a soup tureen (starter); a silver cloche (main course); a slice of layered cake (dessert); a small liqueur glass (digestif).
```
*+ bloc B*

**`icones_ameliorations.png`** ☆ (boutique, étape 4)
```
Icon sheet, 4 columns by 2 rows, eight manor upgrade icons, each in its own badge, generous spacing: a crystal chandelier; a butler's white glove holding a small bell; a powder puff with a compact; a seating chart card with small circles; a cellar door with an iron key; a folding screen with Art Nouveau panels; a small bottle of smelling salts; a wine rack full of bottles.
```
*+ bloc B*

**`cadres.png`** ★ (panneaux et boutons, découpés en 9 morceaux par le code)
```
Game interface kit, Art Nouveau style, laid out with generous spacing on one sheet: a large empty rectangular panel with a burgundy fill, a gold whiplash-curve ornament in each corner and a thin gold border; a rectangular button in its normal state (burgundy with gold border); the same button pressed (darker burgundy, inset); the same button disabled (dark grey, faded gold); a thin horizontal gold divider with a small central ornament. Front view, flat, no text.
```
*+ bloc B (sans le badge rond)*

**`logo.png`** ☆
```
Game logo, the single word "CONVIVIUM" in ornate Art Nouveau display lettering, antique gold with a thin black outline, a pair of small elegant fangs integrated into the letter V, a discreet drop of red falling from one fang. Centered, plain flat light grey background.
```
*Si le texte sort déformé, je l'écrirai avec une police dans le code.*

---

## 6. Écrans ☆

**`menu_fond.png`** ☆ (écran titre, portrait 9:19.5)
```
Title screen key art, portrait format: a vampire count standing at the head of a long candlelit dinner table, raising a crystal glass of red wine, eight elegant Belle Époque guests laughing around the table, none of them noticing his fangs. Seen from a high angle. Dark burgundy shadows, warm gold candlelight. Empty space at the top for the game logo.
```
*+ bloc A (« full scene, no background »)*

**`confrerie_fond.png`** ☆ (boutique, étape 4)
```
Interior of a secret Belle Époque apothecary shop, the Brotherhood: dark wooden shelves full of glowing red glass vials, an old vampire shopkeeper behind a carved counter, candlelight, velvet curtains. Portrait format, empty counter area in the lower third for interface panels.
```
*+ bloc A (« full scene, no background »)*

**`carte_invitation.png`** ☆ (choix des invités, étape 4)
```
A blank Belle Époque dinner invitation card, front view, ivory card stock with a fine gold Art Nouveau border, a burgundy wax seal at the top, the centre completely blank for text, slightly rounded corners.
```
*+ bloc A*

**Les 5 fins de saison** ☆ (portrait 9:16, un fichier chacune)

- **`fin_torches.png`** (défaite, Rumeur à 10)
```
Night scene: angry Parisian villagers with torches and pitchforks gathering at the gates of an elegant mansion, a lone pale figure watching from a lit upper window. Belle Époque, dramatic, slightly theatrical.
```
- **`fin_frenesie.png`** (défaite, soif)
```
The silhouette of a vampire count alone in a dark dining room, gripping the edge of the table, an enormous red moon behind the tall window, overturned chairs. Dramatic, elegant, no gore, no blood.
```
- **`fin_cercle.png`** (fin secrète, 2 complices)
```
A vampire count on a moonlit balcony overlooking Belle Époque Paris, flanked by two pale elegant companions in evening dress, all three raising crystal glasses. Mysterious and triumphant.
```
- **`fin_gentilhomme.png`** (fin secrète, aucune faute)
```
A vampire count bowing gracefully in a glittering ballroom, the prefect and high society applauding him, chandeliers blazing. Warm, triumphant, slightly ironic.
```
- **`fin_survie.png`** (fin par défaut)
```
At dawn, a black carriage leaving Belle Époque Paris along a snowy avenue, a pale gloved hand drawing the curtain closed. Calm, melancholic, quietly victorious.
```
*+ bloc A (« full scene, no background ») pour les 5*

---

## Pas besoin pour l'instant

- Demeures Bourgogne et Venise, miroir, chandeliers : après la version 1 (B20).
- Chasseur, comtesse, gazette : après la version 1.
- Les flèches de regard, la carte de chaleur, les points de méfiance et les gouttes de pâleur : dessinés par le code, ils doivent rester nets à toutes les tailles.
