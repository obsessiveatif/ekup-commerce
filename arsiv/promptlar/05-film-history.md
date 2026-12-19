# EKÜP film history and open issues

## Which file to open

| Purpose | File | What it establishes |
| --- | --- | --- |
| Current **local website** desktop film | [Atelier, 18 seconds](project/outputs/ekup-demo/public/assets/film/ekup-atelier.mp4) | Five advances stop at 3.5, 6.75, 10, 14.5 and 18 seconds. The local code also ships a [960 × 540 mobile encode](project/outputs/ekup-demo/public/assets/film/ekup-atelier-mobile.mp4). |
| Photographic look the owner liked | [Seedance cinematic review, 60 seconds](project/outputs/higgsfield-film-review/EKUP-Cinematic-Review-01.mp4) | Source reference for texture, studio lighting, photographic coffee, copper equipment, downward tracking and the stone packshot. The long pace prompted the subsequent edits. |
| Actual 16-second review file saved during the Nov 20 session | [Photographic continuity review](project/work/cinema-export-qa/EKUP-Photographic-Continuity-Review.mp4) | A timing proof built from the two original Seedance takes while the next render was pending. It contains the staged photographic opening and corrected filling sequence. |
| Successful Nov 20 footage | [Recovered nine-second gate-to-shelf take](recovered-media/Higgsfield-Cinematic-Gate-to-Shelf-9s.mp4) | Fresh Seedance 2.5 generation, anchored by two stills. This is the provider's original output, 217 frames of 1080p HEVC. It supplies the new gate and shelf footage. |
| Latest editorial direction, **assembled for this Nov 22 handoff** | [16-second archival reconstruction](recovered-media/Cinematic%20reconstruction/EKUP-Cinematic-Hero-16s-reconstructed.mp4) | Replays the documented Nov 20 edit with the recovered take, original photographed material and saved finishing scripts. The earlier session ended before the complete master was exported. This edition is available for review and has its own [reconstruction record](recovered-media/Cinematic%20reconstruction/Replay%20record.json). |

The source tree points to Atelier. Updating the site to a 16-second cut is a separate implementation step with different chapter endpoints, first/last stills, mobile media and product alignment. The October release snapshot used the Flow film. See [current site implementation](Site%20implementation.md).

## Creative brief at handoff

Open on a photographic coffee branch and ripe red fruit, staged toward the right with room for editable HTML type on the left. A single cherry detaches, rotates, then opens to reveal two pale green seeds. Track one seed down to the copper roaster at bean scale. The drum or cooling arms turn as the gate opens. Dark roasted coffee discharges promptly and the camera follows it. Carry the same material through the receiving equipment, dispense whole roasted beans for the Espresso and whole-bean Filter packs, and show finely ground coffee entering MİRAS. The streams stop before the pouches seal. Hold the three real-design packages on pale stone so a visitor can choose a product.

Use natural photographic motion, warm ivory, chestnut shadows, a restrained wine-colored edge light and copper highlights. Keep overlay copy, labels for chapters, and purchase controls in the website. The owner preferred four or five deliberate scroll gestures, each playing forward to the next resting pose. After the final product view, ordinary page scrolling resumes. A homepage refresh or the Story entry can restart the film. The homepage ends on the packages. Shipping and brewing were discussed as additional Story material.

## The film library

### Early web and photo-layer studies

- The original 3D prototype generated its globe, fruit and machine scenes in browser code. The archive contains the runnable [3D demo](project/outputs/EKUP-USA-3D-DEMO.zip), its Three.js modules and screenshots. Later feedback called the result too much like an older video game.
- [Photographic hero, 30 seconds](project/outputs/EKUP-PHOTOGRAPHIC-HERO.mp4). A deterministic 2.5D canvas animation of image assets, recorded at 1280 × 720 and 24 fps. Twenty-eight seconds of animation and a two-second hold. H.264 CRF 20, medium preset. [Exporter and settings](project/outputs/ekup-demo/docs/CINEMA-EXPORT.txt).
- [Continuous Story v4, 38 seconds](project/outputs/EKUP-CONTINUOUS-STORY-V4.mp4). Fourteen photo assets choreographed from a branch and cherry through kernel, roaster and packages. Thirty-six seconds of animation plus a two-second hold. Encoded locally at 720p24. The owner still saw images crossing in layers instead of material landing and accumulating. [Export record](project/outputs/ekup-demo/docs/CINEMA-V4-EXPORT.txt).

### Google Flow sources and the October web edition

These are the five user-supplied 10-second, 1280 × 720, 24 fps source clips. Exact prompts actually submitted in the user's external Flow account, model choices, seeds and credit costs were not delivered with the files. The descriptions below preserve the identified intent. The originals have audio streams. The website assembly is silent.

| Clip | Intended action |
| --- | --- |
| [Cherry opening](recovered-media/Flow%20originals/Coffee_cherry_opening_animation_20261021102657.mp4) | A cherry detaches from the branch and moves to center while the branch recedes. The model was prompted to limit zoom and preserve the same fruit. The botanical/sketch treatment belongs to this earlier direction. |
| [Seed into roaster](recovered-media/Flow%20originals/Coffee_seed_roasting_animation_20261021102704.mp4) | Follow the falling green seed, pull back to match the size of beans in the top hopper, land, bounce and settle. Cooling arms continue turning as the botanical backdrop shifts to burgundy. |
| [Roaster filling grinders](recovered-media/Flow%20originals/Coffee_roaster_filling_grinders_20261021102722.mp4) | Release roasted beans from the lower gate into three open units on a beige studio field. The receiving hoppers have open tops and downward-facing outlets. [Supplied visual reference](recovered-media/Flow%20originals/Coffee_roaster_filling_grinders_kaynag%CC%86%C4%B1ndan_20261021102730.jpg). |
| [Grinders filling bags](recovered-media/Flow%20originals/Coffee_grinders_filling_bags_20261021102734.mp4) | Track the material into the three open EKÜP pouches and show the pouches close. |
| [Three grinders with beans, alternate](recovered-media/Flow%20originals/Three_coffee_grinders_with_beans_20261021102712.mp4) | Additional supplied grinder clip outside the four-source website assembly. Its filename and footage are preserved. |

