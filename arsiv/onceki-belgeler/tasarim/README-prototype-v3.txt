EKÜP USA — local photographic concept-store demo (v3)

This is a working visual and interaction prototype for the separate EKÜP USA project. It is not a live store or a publicly hosted launch. No Shopify account has been created or connected, and no real orders or payments are processed. Trading projects, VPS infrastructure and unrelated accounts are not used. The current photographic layout, timing and interactions are under review.

RUN LOCALLY

Use Node.js 22.19 or later in the 22.x line, or Node.js 24.x, and npm. Open a terminal in this ekup-demo directory, then run:

  npm ci
  npm run dev

Open http://127.0.0.1:4321 in a browser. The development server binds to this computer's loopback address. Press Ctrl+C in the terminal to stop it. npm ci installs the versions recorded in package-lock.json and requires package-registry access on a fresh machine.

To build and inspect the static production output:

  npm run build
  npm run preview

Preview uses http://127.0.0.1:4321 as well; stop the development server before starting it. The build is written to dist/. Preview serves that local build; it does not publish or purchase hosting. Astro 7 preview may run as a detached process; use npx astro preview status and npx astro preview stop to inspect/stop it. Do not open generated HTML directly with file://, because the app uses root-relative asset paths.

WHAT IS INCLUDED

Static Astro 7.3.8 pages with a photographic Canvas 2D story and GSAP/ScrollTrigger orchestration. The story is rendered from local transparent PNG layers by photo-compositor.js and connected to scrolling/interactions by photo-story.js. Three.js is lazy-loaded for the geographic globe introduction only; it no longer renders the main coffee story or ritual guide. COBE is not used. Cormorant Garamond and Manrope fonts are served locally with their licenses. The site retains ordinary HTML navigation, copy, product controls and dialogs around the canvas.

The short homepage hero introduces coffee character through origin, cherry/seed, selection, roast and product expressions, ending with the Espresso, Filter and Turkish families. Explore opens the relevant product dialog and its demo Add to bag action. Filter offers both Whole Bean and Ground choices in the same dialog; the collection still contains four distinct SKUs. Completing or skipping the story reveals the conventional shopping homepage. Upward scrolling after completion does not reverse the finished story.

Our Story (/story/) deliberately opens the longer journey. It continues beyond the three-family collection through U.S.-held inventory/domestic delivery to the final cup. This is distinct from the shorter first-entry homepage hero. Refreshing Home deliberately restarts the short entrance; ordinary Home/Shop/Brew navigation preserves completion in this tab. Reduced-motion visitors enter the normal homepage by default and can explicitly explore the chapter-based story.

Hover over a photographic subject for subtle emphasis, tilt and an attached educational detail. Click/tap the subject to look closer; click away or use Escape to reset. Keyboard focus exposes the detail, Enter/Space toggles the close view, and arrow/plus/minus keys provide the supported tilt/zoom equivalents. The experience has no persistent Inspect/X-ray/Reset toolbar or orbit-control interface. The exact framing and camera-scale choreography remain visual review items.

The normal homepage includes the three-family product finale, four-item filterable collection, product dialogs, an immersive full-width Brew Guide, FAQ, responsive navigation, informational dialogs, a browser-only bag and simulated checkout. The Brew Guide uses one photographic PNG wallpaper with Espresso/Filter/Turkish tabs, short research-based explanations, three practical tips and a link to the matching product. The same brew-guides.js data supplies initial HTML and interactive updates. Keyboard arrow/Home/End navigation is supported. The header pairs the supplied emblem with the wordmark; the footer is compact, and the repeated oversized brand section has been removed. Shop and Brew links lead to homepage sections, not separate finished catalog/guide pages.

Bag contents persist in localStorage in the current browser. Story completion and example-notice state use sessionStorage. Checkout uses sample name/email/address fields only: no card data is requested, entries are not sent or saved, and completing the simulation clears the demo bag. Prices and activity notices are sample content. No analytics or external order service is installed.

MOTION AND ARTWORK SCOPE

V3 uses generated photographic cutouts composited into a continuous scroll-controlled canvas sequence. Movement, scale, layering, lighting overlays and transitions are calculated by the shared frame renderer. It does not contain AI-generated motion video, optical-flow synthesis, volumetric 3D inspection or a physical simulation. A hover tilt or zoom moves the photographic layer; it does not reveal a newly photographed angle. The separately rendered geographic intro globe is real-time Three.js with Natural Earth geography.

The main imagery includes a coffee branch, cherry cutaway, green bean, roasted bean, roaster, three product expressions, package concepts, parcel and cup. These are representative generated demo illustrations, not photographs of actual EKÜP farms, facilities, machinery, customer deliveries or proven coffee lots. Educational text explains general coffee-quality principles; it does not establish undisclosed SKU origins, scores, processing methods, a proprietary recipe or superiority to U.S. competitors. The supplied artwork establishes imported beans roasted and packed in Turkey; the user confirmed U.S.-held inventory. Do not interpret the Turkey globe entrance as a Turkish growing-origin claim.

