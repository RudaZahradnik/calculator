# Provident Calculator Generator

## Version 15

The Teamtailor heading-font rule is now part of the actual exported CSS template in `app.js`, so every newly generated CSS file includes it automatically. The generator preview CSS also contains the same rule.

## Version 14

Generated calculator CSS now keeps Nunito for body and UI text while allowing the main calculator headings to inherit the Teamtailor heading font through `--company-header-font-family`. If the Teamtailor variable is unavailable, the headings fall back to Nunito.

## Version 13

The editor and preview now use a true 50/50 split inside the available workspace width, with a fixed 32px column gap. The previous fixed 520px + 960px columns overflowed because they did not account for the workspace padding, which caused the preview to overlap the editor. Both columns now use `minmax(0, 1fr)` and `width: 100%` so they cannot overflow their grid tracks.

## Version 12

The main workspace now uses fixed desktop dimensions instead of percentage/fr-based columns: 520px editor + 32px gap + 960px preview, with a 1512px maximum content width. Below 1050px viewport width, the two areas stack vertically. This keeps a deterministic gap and prevents the preview from overlapping the editor.

## Version 11

The desktop layout now uses explicit `calc(35% - 16px)` and `calc(65% - 16px)` tracks with a 32px gap. This makes the visible space between the editor and preview deterministic instead of relying on fractional grid tracks.

## Version 10

The main desktop grid now uses a true 35fr / 65fr split with a separate 28px column gap. This guarantees that the gap is preserved and is not accidentally included in either column.

## Version 9

The desktop editor/preview layout now calculates the 35% and 65% columns from the available width after the 28px column gap. This preserves a real, visible gap between the editor and preview as the browser becomes narrower. The two columns stack below 1000px.

## Version 8

The live preview now behaves like a scaled mock-up of the final calculator.

The calculator keeps its internal desktop composition instead of reflowing its cards into awkward narrow layouts. When the available preview area becomes smaller, the entire calculator is proportionally scaled down so it fits inside the preview without affecting the editor on the left.

This scaling applies only to the Generator preview. The generated calculator code remains responsive for the final website.


## Version 7

This version includes improved responsive behaviour. The editor fields collapse before the desktop 35/65 layout becomes too narrow, and the editor/preview stack earlier on smaller screens.

## What is this?

A simple local web tool for creating a localised Provident commission calculator and generating the files needed for Teamtailor or another CMS.

It lets you:
- choose a market, locale and currency
- edit all visible calculator texts
- add or remove any number of commission tiers
- set time, commission and Top Performer values
- add or remove benefits
- set CTA text and URL
- preview the calculator live
- generate HTML, CSS and XLSX
- generate a complete ZIP package

## Run the generator

1. Extract the ZIP.
2. Open `index.html` in Chrome, Edge or Firefox.
3. No installation or Vercel is required for local use.

## Market & settings

Choose the market, locale, currency, XLSX filename and CTA target. The country presets are starting points only. Replace demo values with approved local content.

## Content & translations

Every visible text is editable, including headline, subtitle, labels, disclaimer, Top Performer text and CTA.

## Commission tiers

Each tier contains:
- Client range
- Time label
- Commission
- Top Performer

Use **Add tier** to add rows and `×` to remove them. The calculator slider automatically adapts to the tier ranges.

## Benefits

Use **Add benefit** to add as many benefits as required. Each benefit is one row.

## XLSX data source

The generated XLSX contains three sheets:

### Tiers
`Client range | Time | Commission | Top performer`

### Benefits
One benefit per row.

### Texts
`Key | Value`, containing the visible text, CTA settings, locale and currency.

Keep the sheet names and expected columns unchanged.

## Hosting the XLSX

Teamtailor is not used to host the XLSX. Upload the market XLSX to Sanity or another public HTTPS host.

After upload, copy the public XLSX URL.

## Connecting the XLSX to the HTML

