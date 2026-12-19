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

Preview uses http://127.0.0.1:4321 as well; stop the development server before starting it. The build is written to dist/. Preview serves that local build; it does not publish or purchase hosting. Do not open generated HTML directly with file://, because the app uses root-relative asset paths.

WHAT IS INCLUDED

Static Astro pages, GSAP/ScrollTrigger motion and a COBE globe, with ordinary HTML controls around the visuals. Cormorant Garamond and Manrope fonts are served locally; font licenses are included. The website consumes optimized local WebP images; source PNGs remain in public/assets/.

The first homepage entry presents a short globe introduction and a scroll-controlled coffee story. Completing or skipping it reveals the normal homepage. Scrolling upward after completion stays on that homepage instead of reversing the completed story. Refreshing Home deliberately restarts the experience, as does Our Story (/story/). Ordinary Home/Shop/Brew navigation preserves completion in this tab. Reduced-motion visitors enter the normal homepage by default and can choose the chapter-based story explicitly.

The normal homepage includes a four-item collection, product-detail dialogs, ritual selection, FAQ, a responsive menu, informational dialogs, a demo bag and simulated checkout. Shop and Brew links lead to homepage sections, not separate finished catalog/guide pages. Product details and checkout currently use dialogs, not a production Shopify storefront.

Bag contents persist in localStorage in the current browser. Story completion and example-notice state use sessionStorage. Checkout uses sample name/email/address fields only: no card data is requested, entries are not sent or saved, and completing the simulation clears the demo bag. No analytics or external order service is installed.

MOTION AND ARTWORK SCOPE

Motion v1 uses layered generated still images, scroll-controlled zooms, crossfades, text transitions, package movement and the real-time globe. It is not a continuous 3D coffee-production simulation or a produced video/image-sequence film. The chapter structure and visual direction are ready to review; more elaborate seed cutaways, machinery, chemical/extraction scenes and continuous liquid transitions would be a separate production pass.

Four package PNG concepts and three editorial scene PNGs were created with the built-in image-generation tool. They are fictional/demo visual assets, not documentary farm/factory photography. The package fronts are English concept mockups based on the supplied identity, not final print-ready physical packaging.

PROJECT MAP

  src/components/Experience.astro    page structure and demo dialogs
  src/scripts/main.js               story, navigation and informational behavior
  src/scripts/commerce.js           browser-only demo bag and checkout
  src/scripts/products.js           product facts and illustrative USD prices
  src/styles/site.css               layout and visual styling
  src/styles/fonts.css              local font declarations
  public/assets/                    logos, PNG/WebP imagery and font files
  docs/DEMO-CONTENT.txt              sample content and launch dependencies
  docs/product-assets.txt            four package prompts, source references and method
  docs/scene-assets.txt              three scene prompts and method
  docs/web-assets.txt                WebP/font preparation and license provenance
  docs/QA.txt                        recorded verification and remaining limitations

The selected future buying model is a real site cart backed by Shopify and Shopify-hosted checkout. Connecting it requires the business-owned store, approved catalog/prices, U.S. inventory, shipping/tax/payment settings and transaction testing. None of those operational capabilities is implied by this local demo.
