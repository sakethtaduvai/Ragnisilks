# Peacock launch animation v2

Updated the website opening sequence to show only a peacock against the site's ivory background. Forty-eight individually animated feather cutouts open into two fan layers, shimmer during a gentle body-and-neck dance, and fold before the website reveal. The welcome lasts six seconds and finishes with the existing peacock beside the logo. Skip, reduced motion, asset-error handling, and an eight-second loading timeout are supported.

Assets generated using the built-in imagegen tool and optimized as transparent WebP:

- `apps/web/public/brand/peacock-body-v2.webp` — 56,212 bytes.
- `apps/web/public/brand/peacock-feather-v2.webp` — 38,142 bytes, reused for all feathers.

The supplied GIF informed the blue, emerald, and gold treatment. The Instagram reference could not be fetched. No bells, flowers, borders, lotus motifs, or ornamental background were added.

## Prompts

Body: Create a premium realistic Indian peacock body cutout for a luxury silk brand launch animation. ONLY ONE peacock BODY, no tail fan, no long tail train, no scene, no other objects. Elegant three-quarter frontal view with head turned slightly right. Long graceful royal cobalt blue neck, small natural crest, detailed white face markings, warm gold bronze layered folded wing feathers, emerald blue breast, anatomically natural two slender golden-grey legs with feet fully visible. Rich natural feather texture, lifelike proportions with refined Indian miniature painting influence like a premium museum natural history illustration, not cartoon, not plastic 3D. Soft studio lighting. Entire body and crest and feet fully within canvas. Upright pose, feet at bottom center, centered composition in portrait canvas. Wings folded, no outstretched wings. True transparent alpha background, no glow, no shadow, no decorative frame, no lotus, no bells, no text. Intended as foreground layer in an animated tail display; tail feathers are separate and must not appear in this image.

Feather: Single realistic peacock tail feather isolated on true transparent alpha. One complete long slender feather vertically upright, eye at top, thin straight shaft centered, quill pointing straight down to bottom. Entire feather fits canvas portrait ratio 1:3 with minimal padding. Rich emerald teal fine wispy natural barbs, bronze antique gold halo, vivid royal blue turquoise and deep indigo oval eye near top. Elegant detailed natural history museum photography with refined Indian miniature influence. Feather narrow at bottom widening into soft oval eye plume near top, total width about one fifth total height. No body, no bird, no other feathers, no text, no scenery, no glow or shadow. Asset for rotating around its bottom tip into a radial peacock tail fan.

Validation: web TypeScript check passed. Desktop and 390px mobile welcome, completed reveal, working Skip welcome, and continued hero-video playback were verified in the browser.