In the generated HTML, find:

`PASTE_PUBLIC_XLSX_URL_HERE`

Replace it with the public XLSX URL, for example:

`const DATA_URL='https://cdn.sanity.io/files/.../Calculator_Data_CZ.xlsx';`

## Teamtailor

1. Open the relevant website.
2. Open the target page.
3. Go to **Components**.
4. Choose the custom HTML component.
5. Paste the generated HTML into the HTML field.
6. Paste the generated CSS into the CSS field.
7. Preview and publish.

The XLSX itself is hosted separately and is loaded by the calculator.

## Other CMS platforms

The same principle applies: host the XLSX at a public HTTPS URL, then insert the generated HTML snippet and CSS into the CMS. The exact fields depend on the CMS.

## Updating values later

For normal commission-data changes:
1. Edit the XLSX.
2. Keep the sheet names and columns unchanged.
3. Replace the hosted XLSX.
4. Keep the same public URL where possible.

The calculator will use the updated data when it loads the XLSX. You should not need to rewrite the HTML for ordinary data changes.

## CTA

Set the CTA text, URL and target in the generator. Use the approved recruitment/application URL for the market.

## Pre-publish checklist

- [ ] Translations approved
- [ ] Client ranges approved
- [ ] Time labels approved
- [ ] Commission values approved
- [ ] Top Performer values approved
- [ ] Currency and locale correct
- [ ] Benefits correct
- [ ] CTA text and URL correct
- [ ] XLSX hosted at a public HTTPS URL
- [ ] Correct XLSX URL added to generated HTML
- [ ] HTML and CSS inserted into Teamtailor/CMS
- [ ] Slider tested
- [ ] + / − buttons tested
- [ ] Commission and Top Performer values tested
- [ ] CTA tested
- [ ] Desktop and mobile tested

## Troubleshooting

### Wrong commission
Check the tier ranges, tier order and Commission column in the XLSX.

### XLSX changes are not visible
Confirm the hosted file was replaced, the public URL is correct and browser/CDN caching is not showing an old copy.

### XLSX does not load
Make sure the URL is HTTPS, publicly accessible without login, and points to a valid XLSX file.

### Styling is missing
Make sure the generated CSS was pasted into the CMS CSS field.

### CTA does not work
Check the CTA URL in the generator and in the generated HTML.

## Recommended workflow

`Generator → translate and configure market → enter approved data → preview → Generate package → upload XLSX to Sanity → add XLSX URL to HTML → paste HTML + CSS into Teamtailor → test → publish`

Local market teams should normally only need the Generator and the XLSX. They should not need to edit JavaScript or CSS.


## Version 16

The calculator now uses weekly time commitment as the slider metric. Tier matching is based on the `Weekly time` column in the XLSX, while the client-volume range is displayed as supporting information. Benefits are displayed in a dedicated box on the left side, below the slider statistics. The result card keeps commission, top performer and CTA on the right.


## Version 17

Fixed the slider data source so the slider range and tier matching are calculated from the `Weekly time` column. This is the hours-per-week version shown in the reference design.


## Version 18

The slider endpoint labels are now explicitly readable. Benefits have been moved to the left column directly below the disclaimer in both the generator preview and the exported calculator. The benefits heading is also editable in Content & translations.


## Version 19

The result card no longer stretches to match the taller left column. It now sizes to its own content, leaving balanced padding below the CTA instead of an empty extended area.

## Version 20

Added a subtle CTA hover animation. The button gently lifts, gets a soft shadow and slightly increases brightness on hover, then returns to its normal position on click. The same animation is included in the generator preview and every exported calculator CSS file.

## Version 21

Added editable slider endpoint labels to Content & translations:
- Slider minimum label
- Slider maximum label

These labels are independent from the calculated slider limits and are included in exported HTML. Existing configurations receive sensible labels automatically when the fields are missing.

## Slider endpoint labels

