# PROJECT_MASTER_CONTEXT — Bharti's Handmade Bags
Backup date: 26 December 2026. "Confirmed" = checked against these files or a test run. "Assumed/unconfirmed" is marked.

## 1. Project overview
A static, nine-page showcase website for a handmade bag brand. No cart or checkout: visitors browse and order or enquire on WhatsApp.
The person you are working with is building it for the brand and is on a free AI plan, so token use matters.

Brand (confirmed, in `js/data.js` → BRAND): name Bharti's Handmade Bags; tagline "Handcrafted with love, stitched with story.";
WhatsApp username @bharti_sharma317 (the owner's phone number must never appear on the site or in this repository); Instagram @bhartisharmaaa_; email bhartiarvinddutt@gmail.com.

## 2. Original requirements
Full text: `docs/ORIGINAL_BRIEF.md` (38 sections). Essentials: vibrant, premium, handmade, not a generic AI template; real photos and videos only;
light and dark mode; search, filters, sorting; detail page per bag; custom-order form to WhatsApp; gallery; reviews (never invented); FAQ; contact;
responsive, accessible, SEO; easy to add bags.

Later requests, in order:
1. Redesign to be premium, aesthetic, not AI-looking. References: farfetch.com/in, blackberrys.com, louisphilippe.abfrl.in. Same data. Send screenshots.
2. Not minimalist: more and different colours, more fonts, unique animations.
3. Remove all editing instructions from the web pages. (They also asked for made-up reviews; declined. They can send real ones.)
4. Do not send a zip each time; only when asked.
5. Add five bags to Storage & Organizer (done, approved names and prices).
6. This backup (`docs/BACKUP_PROTOCOL.md`).

## 3. Complete feature list
Home; Collections with search, category chips, Featured/New/Customisable filters, sort; product page; About; Custom Orders; Gallery with lightbox;
Reviews; FAQ accordion; Contact; header search (desktop); mobile drawer; light/dark toggle; floating WhatsApp; back to top; favourites heart;
video on home and on six potlis; scroll reveal; festive animations.

## 4. Implemented (confirmed)
- All nine pages load with no script errors or failed requests (`node tools/check.js`).
- 46 products (p39–p46 added after the first backup; see DEVELOPMENT_LOG.md), 8 categories, 6 product videos, 10 FAQs.
- At 390px: search, mobile menu, gallery lightbox, FAQ open, theme toggle, custom-order and contact forms building a wa.me link to @bharti_sharma317.
  (Sort and the Customisable filter run in code; their results were not separately asserted.)
- Product page: photo/video thumbnails, lightbox, tabs, WhatsApp/Call/Instagram/Email, related bags.
- Reduced-motion rules; visible focus style.
- Video playback itself has not been tested.

## 5. Partially implemented (against the original brief)
| Requirement | State |
|---|---|
| Remember light/dark choice | Toggle works, but resets to system setting on each new page (tested). |
| Dark mode | Home and Contact viewed; other pages load but were not visually reviewed. |
| Open Graph | Only `index.html`. All pages have a meta description. |
| Gallery | Filters and lightbox work. No swipe, lightbox zoom or videos. |
| Image zoom | Product page opens a lightbox; no magnifying zoom. |
| Reviews carousel | Data format ready; list is empty so sections are hidden. |
| Categories | Brief lists Crochet, Jute, Macrame, etc.; the site uses categories matching the real stock. |
| Logo | Raster badge and favicons in assets/images/brand plus CSS script wordmark; not an SVG logo. |

## 6. Pending
Not built: product structured data (JSON-LD), sitemap.xml, robots.txt, responsive `srcset`, page transitions, reference-image upload
(WhatsApp links cannot attach files; the customer would send it in the chat).
Waiting on the owner: real reviews; confirmation of the content in section 16; more bags.

## 7. Known bugs and limitations
- Theme not remembered between pages (above).
- Collections shows one search box in the list on desktop as well as the header one (duplicate, harmless).
- Product "Handmade Details" text mentions beadwork on every bag, including ones with no beads (e.g. makeup kit).
- Berry Gingham Makeup Kit photo was landscape; it is padded to 4:5 with blurred bands. A portrait photo would look better.
- p34–p38 have blank materials, dimensions and care notes; the page hides those blocks.
- Fixed in this backup: Collections scrolled sideways on phones (594px on a 390px screen); its search box was hidden at widths under 980px; every page was 1008px wide on an 820px tablet (menu button now used under 981px).

## 8. Technology stack
Plain HTML, CSS, vanilla JavaScript. No framework, build step, package file, server, database or API keys. Self-hosted fonts.
QA only: Node 22 and Playwright 1.63 (versions used here).

## 9. Folder structure
```
AI_HANDOVER_PROMPT.md
DEVELOPMENT_LOG.md
NEXT_STEPS.md
PROJECT_MASTER_CONTEXT.md
README.md
about.html
collections.html
contact.html
custom-orders.html
faq.html
gallery.html
index.html
product.html
reviews.html
assets/fonts/  (13 files)
assets/images/brand/  (4 files)
assets/images/gallery/  (6 files)
assets/images/products/  (39 files)
assets/videos/  (6 files)
css/festive.css
css/premium.css
css/style.css
docs/BACKUP_PROTOCOL.md
docs/ORIGINAL_BRIEF.md
docs/source-photos/jewellery-green.jpg
docs/source-photos/jewellery-red.jpg
docs/source-photos/jewellery-white.jpg
docs/source-photos/lunchbox-black.jpg
docs/source-photos/makeup-kit-pink.jpg
js/catalog.js
js/collections.js
js/contact.js
js/custom-orders.js
js/data.js
js/faq.js
js/festive.js
js/gallery.js
js/home.js
js/main.js
js/product.js
js/reviews.js
tools/check.js
```

## 10. Important files
- `js/data.js` — BRAND, CATEGORIES, PRODUCTS, GALLERY (built from products), REVIEWS (empty), FAQS. Most edits go here.
- `js/main.js` — header, footer, drawer, theme, `waLink()`, `formatINR()`, scroll reveal, favourites.
- `js/catalog.js` — product card markup and `filterProducts()`.
- `js/home.js, collections.js, product.js, gallery.js, reviews.js, faq.js, contact.js, custom-orders.js` — one per page (`window.initPage`).
- `js/festive.js` — section colours, script labels, stitched thread, hero slideshow, petals, card tilt.
- `css/style.css` → `css/premium.css` → `css/festive.css` — load order matters; festive wins.
- `*.html` — page shells; some copy (about, custom orders, contact hours) is written directly here.
- `docs/` — original brief, backup protocol, original photos of the five newest bags. `tools/check.js` — QA.

## 11. Design system
Current look ("festive"): jewel colours (wine, rani pink, marigold, emerald, indigo, gold) on cream; dark mode is deep plum with gold.
Exact values are CSS variables at the top of the three stylesheets.
Fonts: Great Vibes (script "Bharti's"), Cormorant Garamond (headings), Jost (body). Marcellus files are also shipped from an earlier version.
Motifs: arched frames, mandala, swinging potli slideshow in the hero, falling petals, ribbon, self-drawing stitched line under headings, card tilt and shine.
Product cards: 4:5 image, `object-fit: cover`, arched top (80px radius; larger clipped bag handles). Cut-out potli photos use class `.studio`.

## 12. Architecture
Each page loads `data.js` → (`catalog.js`) → `main.js` → page script → `festive.js`. `main.js` on DOMContentLoaded injects header/footer,
then calls `window.initPage()`. Product pages are `product.html?slug=…`. Forms only compose a WhatsApp or mailto link; nothing is stored.

## 13. Dependencies and installation
None for the site. For QA: `npm i -g playwright && npx playwright install chromium`.

## 14. Run locally
Double-click `index.html`, or `python3 -m http.server 8000` in this folder and open http://localhost:8000.
QA: `node tools/check.js` (if Playwright is global: `NODE_PATH=$(npm root -g) node tools/check.js`).
Deploy by uploading the folder to any static host (docs/ and tools/ need not be uploaded).

## 15. Development decisions and why
- Static HTML instead of React: easy for a non-expert to edit and host.
- One data file: adding a bag needs no page changes.
- Layered CSS: redesigns did not rewrite the original styles or data.
- No invented reviews: it would mislead buyers. Sections stay hidden until real ones exist.
- New bags have blank materials/sizes/care and "Ask for availability" because those facts were not given.
- Fonts self-hosted so the site does not depend on a font CDN.

## 16. Decisions and unconfirmed content that must not be lost
Confirmed by the owner: names, descriptions and prices of p34–p46.
**Written by the AI and not confirmed — ask before treating as fact:**
- Names, descriptions, prices, materials, sizes, care notes and stock status of the first 33 bags (p01–p33).
- Delivery "in selected regions only" (confirmed by the owner), timelines (2–3 days, about a week, 10–14 days) in FAQ, About and Custom Orders.
- Contact page reply hours: Mon–Sat 10 AM–7 PM, limited Sunday.
- Maker story and timeline on the About page.
Also: jewellery shown in organiser photos is not included; pouch counts (seen: 8 red, 11 green) are deliberately not stated.

## 17. Current status
Working site with the festive design and 46 bags. Latest work: five organiser bags added and visually checked, three phone and tablet layout bugs fixed, this backup made.
The newest bags (p39–p46) were added after the first backup.

## 18. Immediate next steps
See NEXT_STEPS.md. First: get the owner to confirm section 16.

## 19. Instructions for another AI
Treat this as an ongoing project. Read this file, then `js/data.js`, `js/main.js`, the CSS in load order. Make small targeted edits; do not rebuild.
Run `node tools/check.js` after changes. Never invent reviews. Do not send a zip unless asked. Keep replies short.

## Appendix: catalogue
| id | name | category | ₹ | availability |
|---|---|---|---|---|
| p01 | Ivory Dreams Potli | potli | 1450 | In stock |
| p02 | Turquoise Bloom Potli | potli | 1350 | In stock |
| p03 | Midnight Navy Velvet Potli | potli | 1650 | In stock |
| p04 | Royal Maroon Velvet Potli | potli | 1650 | In stock |
| p05 | Peach Blossom Potli | potli | 1250 | In stock |
| p06 | Scarlet Beaded Potli | potli | 1550 | Made to order |
| p07 | Magenta Zardozi Potli | potli | 1850 | Made to order |
| p08 | Mint Whisper Potli | potli | 1250 | In stock |
| p09 | Red Vine Embroidered Potli | potli | 1450 | Made to order |
| p10 | Crimson Paisley Potli | potli | 1750 | Made to order |
| p11 | Golden Bridal Potli | potli | 2450 | Made to order — 10-14 days |
| p12 | Teal Quilted Tote with Bow | tote | 1350 | In stock |
| p13 | Slate Grey Bow Handbag | handbag | 1250 | In stock |
| p14 | Garden Vine Tote | tote | 1550 | In stock |
| p15 | Indigo Trellis Tote | tote | 1450 | In stock |
| p16 | Tartan Weekend Tote | tote | 1350 | In stock |
| p17 | Maroon & Ink Colourblock Tote | tote | 1500 | In stock |
| p18 | Rosewood Damask Tote | tote | 1600 | In stock |
| p19 | Gingham Ruffle Tote | tote | 1400 | In stock |
| p20 | Sunshine Plaid Tote | tote | 1350 | In stock |
| p21 | Noir Lace Ruffle Tote | tote | 1600 | Made to order |
| p22 | Candy Stripe Tote | tote | 1300 | In stock |
| p23 | Blush Velvet Bloom Tote | tote | 1550 | In stock |
| p24 | Autumn Leaf Shoulder Bag | shoulder | 1450 | In stock |
| p25 | Midnight Feather Sling | shoulder | 950 | In stock |
| p26 | Kitty Patch Everyday Backpack | backpack | 1950 | Made to order |
| p27 | Champagne Weekender Duffel | duffel | 2650 | Made to order |
| p28 | Forest Floral Storage Bag | organizer | 850 | In stock |
| p29 | Ivory Rose Storage Bag | organizer | 850 | In stock |
| p30 | Autumn Bloom Storage Bag | organizer | 850 | In stock |
| p31 | Chestnut Quilted Organizer | organizer | 950 | Made to order |
| p32 | Maroon Everyday Organizer | organizer | 900 | In stock |
| p33 | Quilted Zip Pouch | pouch | 550 | In stock |
| p34 | Crimson Bloom Jewellery Organiser | organizer | 200 | Ask for availability |
| p35 | Ivory Meadow Jewellery Organiser | organizer | 300 | Ask for availability |
| p36 | Pista Lotus Jewellery Organiser | organizer | 300 | Ask for availability |
| p37 | Berry Gingham Makeup Kit | organizer | 300 | Ask for availability |
| p38 | Midnight Quilt Lunchbox Cover | organizer | 200 | Ask for availability |
| p39 | Powder Sky Crescent Bag | handbag | 200 | Ask for availability |
| p40 | Frost Leaf Quilted Bag | handbag | 350 | Ask for availability |
| p41 | Apricot Lily Mobile Sling | handbag | 200 | Ask for availability |
| p42 | Pearl Garden Handbag | handbag | 200 | Ask for availability |
| p43 | Cocoa Chevron Mobile Sling | handbag | 200 | Ask for availability |
| p44 | Monochrome Leaf Tote | tote | 300 | Ask for availability |
| p45 | Bronze Trellis Tote | tote | 450 | Ask for availability |
| p46 | Shahi Paisley Potli | potli | 250 | Ask for availability |