Product formats remain distinct: Espresso is whole bean; Filter comes in whole-bean and ready-ground variants; MİRAS Turkish coffee is finely ground before packing and prepared in a cezve. The local story and educational copy must preserve those differences. No universal roast-rest interval, shipping date or shelf-life guarantee is established.

The English package fronts are generated visual concepts based on the supplied identity. Original package PDFs/dielines remain unchanged. These PNGs are not print-ready physical packaging or reliable masters for fine print. Exact generation prompts and original asset locations are recorded in the provenance documents below.

Earlier v2 procedural Three.js world/model modules remain in src/scripts/three/ as historical, unused source. They are not the current story implementation. Do not assume an old v2 QA pass verifies the photographic v3 experience; consult the current QA record and its stated coverage.

OFFLINE MP4 EXPORT

The same pure photo-compositor.js frame function can be rendered offline by tools/export-cinema.mjs. It uses @napi-rs/canvas and ffmpeg-static from the separate work/media-render npm runtime, leaving the app dependencies unchanged. There is no browser automation or remote rendering account.

From this project directory, verify the runtime/compositor without exporting:

  node tools/export-cinema.mjs --check-runtime
  node tools/export-cinema.mjs --check

Once visual timing is approved, generate the movie:

  node tools/export-cinema.mjs

Default output is ../EKUP-PHOTOGRAPHIC-HERO.mp4: 1280 x 720, 24 fps, 28 seconds from progress zero to the compositor's HERO_END, plus a 2-second final hold. Encoding uses H.264 CRF 20, yuv420p and faststart, with no audio or added text overlay. This is actual MP4 video made by photographic layer compositing, not AI-generated footage. It does not capture the website's hover, shopping or scrolling controls. Existing exports are not replaced unless --overwrite is supplied.

Current export completed: ../EKUP-PHOTOGRAPHIC-HERO.mp4, 30.00 seconds, 720 frames, 9.03 MiB. Full H.264 decoding, dimensions, frame rate, duration and faststart ordering were checked; six extracted visual samples were reviewed. This is a snapshot of the approved centered composition, not a live link to subsequent source edits. Detailed hashes, timing and verification limits are in docs/CINEMA-EXPORT.txt.

See docs/CINEMA-EXPORT.txt for runtime installation, platform requirements, output options, bounded offline benchmark and export/inspection status. A setup check or CPU benchmark does not establish browser FPS or final movie visual quality. Transferring only this site folder requires recreating the separate runtime or passing --runtime with its new path.

PROJECT MAP

  src/components/Experience.astro     page structure, story overlays and demo dialogs
  src/components/BrewGuide.astro      wallpaper guide and initial tab content
  src/components/Footer.astro         compact brand/navigation footer
  src/scripts/brew-guides.js          shared guide copy, tips and product targets
  src/styles/brew-guide.css           immersive guide and header branding
  src/styles/footer.css               responsive compact footer
  src/scripts/main.js                navigation, GSAP scrolling and completion/replay
  src/scripts/photo-compositor.js    pure shared photographic frame renderer and copy
  src/scripts/photo-story.js         browser loading, hit testing, hover/tap/keyboard
  src/scripts/commerce.js            browser-only demo bag, variants and checkout
  src/scripts/products.js            product facts and illustrative USD prices
  src/scripts/three/globe-intro.js    lazy-loaded geographic Three.js entrance
  src/scripts/three/cinematic-world.js historical v2 world/Brew Lab, unused by v3
  src/scripts/three/coffee-models.js  historical v2 procedural anatomy, unused by v3
  src/scripts/three/process-models.js historical v2 machinery, unused by v3
  src/styles/site.css                layout and visual styling
  src/styles/cinematic.css           photographic story layout and responsive behavior
  src/styles/fonts.css               local font declarations
  public/assets/cinema/              photographic PNG layers for the shared compositor
  public/assets/                     logos, package PNG/WebP art and local font files
  tools/export-cinema.mjs            offline raw-frame-to-H.264 export
  docs/CINEMA-EXPORT.txt              export usage, dependencies and measured limits
  docs/CINEMA-BEAN-ASSETS.txt         cherry/green/roasted cutout prompts and provenance
  docs/CINEMA-PROCESS-ASSETS.txt      branch/process/parcel/cup asset provenance
  docs/QUALITY-STORY-EVIDENCE.txt     quality-story and brewing research/claim limits
  docs/BREW-WALLPAPER-ASSET.txt        exact wallpaper prompt and built-in tool provenance
  docs/CINEMATIC-SOURCES.txt          geographic/scientific references and licenses
  docs/product-assets.txt            four package prompts, references and method
  docs/scene-assets.txt              earlier editorial scene prompts and method
  docs/web-assets.txt                WebP/font preparation and license provenance
  docs/DEMO-CONTENT.txt               sample content and launch dependencies
  docs/QA.txt                         version-specific checks and remaining limitations

The selected future buying model is a real site cart backed by Shopify and Shopify-hosted checkout. Connecting it requires the business-owned store, approved catalog/prices, U.S. inventory, shipping/tax/payment settings and transaction testing. None of those operational capabilities is implied by this local demo. No extra accounts, payments, supplier answers or new imagery are prerequisites for continuing the current authorized prototype work.