The generator now exposes two separate editable fields under **Content & translations**:
- **Slider minimum label (shown below slider)**
- **Slider maximum label (shown below slider)**

These are **display labels only**. They are intentionally independent from the actual slider limits, which are calculated automatically from the `Weekly time` values in the commission tiers.

The field formerly labelled **Client question** is now labelled **Time commitment question**, because the slider represents weekly time commitment rather than client count.


## Version 23

Fixed exported HTML/JS, slider endpoint handling, and time-commitment wording across all market presets.

## Version 24

Added automatic responsive fitting for the two statistic values inside the calculator cards. Long values such as `25–37,5 h/týden` or long client-range labels are kept inside the card's existing padding and automatically reduce their font size when the available width becomes smaller. A ResizeObserver refits them when the calculator changes size.

## Version 25

Fixed open-ended final tiers such as `37.5+ hrs/week`. The final tier is now selected when the slider reaches its minimum value, while the slider itself still ends at that finite value. This prevents the previous tier from incorrectly remaining active at the maximum.

## Version 26

Fixed tier selection so **commission tiers are completely independent of the slider endpoint labels**.

The calculator now uses the minimum value defined in each tier's `Weekly time` field to determine which tier is active. When the slider reaches an exact boundary, the later tier wins. For example:
- 15 → tier 1
- 15–25 → tier 2
- 25–37.5 → tier 3
- 37.5+ → tier 4

The visible minimum/maximum labels under the slider remain purely display text and cannot affect tier selection.

## Version 27 fix

The generated HTML now contains the corrected tier-selection logic as well as the generator preview logic.

Important: the slider endpoint labels are display-only. They do not determine which tier is active. The tier is selected from the minimum value in each tier's **Weekly time** field.

The generated HTML also handles an open-ended final tier such as `37.5+` correctly.

## Version 28 final correction

The previous V28 build still contained an older range parser in the generator. This has now been corrected as well.

The slider is **not** generated from the text labels below it. It is generated from the tier data:
- each tier's `Weekly time` minimum creates a slider boundary
- the final `+` tier uses its minimum as the final slider position
- labels below the slider are display-only

Therefore four tiers produce four logical tier states, with the last tier active at the final position.

## Version 29

Fixed the lowest slider position. When the first two tiers share the same minimum value (for example `15` and `15–25`), the exact minimum now activates **Tier 1**. Tier 2 becomes active after the first slider step above the minimum.

This keeps the lowest tier visible while preserving all subsequent tier transitions.

## Version 30

Fixed the remaining lowest-tier selection issue. The first tier now explicitly owns the exact minimum slider value. A later tier with the same minimum becomes active only after the slider moves above that minimum.

Example:
- 15.0 → Tier 1
- 15.5 → Tier 2
- 25.0 → Tier 2
- 25.5 → Tier 3
- 37.5 → Tier 4

Slider endpoint labels remain display-only and do not affect any of this logic.

## Version 31

Fixed the highest-tier boundary. The final tier is now activated when the slider reaches its exact minimum value.

For the four-tier example:
- 15.0 → Tier 1
- 15.5–24.5 → Tier 2
- 25.0 → Tier 2
- 25.5–37.0 → Tier 3
- 37.5 → Tier 4

This avoids losing either endpoint while keeping intermediate shared boundaries predictable.

## Version 32

Slider architecture changed to a tier-index model.

The slider is now completely independent of the numeric values in `Weekly time`:
- 1 tier = 1 slider position
- 4 tiers = 4 slider positions
- 7 tiers = 7 slider positions
- any number of tiers is supported

The slider selects a tier by index. The tier itself supplies client volume, weekly time, commission and Top Performer values.

The two endpoint labels under the slider remain presentation-only and are independently editable. They do not affect the number of slider positions or tier selection.

This removes all ambiguity around overlapping ranges such as `15 h/week` and `15–25 h/week`, and around open-ended values such as `37.5+ h/week`.

