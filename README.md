# Umar AC website

Arabic (Kuwaiti) website for **Umar AC**: AC repair and maintenance, plus fridge and washing machine repair, across Kuwait.
Call / WhatsApp: **6761 5855** (+965 6761 5855)

## What's in this folder

- `index.html`: the home page
- Main pages: `services/`, `asaar-mukayefat/` (prices, no numbers), `contact/`, `fridge-repair/`, `washing-machine-repair/`, `blog/`
- 6 area pages: `تصليح-مكيفات-العاصمة/`, `تصليح-مكيفات-حولي/`, `تصليح-مكيفات-الفروانية/`, `تصليح-مكيفات-الأحمدي/`, `تصليح-مكيفات-الجهراء/`, `تصليح-مكيفات-مبارك-الكبير/`
- 4 service pages: `تصليح-مكيفات/`, `صيانة-مكيفات/`, `فني-تكييف/`, `تصليح-أجهزة-كهربائية/`
- 12 blog posts inside `blog/`
- `assets/`: the shared design (`style.css`), the buttons and widgets (`site.js`), the ads tracking file (`tracking.js`), the logo (`logo-mark.svg`, `wordmark.svg`, `wordmark-white.svg`), the browser-tab icons (`favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`) and the link-preview picture shown when the site is shared on WhatsApp (`og.jpg`)
- `404.html` (page-not-found) and `sitemap.xml` (for Google Search Console)

Each page is a folder with an `index.html` inside, so addresses look like `.../services/`.

## Upload to GitHub (replaces the old site)

1. Unzip `umarac-site.zip` and open the `umarac-site` folder.
2. In the repo (github.com/usmanmuniir/umarac) click **Add file → Upload files**.
3. Select **everything inside** the `umarac-site` folder (all files and all folders) and drag it into the upload box. Folders upload with their contents.
4. Click **Commit changes**. GitHub Pages republishes in 1–2 minutes.

Live site: https://umarac.oudzy.com/ (the old usmanmuniir.github.io/umarac/ address forwards there)

## Ads tracking (one file for the whole site)

Open `assets/tracking.js` and paste the JavaScript of your Google Tag Manager or Meta Pixel code (without the `<script>` tags). That file loads on every page.

Every call and WhatsApp click already:

- pushes `call_click` / `whatsapp_click` to `dataLayer`, with `cta_location` (hero, header, sticky_bar, services_repair, area_hero, blog_…, contact_form…). In GTM, add a *Custom Event* trigger on those event names.
- fires `fbq('track', 'Contact')` when the Meta Pixel is installed.

## Google reviews

The home page, services, fridge, washer, area, keyword and contact pages show 4 real reviews, copied word for word
(original spelling kept) from the business's Google Maps listing on 13 Dec 2026, when it had a 5.0 rating from 31 reviews.
The buttons "شوف كل التقييمات على Google" open that listing.

If the rating changes, find and replace `<b class="ltr">5.0</b>` in all files.

## Changing the phone number later

Find and replace in all files: `96567615855`, `6761 5855` and `67615855`.

## Custom domain

The site runs on **umarac.oudzy.com** (Cloudflare DNS: CNAME `umarac` → `usmanmuniir.github.io`, DNS only).
The `CNAME` file in this folder keeps GitHub Pages on that domain: leave it in the repo.
`sitemap.xml`, `404.html` and the link-preview picture address (`og:image` in every page) use umarac.oudzy.com,
so they need regenerating if the domain ever changes.

## Confirm with the client before running ads

24/7 service, all 6 governorates, 16+ years of experience, K-Net or cash payment, price told before work starts, the warranty, and fridge and washer repair at home.
