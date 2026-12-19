# EKÜP website handoff

**The editable website plays the 18-second Atelier cut.** The public Netlify demo plays the October 39.5-second Flow edit. The later photographic and specimen films are review material. The owner’s preferred direction is the photographic look of the 60-second Higgsfield original, edited to 15–20 seconds with brisk physical handoffs and four or five intentional scrolls.

## Start here

| What you want to do | Open |
| --- | --- |
| Brief the next assistant in one page | [Printable summary](<EKUP Website - Handoff Summary.pdf>) · [editable summary](<EKUP Website - Handoff Summary.md>) |
| Find or download any image, video, code file or supplied reference | [Search the local file index](<File index.html>) · [file manifest](<File manifest.csv>) · [visual and animation catalog](<Asset catalog.csv>) |
| Understand pages, scrolling, purchase paths, layout and fonts | [Website implementation and verification](<Site implementation.md>) |
| See the site’s active film | [Desktop Atelier](project/outputs/ekup-demo/public/assets/film/ekup-atelier.mp4) · [mobile Atelier](project/outputs/ekup-demo/public/assets/film/ekup-atelier-mobile.mp4) |
| Review the latest photographic direction before choosing a cut | [Reconstructed 16-second edit](<recovered-media/Cinematic reconstruction/EKUP-Cinematic-Hero-16s-reconstructed.mp4>) · [film history and physical continuity issues](<Film history and open issues.md>) |
| Trace references, generation settings and decisions | [Visual direction guide](<Visual directions and prompts.md>) · [exact still prompts](<ImageGen production prompts.md>) · [Flow prompts](<Flow prompt library.md>) · [Higgsfield job settings, exact prompts and edit settings](<Film production record.json>) · [asset-to-prompt map](prompt-map.json) |
| Inspect the production history | [Recovered authoring scripts](recovered-authoring/README.md) · [prior release ZIP member index](<Prior ZIP contents.csv>) · [original technical and creative notes](project/outputs/ekup-demo/docs/) |
| Compare the hosted demo with the source | [Public October demo](https://incredible-jalebi-ef103a.netlify.app/) · [matching October deployment files](project/outputs/EKUP-Yayin-Paketi/) · [current editable source](project/outputs/ekup-demo/) |

## Open the editable site

Unzip the full handoff first. From the folder containing this guide, serve the supplied production build locally. This loads the video, fonts, shaders and all four routes using their expected site-root URLs.

```sh
python3 -m http.server 4321 --bind 127.0.0.1 --directory project/outputs/ekup-demo/dist
```

Open [the local homepage](http://127.0.0.1:4321/), [Story](http://127.0.0.1:4321/story/), [Products](http://127.0.0.1:4321/products/) or [responsive preview](http://127.0.0.1:4321/preview/). To edit, stop the preview server and use Node 22.19 or later.

```sh
cd project/outputs/ekup-demo
npm ci
npm run dev
```

The project includes its lockfile. Use `npm run build` for a new static release. A clean install and production build passed on November 22, 2026. There are also historical single-file HTML previews, plus their validation reports, under [project outputs](project/outputs/). The owner previously reported missing motion in a double-click export. Use the supplied HTTP build when assessing the experience.

## Where to make a change

- **Hero playback and timing** — [chapter text and time cues](project/outputs/ekup-demo/src/scripts/film-copy.js), [gesture and video controller](project/outputs/ekup-demo/src/scripts/video-story.js), [background edge colors](project/outputs/ekup-demo/src/scripts/film-backdrop.js) and [desktop and mobile media](project/outputs/ekup-demo/public/assets/film/). Copy and buttons are HTML layers over the footage.
- **Art direction and shopping** — use the [site implementation guide](<Site implementation.md>) for the theme, fonts, page components and checkout behavior. [Product data](project/outputs/ekup-demo/src/scripts/products.js) drives the three family tiles and four SKUs. [Cart code](project/outputs/ekup-demo/src/scripts/commerce.js) implements the local demo bag and simulated checkout.
- **Product claims** — review the [research notes](project/work/coffee-evidence.md), [quality evidence](project/outputs/ekup-demo/docs/QUALITY-STORY-EVIDENCE.txt), [package audit](project/work/packaging-audit.md) and [original packaging artwork](project/outputs/EKUP-SWISS-VISUALS/05-original-packaging/). Confirm growing origins, lot data, processing, final English labels and real prices with the supplier. Inventory held in the U.S. is the owner’s stated fulfillment plan. Honest quality copy and a clear purchase path are central to the brief.
- **Film acceptance** — the cherry should release a green seed. It must land at the scale of the beans in the hopper. Keep downward momentum as roasted beans exit. Retain the grinder stage and show the correct material entering each pack. Preserve packaging identities and hold the sealed packs on stone for the shopping controls. Check the finales on both screen sizes. See the [five-stop flow and prior failures](<Film history and open issues.md>).
- **Launch dependencies** — connect Shopify variant IDs and checkout, confirm U.S. fulfillment and shipping, replace sample prices and policies, and approve the final media and claims. Review the provenance and consent rules before connecting real activity notices. Demo notices, purchases, supplier language and third-party visual references are development material.

## How to read the records

The file index and CSVs cover the current code, compiled site, successive demos, historical ZIP-only members, reference inputs, film takes and edits, QA captures, font licenses, production scripts and design assets. A hash identifies byte-identical copies stored under different names. The asset catalog includes concepts discussed without a dedicated output, each marked as a direction. The catalog and file index can be opened after extraction without an internet connection.

The exact ImageGen requests and recovered Higgsfield job inputs are included. For the externally produced Flow footage, the library preserves the exact instructions shared for generation and revisions. The final text and settings actually entered in the owner’s Flow account could not be verified. When an asset is a design reference, website capture or derivative, the catalog identifies its provenance instead of assigning it a generation prompt.

The photographic reconstruction was assembled for this handoff from archived film and edit instructions. It was decoded and checked as a review film. It has not been approved as a replacement for the hero. Installation dependencies can be recreated from the lockfile. The handoff omits build caches, private sign-in links, unrelated browser content and raw conversations. Source artwork and third-party inspiration retain their original ownership. Commercial clearance for third-party inspiration is unverified.