## Version 33

Fixed the generated calculator runtime.

The generated HTML now includes its own `money()`, `fmt()` and responsive stat-value fitting helpers. Previously these helpers were available in the generator itself but were missing from the generated snippet, which caused JavaScript execution to stop before commission and Top Performer values were rendered.

Also:
- slider movement is now exactly one tier per step
- preview slider uses whole tier positions
- commission and Top Performer values render correctly
- long values in the Time / Client stat boxes automatically reduce their font size to fit while preserving the box padding
- the stat boxes keep their internal spacing on smaller layouts

## Version 34

Added a Desktop / Mobile switch to Live Preview.

- Desktop shows the full-width calculator at its 1180px design width and scales it to fit the preview area.
- Mobile renders the calculator using a 390px mobile layout and the same responsive rules used by the published calculator.
- The switch affects preview only. It does not change the generated HTML/CSS.

## Version 35 - Provident Design System

The calculator keeps the same functionality and data logic, but its visual styling now follows the supplied Provident design-system references.

- Primary blue: `#0063E8`
- Primary black: `#1A1A1A`
- White 600 border: `#D3D3D3`
- White 1000 text: `#747476`
- 10px corner radius
- Teamtailor/company heading font for headings when available
- Nunito for general calculator text
- Blue slider and primary button states
- Green retained as an accent for the indicative badge and top-performer amount
- Reduced shadows
- Desktop/Mobile Live Preview remains available

## Typography / branding font

The generator package includes `Branding-Semibold.otf`.

- The **local Generator UI preview** loads this font locally and uses it for calculator headings.
- **Nunito** is loaded from Google Fonts for general calculator text.
- The **generated Teamtailor/CMS calculator does not embed the Branding font**. Its headings use `var(--company-header-font-family, 'Nunito')`, allowing Teamtailor's existing brand heading font to be inherited automatically.
- General calculator text uses Nunito.
- Keep `Branding-Semibold.otf` in the same folder as `index.html` when running the generator locally.

## Version 37 - Redesign podle layoutů 1440 px a 375 px

Vzhled kalkulačky byl kompletně přestavěn podle nových návrhů (Layout 1440–1024 px a Layout 639–375 px). Datová logika (tiery, XLSX, slider po jednotlivých tierech) zůstává stejná.

