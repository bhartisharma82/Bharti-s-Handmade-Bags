# Bharti's Handmade Bags — Website

A complete, multi-page showcase website for Bharti's Handmade Bags, built with
plain HTML, CSS and JavaScript — no build step, no framework, no server
required. Every page is a real, separate `.html` file with its own URL and
SEO metadata, sharing one design system and one content file.

Real product photography (photos and 6 short videos of the actual bags) is already wired in throughout the site.

## Opening the site

Because the pages load data with JavaScript `fetch`-free `<script>` tags
(not `fetch()`), you can just double-click `index.html` and browse from
there — no local server is strictly required. If your browser blocks
anything when opened via `file://`, run a tiny local server instead:

```bash
cd bhartis-handmade-bags
python3 -m http.server 8000
# then open http://localhost:8000
```

## Folder structure

```
bhartis-handmade-bags/
├── index.html              Homepage
├── collections.html        Full catalog with search/filter/sort
├── product.html             Product detail (reads ?slug=... from the URL)
├── about.html               About the maker
├── custom-orders.html       Custom order info + enquiry form
├── gallery.html             Masonry photo gallery + lightbox
├── reviews.html             Customer reviews (hidden until real ones are added)
├── faq.html                 FAQ accordion
├── contact.html             Contact info + enquiry form
├── css/
│   └── style.css            The entire design system (colours, type, components)
├── js/
│   ├── data.js               <-- MOST OF YOUR EDITS HAPPEN HERE
│   ├── main.js               Shared header/footer/theme/WhatsApp logic
│   ├── catalog.js            Shared product-card rendering
│   └── (one script per page) home.js, collections.js, product.js, etc.
└── assets/
    ├── images/
    │   ├── brand/            Logo badge + favicons
    │   ├── products/         Product photos
    │   └── gallery/           Video poster frames
    └── videos/                6 real product/process videos
```

## Adding or editing a bag (the most common edit)

Open `js/data.js` and find the `PRODUCTS` array. Copy an existing object and
change the fields:

```js
{
  id: "p34", name: "Your New Bag", slug: "your-new-bag", category: "tote",
  price: 1400,
  description: "A short, honest description of the bag.",
  images: ["your-photo.jpg"],       // put the file in assets/images/products/
  colours: ["#8C2F4B", "#E2A63B"],  // hex codes shown as little colour dots
  materials: "Cotton outer, canvas lining",
  dimensions: "13\"W x 12\"H x 5\"D",
  customizable: true,
  customizationDetails: "What can be changed for this design.",
  featured: false, newArrival: true, availability: "In stock",
  careInstructions: ["Wipe clean with a damp cloth", "Air dry away from direct sun"],
}
```

- `slug` becomes the URL: `product.html?slug=your-new-bag`
- `category` must match one of the ids in the `CATEGORIES` list just above
  `PRODUCTS` in the same file — add a new category there first if needed.
- Drop the photo file straight into `assets/images/products/`. No other
  file needs to change — collections, the homepage rails, the gallery and
  the Instagram grid all pull from this one array automatically.
- To attach a short video to a product (like the potli bags have), add a
  `video: "your-video.mp4"` field and put the file in `assets/videos/`.

## Reviews

`REVIEWS` in `js/data.js` is empty, so the review sections are hidden. Add only real customer
reviews; the sections appear automatically:

```js
{ name: "First name", rating: 4, text: "Their own words", photo: false },
```

## FAQ, gallery and categories

- `FAQS` in `data.js` — add/edit/remove question objects freely.
- `GALLERY` is auto-generated from your product photos. To add gallery-only
  images that aren't tied to a product, add objects directly to `GALLERY`
  with `{ image: "filename.jpg", caption: "...", category: "tote" }`.
- `CATEGORIES` controls both the filter chips and the little colour tint
  behind product placeholder art — add a new one any time.

## Brand details (WhatsApp username, Instagram, email)

All at the very top of `js/data.js` in the `BRAND` object. Change once,
updates everywhere (header, footer, every WhatsApp button, contact page).

## WhatsApp buttons

Every "Enquire on WhatsApp" / "Chat on WhatsApp" button opens
`https://wa.me/<username>?text=<prefilled message>` — nothing is sent until
the visitor presses send inside WhatsApp. Message text is built in each
page's script (e.g. `js/product.js`, `js/custom-orders.js`) — search for
`waLink(` if you want to tweak the wording.

## Light / dark mode

The theme toggle in the header switches instantly and follows the visitor's
system preference by default. It intentionally does **not** use
`localStorage` (some sandboxed preview environments block it) — if you want
the choice to persist across visits once this is deployed on your own
hosting, open `js/main.js`, find `getPreferredTheme()` / `applyTheme()`, and
add `localStorage.getItem` / `setItem` calls as noted in the comments there.

## Images & performance

Product photos were resized to a max of 1200px on the long edge and
saved as compressed JPEGs (the whole product image set is under 5MB total).
Videos are used sparingly and only load when a visitor presses play. If you
add new photos, keeping them under ~1200px wide and exporting as JPEG at
~80% quality will keep the site fast.

## Deploying

This is a fully static site — it can be deployed as-is to Netlify, Vercel,
GitHub Pages, or any basic web host. There's no build step: just upload the
whole `bhartis-handmade-bags` folder.

## A note on scale

The brief this site was built from calls for a catalog that can grow to
hundreds of bags. The data structure already supports that — `collections.html`
lazy-loads images and paginates nothing, so adding more `PRODUCTS` entries
is safe. If the catalog grows very large (200+), consider asking a developer
to add simple pagination to `js/collections.js` to keep the initial page
light; the current structure makes that a small, contained change.

## Design
Three stylesheets, loaded in this order: css/style.css, css/premium.css, css/festive.css (current look).
Festive motion is in js/festive.js. Fonts are stored in assets/fonts.

## Handover
Start with PROJECT_MASTER_CONTEXT.md.
