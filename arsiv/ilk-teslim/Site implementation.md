# EKÜP website implementation

**The editable site currently plays the 18-second Atelier film. The public Netlify demo still plays the 39.5-second Flow film.** Later Higgsfield review cuts were developed separately. Changing a review MP4 on disk does not change the active hero or redeploy the site.

## Which version to open

| Version | Entry | Film and behavior |
|---|---|---|
| Latest editable and locally built site | [Astro source](project/outputs/ekup-demo/src/) · [built site](project/outputs/ekup-demo/dist/) | 18 s Atelier. One deliberate gesture starts one chapter and the video stops at its cue. |
| Public demo | [Open the Netlify storefront](https://incredible-jalebi-ef103a.netlify.app/) · [matching publish directory](project/outputs/EKUP-Yayin-Paketi/) | October 21 Flow release. Scroll position seeks through the original 39.5 s film. The site responded on November 22, 2026. Its client script matched the October package byte for byte, and the desktop MP4 served a byte-range request. |
| Double-click HTML | [October single-file site](project/outputs/EKUP-Website-Guncel.html) · [older single-file version](project/outputs/EKUP-Website-Offline.html) | Historical portable exports. The latest Astro build references assets from the site root and should be served over HTTP. The owner reported inconsistent video playback when sharing the single-file export. |

## Routes and shopping flow

| Entry | What the visitor gets |
|---|---|
| `/` | Header and logo, geographic intro on an eligible first entry, chapter film, shoppable final pose, four-item collection with family filters, Brew Guide, “Bring barista quality home” CTA, FAQ accordion and compact footer. |
| `/story/` | Direct replay of the same five-chapter film. It skips the geographic intro and returns to the regular home composition at the finish. |
| `/products/` | Separate catalog grid for Espresso, Filter and Turkish. Details and cart open as dialogs. Product modal deep links use a query such as `/products/?product=filter-ground`. |
| `/#collection`, `/#ritual` | Links to shopping or the Brew Guide. Entry through these anchors normally bypasses the film. Refreshing the homepage deliberately resets the story. |
| `/preview/` | Internal, no-index responsive viewer with 390, 768 and 1280 px presets, fit-to-width, and an iframe opening `/story/`. |

The header offers Shop Coffee, Our Products, Our Story and Brew Guide. The US / EN control opens market information. The lower-left demonstration notice alternates order-received and dispatched messages. It waits nine seconds after entering the shopping view, remains visible for about 7.5 seconds, and schedules subsequent notices 28–42 seconds apart. The film, dialogs, open mobile menu and hidden tabs suspend it. Closing the notice dismisses it for that tab session. [Layout](project/outputs/ekup-demo/src/components/Experience.astro) · [Activity notice](project/outputs/ekup-demo/src/scripts/activity-notice.js)

## Hero and interaction

The first homepage entry normally opens with a brief Three.js globe. Its local outlines and camera move from the U.S. toward Türkiye. The cinematic hero is a muted inline H.264 video, with separate HTML for headlines and shopping actions. Desktop features a centered, contained 16:9 composition with feathered edges, an interpolated studio backdrop and copy toward the left. Mobile places copy above the visual. The homepage’s completed stage shows a static product still, upper-right blossom art, an etched branch, clickable package regions and three Explore / Add to bag controls. [Stage](project/outputs/ekup-demo/src/components/VideoStory.astro) · [Layout rules](project/outputs/ekup-demo/src/styles/video-story.css)

| Current Atelier time | Chapter at that stop | Main copy |
|---:|---|---|
| 3.50 s | The cherry | Great coffee starts long before the roast. |
| 6.75 s | The seed | Character starts within. |
| 10.00 s | The roast | Roasted in Turkey. Made for your cup. |
| 14.50 s | The grind | A texture for each ritual. |
| 18.00 s | The collection | Premium. And accessible. |

A downward wheel gesture accumulates 18 normalized pixels. A 230 ms pause rearms the wheel so a trackpad’s momentum does not trigger several scenes. An upward swipe of at least 32 px, the visible next-chapter button, or Arrow Down / Page Down / Space can advance. Native playback runs to the next cue even if the hand stops moving. Additional advances during a chapter are ignored. The background samples the film’s edge colors four times per second to blend the stage into the page. The desktop cut is 1280 × 720. Viewports up to 760 px and browsers requesting data saving receive 960 × 540. Both are 24 fps. [Controller](project/outputs/ekup-demo/src/scripts/video-story.js) · [Gestures, replay and navigation](project/outputs/ekup-demo/src/scripts/main.js) · [Editable chapter copy](project/outputs/ekup-demo/src/scripts/film-copy.js)

The last cue or Skip to coffee moves the stage into the home hero and restores ordinary page scrolling. Scrolling back up shows the shoppable product still. Refresh or Our Story replays the opening. Session storage tracks completion. Hidden tabs suspend playback. Reduced-motion homepage entry can go straight to shopping; the explicit Story route can step through static stops. A media failure also allows the visitor to reach the collection.

## Design and build

- The visual system pairs Swiss grid discipline, small tracked labels and thin rules with Cormorant Garamond display typography, editorial italics and Manrope interface text. Fonts are served locally in Latin and Latin Extended WOFF2 subsets. [Typography](project/outputs/ekup-demo/src/styles/fonts.css)
- Main tokens are cream `#F3EEE4`, paper `#FAF6EE`, espresso ink `#30251F`, brown `#714B38`, copper `#A47C59`, wine `#87343C`, rule `#D9CEC0` and muted text `#72645B`. The SVG logo uses near-black `#231F20` and chestnut `#683934`. [Theme](project/outputs/ekup-demo/src/styles/premium.css) · [Brand SVG](project/outputs/ekup-demo/public/assets/logo.svg)
- The Brew Guide uses full-bleed photographic wallpaper. Coffee vessels sit left with the guide copy, brewing steps and tabs on the right at desktop widths. Smaller layouts rearrange the image and text vertically. The dark CTA has an orange warp pattern with 4×4 dithering, transparent base, shader speed 0.2 at rest and 0.6 on hover. It loads in view and respects reduced motion. [Brew Guide](project/outputs/ekup-demo/src/components/BrewGuide.astro) · [CTA shader](project/outputs/ekup-demo/src/scripts/cta-dithering.js)
- The locked build uses Astro 7.3.8 in static-output mode, HTML, CSS, browser JavaScript modules, GSAP 3.15.0, Three.js 0.186.1 and Paper Design Shaders 0.0.82. GSAP handles effects such as the intro fade and Brew Guide transitions. The hero chapter clock uses HTML video and `requestAnimationFrame`. Older Three.js process scenes and photo compositors remain in the source history. The CTA mounts the shader directly through JavaScript. [Package and commands](project/outputs/ekup-demo/package.json) · [Lockfile](project/outputs/ekup-demo/package-lock.json)
- From `project/outputs/ekup-demo/`, use Node 22.19 or later, `npm ci`, then `npm run dev` at `http://127.0.0.1:4321/`. For a release run `npm run build` and serve `dist/` from the web root. The supplied built folder can also be served directly with `python3 -m http.server 4321 --directory dist` from the site directory.

An isolated clean install from the lockfile and a production build using standard Node 22.19.0 succeeded on November 22. All four routes were generated. Vite reported a nonfatal chunk-size warning above 500 kB.

## Products, evidence and work still open

| Demo product | Format and size | Sample USD |
|---|---|---:|
| Espresso | Whole bean, 500 g | 18 |
| South America Filter | Whole bean, 250 g | 16 |
| South America Filter | Ground for drip, 250 g | 16 |
| MİRAS Turkish | Finely ground, 100% Arabica, 100 g | 12 |

The three hero packages represent three coffee families; the fourth catalog SKU is the ground Filter option. Espresso and whole-bean Filter should contain roasted whole beans. MİRAS should receive fine grounds. The site describes chocolate/dried-fruit and forest-fruit/vanilla as tasting notes. The catalog and sample prices live in one module. The local cart stores IDs and quantities, recalculates prices from the catalog, caps quantities at 20 per SKU and synchronizes across tabs. The checkout simulates an order, clears the bag, and discards form entries. [Catalog data](project/outputs/ekup-demo/src/scripts/products.js) · [Cart and checkout](project/outputs/ekup-demo/src/scripts/commerce.js)

The owner chose inventory held in the U.S., an on-site bag and eventual Shopify checkout. The prototype currently has no Shopify store connection, live inventory, payment processor, shipping calculator, real order notifications or fulfillment integration. The market selector, support and policy dialogs contain preview content. All routes have a no-index directive. Before commercial launch, confirm SKU and variant IDs, final English package artwork, tax/shipping, returns, consent for any real activity notices, support contacts and product claims. Roasting/packing in Türkiye is distinct from where the green beans grow. Specific farm, mineral, climate, supplier, sorting or quality-superiority claims still require evidence from the actual lots. [Existing quality notes](project/outputs/ekup-demo/docs/QUALITY-STORY-EVIDENCE.txt)

**Next approved edit.** Select a hero review cut first. Export desktop and mobile videos, a poster and the sealed-pack final still. Set the five cue ends to the actual frames in the selected cut, resample the edge colors in `film-backdrop.js` and align all three package hotspots and prices with its final shelf order. Recheck one input per chapter, keyboard, touch, reduced motion, replay, scrolling out of the finale, product details and bag on both widths. The older `assets/film/chapters.json` describes the Flow export; the active Atelier chapter values come from `film-copy.js`. Rebuild before replacing a hosted release. [Edge-color table](project/outputs/ekup-demo/src/scripts/film-backdrop.js) · [Hero controller](project/outputs/ekup-demo/src/scripts/video-story.js)
