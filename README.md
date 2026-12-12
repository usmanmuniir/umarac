# Umar AC — main page

Arabic (Kuwaiti) landing page for **Umar AC**: AC repair, freon refill, cleaning, installation and central AC across Kuwait.
Call / WhatsApp: **6761 5855** (+965 6761 5855)

Everything is in one file, `index.html`. No build step, no frameworks.

## Put it online (GitHub Pages, free)

1. On GitHub, create a new **public** repository, e.g. `umar-ac`.
2. In the repo click **Add file → Upload files**, drag in `index.html` (and this README), then **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment* pick **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. Wait 1–2 minutes. The site goes live at `https://YOUR-USERNAME.github.io/umar-ac/` (the link also shows at the top of Settings → Pages).

To use the client's own domain later: **Settings → Pages → Custom domain**.

## Before running ads

- The 3 reviews are **samples for the client presentation**. Each one is marked "نموذج للعرض". Replace them with 3 real reviews (from the client's Google Maps page, or customers' WhatsApp messages with their permission) before you run ads. Search `index.html` for `نموذج للعرض`.
- Confirm with the client: 24/7 service, all 6 governorates, K-Net or cash payment, price agreed before work starts, and the warranty.

## Changing the phone number

Find and replace in `index.html`:

- `96567615855`: call and WhatsApp links
- `6761 5855`: the number shown on the page
- `67615855`: the number the "copy number" button copies

## Ads tracking (Meta / Google)

Paste your Google Tag Manager or Meta Pixel code where the `ADS TRACKING` comment sits in `<head>`. After that:

- Every call and WhatsApp click pushes `call_click` / `whatsapp_click` to `dataLayer`, with `cta_location` (hero, header, sticky_bar, hero_problem, service_repair, service_gas, send_photo, areas, call_fab, call_widget, wa_widget, final_cta, footer…). In GTM, add a *Custom Event* trigger on those event names.
- If the Meta Pixel is installed, each click also fires `fbq('track', 'Contact')`.
- Each WhatsApp button sends its own pre-typed message, so the chat itself also shows which button the lead came from.
