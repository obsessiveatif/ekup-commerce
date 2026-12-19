EKÜP USA — local concept-store demo

This is a working visual and interaction prototype for the separate EKÜP USA project. It is not a live store or a publicly hosted launch. No Shopify account has been created or connected, and no real orders or payments are processed. Trading projects, VPS infrastructure and unrelated accounts are not used.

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

Static Astro 7.3.8 pages, GSAP/ScrollTrigger orchestration and real-time Three.js scenes, including the geographic globe introduction. COBE is no longer part of this version. Ordinary HTML controls, product information and navigation surround the WebGL visuals. Cormorant Garamond and Manrope fonts are served locally; font licenses are included. Optimized local WebP images supply the photographic scene and package artwork; source PNGs remain in public/assets/.

The first homepage entry presents a short globe introduction and a scroll-controlled coffee story. Completing or skipping it reveals the normal homepage. Scrolling upward after completion stays on that homepage instead of reversing the completed story. Refreshing Home deliberately restarts the experience, as does Our Story (/story/). Ordinary Home/Shop/Brew navigation preserves completion in this tab. Reduced-motion visitors enter the normal homepage by default and can choose the chapter-based story explicitly.

The normal homepage includes a four-item collection, product-detail dialogs, ritual selection, an interactive 3D Brew Lab, FAQ, a responsive menu, informational dialogs, a demo bag and simulated checkout. Shop and Brew links lead to homepage sections, not separate finished catalog/guide pages. Product details and checkout currently use dialogs, not a production Shopify storefront.

Bag contents persist in localStorage in the current browser. Story completion and example-notice state use sessionStorage. Checkout uses sample name/email/address fields only: no card data is requested, entries are not sent or saved, and completing the simulation clears the demo bag. No analytics or external order service is installed.

MOTION AND ARTWORK SCOPE

Motion v2 uses a continuous real-time Three.js world and a camera path controlled by scroll progress. A photographic coffee-branch scene transitions into a modeled branch and an opening 3D cherry. The eight chapters cover the origin, cherry anatomy, processing/drying/sorting, roasting, rest and packaging, the Turkey-to-U.S.-inventory/home route, grinding or ready-ground preparation, and brewing.

The world includes a depulper and sorting bed, drying tray, copper drum roaster with moving beans, conical burr grinder, package concepts, a hinged shipping parcel, a symbolic home and three brewing assemblies. These are procedural educational models, not CAD of EKÜP's actual factory or machinery. The illustrated depulping route is one processing example, not a verified method for every product. Brewing uses controlled coffee-stream geometry and vessel-fill animation; it is not a fluid-dynamics simulation. Scientific callouts explain general coffee principles rather than a proprietary roast recipe or a molecular simulation.

Choose Inspect in 3D to rotate the view with dragging or arrow keys; plus/minus zoom. The opening control exposes the cherry or a relevant assembly, X-ray shows wireframe structure, and Reset restores the view. Projected callouts open short explanations. These controls complement the scroll journey and chapter navigation.

The Espresso, Filter and Turkish route choice changes the package/preparation story and final brewing model. MİRAS is represented as finely ground before packing, so its home-preparation route does not require a home grinder. The espresso and illustrated whole-bean filter routes include home grinding; the collection also offers a ready-ground filter product. These format differences do not imply that a different roast is automatically required for each brewing method.

The homepage Brew Lab is a separate interactive Three.js scene. Switch between espresso, filter and Turkish preparation, rotate/zoom the selected assembly, then use Brew a cup to preview its stream and vessel-fill sequence. It operates independently of the simulated store checkout.

Four package PNG concepts and three editorial scene PNGs were created with the built-in image-generation tool. They are fictional/demo visual assets, not documentary farm/factory photography. The package fronts are English concept mockups based on the supplied identity, not final print-ready physical packaging.

PROJECT MAP

  src/components/Experience.astro    page structure and demo dialogs
  src/scripts/main.js               story, navigation and informational behavior
  src/scripts/commerce.js           browser-only demo bag and checkout
  src/scripts/products.js           product facts and illustrative USD prices
  src/scripts/three/globe-intro.js   geographic Three.js entrance
  src/scripts/three/cinematic-world.js continuous story world, camera and Brew Lab
  src/scripts/three/coffee-models.js cherry anatomy, beans and coffee branch
  src/scripts/three/process-models.js procedural machines, brewing and fill controls
  src/styles/site.css               layout and visual styling
  src/styles/cinematic.css           3D story overlays and responsive controls
  src/styles/fonts.css              local font declarations
  public/assets/                    logos, PNG/WebP imagery and font files
  docs/DEMO-CONTENT.txt              sample content and launch dependencies
  docs/product-assets.txt            four package prompts, source references and method
  docs/scene-assets.txt              three scene prompts and method
  docs/web-assets.txt                WebP/font preparation and license provenance
  docs/QA.txt                        recorded verification and remaining limitations
  docs/CINEMATIC-SOURCES.txt         geographic/scientific references and licenses

The selected future buying model is a real site cart backed by Shopify and Shopify-hosted checkout. Connecting it requires the business-owned store, approved catalog/prices, U.S. inventory, shipping/tax/payment settings and transaction testing. None of those operational capabilities is implied by this local demo.