[Desktop Flow film](project/outputs/ekup-demo/public/assets/film/ekup-flow-story.mp4) and [mobile film](project/outputs/ekup-demo/public/assets/film/ekup-flow-story-mobile.mp4) combine the first four clips into 39.5 seconds, 948 frames, H.264 with half-second keyframes. Cut at 10s and dissolve over 19.75–20.00s and 29.50–29.75s. The desktop encode used CRF 21, the mobile encode CRF 23. Packaging lettering is part of the source footage. The older Flow cut shows brown streams from all three grinder-like machines, including the whole-bean Espresso lane. [Source sequence and chapter map](project/outputs/ekup-demo/public/assets/film/chapters.json) · [Full encoding and QA record](project/work/flow-media/DELIVERY.txt).

### Higgsfield and subsequent editorial cuts

| Output | Production method and review notes |
| --- | --- |
| [Opening](project/outputs/higgsfield-film-review/opening.mp4) and [continuation](project/outputs/higgsfield-film-review/continuation.mp4) | Native 1080p HEVC source takes from Seedance 2.5. The first was a 30s omni-reference generation on the photographic branch and roaster. The second was a 30s forward extension using the first take and four product references. Each cost 480 credits. The 60s assembled review is silent 1080p H.264. The edit preserves the original camera path, but pale downstream beans, machinery geometry and fine generated lettering require attention. |
| [Atelier edit](project/outputs/higgsfield-film-review/EKUP-Atelier-18s.mp4) | A shorter editorial cut of that original photography with local retiming, shading, material corrections and a stable stone finale. Desktop delivery is 720p24, mobile is 540p24. [Editing sources](project/work/atelier-cut/) · [Five chapter copy and stops](project/outputs/ekup-demo/src/scripts/film-copy.js). |
| [Flux specimen raw take](project/outputs/ekup-higgsfield-specimen/EKUP-Specimen-15s.mp4) and [finished experiment](project/outputs/ekup-higgsfield-specimen/EKUP-Specimen-Hero.mp4) | One text-only Flux 3 Video job at the 720p setting, 90 credits. The returned 1280 × 704 take used a botanical drawing and tabletop model. The local 1280 × 720 edit repaired a shell entering the hopper, beans appearing below the burrs, the discharge-to-grinder connection and the package artwork. This experiment tracked one MİRAS grind lane and introduced the whole-bean packs at the end. Its sketch, model aesthetic and omitted preparation beats were rejected. [Exact prompt](project/outputs/ekup-higgsfield-specimen/Higgsfield-prompt.txt). |
| Latest 16s photographic direction | The owner chose the original Seedance 2.5 cinematic look at 1080p, a fast pace and branded backgrounds. The initial 16s continuity proof reused the original footage. A 9s video-extension request against the full opening timed out and was refunded. A second 9s Seedance 2.5 job used photographic starting/ending frames at 1080p, high bitrate, 144 credits. The gate and shelf worked. The raw take skipped the grinding mechanism, showed three short cones and jumped to sealed packs. The Nov 22 reconstruction restores the original machinery, visibly different materials and pouch closure between the new gate and shelf. |

The exact Flow prompt drafts sent in chat, including alternatives, are in the [Flow prompt library](Flow%20prompt%20library.md).

Full Higgsfield prompts, reference identifiers, exact job settings, fees and file-level video specifications are in the [film production record](Film%20production%20record.json). The six uploaded subject references and two endpoint JPEGs are in [Higgsfield references](recovered-media/Higgsfield%20references/). Historical net charges across these five recorded jobs total 1,194 credits. The failed job contributed zero net credits. The archival replay consumed no generation credits.

[Contact sheet of the reconstructed film](recovered-media/Cinematic%20reconstruction/Filmstrip.jpg) · [Replayed editorial intermediates and verification](recovered-media/Cinematic%20reconstruction/Replay%20record.json).

## Remaining decisions

1. Review the 16s reconstruction for camera continuity, where each stream lands, hopper fill, grinding, the visibility of the seal and readability of all three package fronts. The side hoppers begin with coffee already inside. The original coverage shows material pouring into the center hopper. The bag tops pinch closed, and no physical sealing press is shown.
2. Choose the site film after visual approval. If the 16s version is selected, lock fresh five-gesture endpoints against actual decoded frames, export desktop/mobile web encodes and matching poster/final stills, then test the store handoff on touch, keyboard and reduced motion.
3. Compare generated artwork against the final English print fronts. Espresso and whole-bean Filter use whole beans, MİRAS uses fine grounds, and ground Filter is a separate purchasable option. Keep that distinction throughout the product UI.
4. Bases for premium copy need to match each SKU. The user confirmed U.S.-held stock. The supplied product material describes roasting/packing in Türkiye with imported beans. Farm identity, verified origins beyond available regional labeling, soil composition, magnesium, altitude, certifications, proprietary sorting and superiority claims still require supplier evidence. The rendered equipment is a creative visualization of the intended story. [Product and brewing evidence](project/outputs/ekup-demo/docs/QUALITY-STORY-EVIDENCE.txt) · [Research and approval gaps](project/work/coffee-evidence.md).