**Desktop**
- Jeden rámeček se šedým okrajem (#D3D3D3, radius 10 px), vlevo otázka, slider a statistiky jako řádky „label – hodnota“, pod nimi disclaimer.
- Vpravo karta „Commission estimate“ se zeleným štítkem nad pravým horním rohem, řádek měsíční provize + Top performer vedle sebe, benefity s modrými checkmark ikonami uvnitř karty a CTA jako pill tlačítko (50 px, Provident primary blue).

**Mobil**
- Oddělovací linka pod podtitulkem, bez vnějšího rámečku.
- Karta s provizí je hned pod statistikami (CTA už není až po dvou scrollech), disclaimer pod kartou a „What else you get“ se seznamem benefitů na konci.

**Technicky**
- Náhled v generátoru a exportovaný kód používají stejný markup (`calcMarkup`), stejné CSS (`CSS`) i stejný runtime (`provCalcRuntime`), takže náhled přesně odpovídá tomu, co se vloží do Teamtailoru.
- Přepnutí desktop/mobil je řešeno přes CSS container query (šířka kalkulačky do 799 px = mobilní rozložení), takže se kalkulačka přizpůsobí šířce sloupce v CMS, nejen šířce okna.
- Tlačítka +/− se na krajích slideru deaktivují; slider má `aria-valuetext`, částky jsou v `aria-live` oblasti.
- CSS resetuje styl range inputu, aby ho nerozbily globální styly CMS.
- Top performer popis (`top_performer_description`) se v novém designu nezobrazuje; zůstává v XLSX kvůli kompatibilitě. Nové pole „Benefits heading (mobile)“ je doplněno pro všechny trhy.

## Version 38 - Top performer tooltip

- Popis Top performera (`top_performer_description`) je zpět a zobrazuje se přes ikonu otazníku vedle popisku „Top performer“, podle Provident komponenty Tooltips.
  - **Desktop:** plain tooltip (bílý box s šedým okrajem) při najetí myší, při fokusu klávesnicí nebo po kliknutí. Zavře se klávesou Esc nebo kliknutím mimo.
  - **Mobil:** bottom sheet s úchytem, křížkem, nadpisem (= popisek Top performer), textem a tlačítkem pro zavření. Fokus se přesune do sheetu a po zavření se vrátí na ikonu. Zavírá se i klávesou Esc nebo klepnutím na ztmavené pozadí.
- Pokud je popis prázdný, ikona se nezobrazí.
- Nová editovatelná pole v Content & translations: **Top performer tooltip text** a **Tooltip close button (mobile)** (CZ „Zavřít“, EN „Close“, PL „Zamknij“, RO „Închide“, HU „Bezárás“).
- Popisek „Top performer“ je v normálním zápisu a zůstává editovatelný pro každý trh.
- Formát měny se dál řídí nastavením Locale + Currency daného trhu (např. `cs-CZ` + `CZK` → „9 000 Kč“, `en-GB` + `GBP` → „£300“, `pl-PL` + `PLN` → „2600 zł“).

## Version 39

- Badge „Orientační výpočet“ je protažený směrem dolů a schovaný za kartou (karta má vyšší z-index a bílé pozadí). Zaoblený roh karty tak už nenechává trčet ostrý roh badge; badge a karta působí jako jeden spojený prvek na desktopu i mobilu.
- Mobilní Live Preview: náhled se už neroztahuje na výšku rámečku, výška se počítá ze skutečné výšky kalkulačky a spodní okraj má volné místo (24 px).

## Version 40 - Typografie podle Provident type scale

Každý text v **Content & translations** (a text benefitů v panelu **Benefits**) má pod polem dva výběry:

1. **Styl textu**: H1–H6 nebo P (Body 24/20/18/16, Body Small 14, Label 12, Supportive 11, Small caps 14/11).
2. **Řez písma** pro P styly: Regular / Semibold / Bold. Nadpisy H1–H6 jsou vždy Branding Semibold.

Pod výběrem je vidět, jaký HTML tag se použije, jaké písmo a velikost (desktop / mobil).

| Styl | Písmo | Desktop | Mobil |
|---|---|---|---|
| H1 Headline Large | Branding Semibold | 48 / 100 % | 28 / 108 % |
| H2 Headline Regular | Branding Semibold | 40 / 108 % | 24 / 108 % |
| H3 Headline Small | Branding Semibold | 32 / 108 % | 20 / 120 % |
| H4 Title Large | Branding Semibold | 24 / 108 % | 18 / 112 % |
| H5 Title Regular | Branding Semibold | 20 / 120 % | 16 / 120 % |
| H6 Title Small | Branding Semibold | 18 / 112 % | 14 / 124 % |
| Body 24 / 20 / 18 | Nunito | 120 % | stejné |
| Body 16 | Nunito | 135 % | stejné |
| Body Small 14 | Nunito | 138 % | stejné |
| Label 12 / Supportive 11 | Nunito | 128 % | stejné |
| Small caps 14 / 11 | Nunito, verzálky, 4 % prostrkání | 138 % / 128 % | stejné |

**HTML tag vs. jen styl**
- Nadpis, podtitulek, otázka, nadpis karty, nadpis benefitů a disclaimer mění i HTML tag (`<h1>`–`<h6>` nebo `<p>`).
- Ostatní texty (popisky, badge, CTA, tooltip…) jsou uvnitř pevných prvků (tlačítko, odkaz, seznam), takže se mění jen jejich vzhled („style only“).

**Teamtailor**
- Nadpisové styly berou písmo z `--company-header-font-family` (Branding v Teamtailoru), body styly používají Nunito.
- Velikosti, výšky řádků a řezy jsou uložené přímo ve vygenerovaném CSS (třídy `pc-type-*` a `pc-w-*`), včetně mobilních velikostí. Teamtailor tedy dodává jen písmo, velikosti řídí CSS kalkulačky.
- Globální barvy a text-transform nadpisů z CMS jsou neutralizované, aby kalkulačka vypadala stejně jako v náhledu.

**Ukládání**
- Styly jsou součástí Export/Import configuration.
- Při přepnutí trhu zůstávají zachované.
- Do XLSX se neukládají, protože jsou pevně zapsané v HTML/CSS.

**Oprava:** desktopový Live Preview už nemá zbytečné prázdné místo pod kalkulačkou.

## Version 41 - Teamtailor limity (10 KB na blok / 20 KB na stránku)

**Nový postup vložení do Teamtailoru**
1. **CSS** vložte jednou do *Design settings → Custom CSS*. Platí pro celý kariérní web a pro všechny trhy, takže se nezapočítává do limitu bloku.
2. **HTML** vložte do bloku *Custom HTML* na stránce. Má cca 8,7 KB, limit je 10 KB.

**Úpravy CSS kvůli editoru Custom CSS** (hlásil „Chyba syntaxe“)
- `@container` nahrazeno klasickým `@media (max-width:799px)`. Mobilní rozložení se teď řídí šířkou okna prohlížeče.
- Přidán mezikrok `@media (max-width:1100px)` se zúženými odsazeními pro tablety a menší notebooky.
- Odstraněno `clamp()`, jednotky `cqw` a `:where()`.
- Barvy jsou zapsané přímo, bez CSS proměnných.
- Export je minifikovaný.
- Ověřeno proti CSS kontrole editoru Ace (novější i starší CSSLint verze): 0 chyb.

**Zmenšení HTML**
- JavaScript je minifikovaný. Čitelný zdroj je v `runtime.src.js`, do `app.js` se vkládá minifikovaná verze (`RUNTIME_MIN`).
- Ikony (checkmark, otazník, křížek) jsou přesunuté do CSS.
- Knihovna SheetJS se načítá jen tehdy, když je vyplněná URL XLSX souboru.

**V generátoru**
- V kroku 05 Generate je ukazatel velikosti HTML bloku vůči limitu 10 KB. Při přiblížení se k limitu zežloutne, po překročení zčervená.
- Live Preview dál přepíná desktop/mobil podle šířky náhledu.

## Version 42 - HTML i CSS pod 10 KB

- **HTML** cca 8,1 KB, **CSS** cca 9,5 KB, celkem cca 17,6 KB. Vejde se do limitu Teamtailoru (10 KB na blok, 20 KB na stránku) i v případě, že CSS není v Design settings, ale ve vlastním bloku.
- Kratší názvy tříd:
  - kořen `prov-calc` → `pcalc`,
  - `prov-calc__*` → `pc-*`,
  - typografie `pc-type-*` → `pt-*`, řezy `pc-w-*` → `pw-*`.
- Typografická pravidla jsou seskupená a odstraněné jsou duplicitní deklarace písma (velikost a řez řídí jen třídy `pt-*`/`pw-*`).
- Ikona otazníku a křížek jsou kreslené znaky v CSS, checkmark zůstává jako malé SVG v CSS.
- Exportované CSS je na jednom řádku (minifikované). Prošlo kontrolou CSS v editoru Ace: 0 chyb.
- Ukazatel velikosti v kroku 05 hlídá HTML blok, CSS blok i součet za stránku.
- **Pozor při aktualizaci:** staré HTML (v40 a starší) používá původní názvy tříd. HTML i CSS proto nahraďte vždy společně.
