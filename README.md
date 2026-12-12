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

## Still to fill in before running ads

The yellow dashed boxes on the page are placeholders. Search `index.html` for:

- `[السعر]`: starting prices (4 price cards)
- `[X]`: years of experience
- `[مدة الضمان]`: warranty length (FAQ)
- `[ضع هنا`: 3 real Google reviews (Reviews section), plus `[اسم العميل]` and `[المنطقة]`

Confirm with the client before launch: 24/7 service, all 6 governorates, K-Net or cash payment, price agreed before work starts.

## Changing the phone number

Find and replace in `index.html`:

- `96567615855`: call and WhatsApp links
- `6761 5855`: the number shown on the page
- `67615855`: the number the "copy number" button copies

## Ads tracking (Meta / Google)

Paste your Google Tag Manager or Meta Pixel code where the `ADS TRACKING` comment sits in `<head>`. After that:

- Every call and WhatsApp click pushes `call_click` / `whatsapp_click` to `dataLayer`, with `cta_location` (hero, header, hero_problem, service_repair, service_gas, prices, areas, call_fab, call_widget, wa_widget, final_cta, footer…). In GTM, add a *Custom Event* trigger on those event names.
- If the Meta Pixel is installed, each click also fires `fbq('track', 'Contact')`.
- Each WhatsApp button sends its own pre-typed message, so the chat itself also shows which button the lead came from.
