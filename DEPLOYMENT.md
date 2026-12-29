# Deployment, Configuration & Hosting Guide

This project is a production-ready React + TypeScript + Vite single-page application for **M.K. Dwivedi & Associates**.

## 1. Production Build

```bash
npm install
npm run build
```

The compiled static output is generated in `dist/`, including `robots.txt`, `sitemap.xml`, custom service SVG artwork (`/images/services/*.svg`), and optimized service/office photography.

## 2. Hosting & SPA Routing

Because the website uses clean multi-page SEO URLs (`/about`, `/services`, `/services/<slug>`, `/youtube`, `/offices`, `/contact`), configure SPA fallback routing to `/index.html`:

- **Vercel**: Build Command `npm run build`, Output Directory `dist`, with a rewrite rule routing `/(.*)` to `/index.html`.
- **Netlify**: Build Command `npm run build`, Publish Directory `dist`, with `/* /index.html 200` in `public/_redirects`.
- **Cloudflare Pages**: Build Command `npm run build`, Output Directory `dist`.

## 3. Optional Owner Configuration (Environment Variables)

All optional configuration is cleanly externalized via `.env` / hosting environment variables:

1. **Verified Google Maps Share Link (`VITE_HEAD_OFFICE_MAP_URL` & `VITE_HEAD_OFFICE_MAP_EMBED_URL`)**:
   - Currently defaults to the exact Google Maps address search query for `M.K. DWIVEDI & ASSOCIATES, B-4, 1st Floor, Sector-10, Noida 201301`.
   - Once the owner verifies the Google Business Profile pin, set `VITE_HEAD_OFFICE_MAP_URL` to the verified Google Maps Share URL and `VITE_HEAD_OFFICE_MAP_EMBED_URL` to the official Google Maps Embed iframe URL, then rebuild.
2. **Curated YouTube Video Cards (`VITE_YOUTUBE_VIDEO_IDS`)**:
   - The YouTube section already embeds the live channel uploads playlist (`UUu6oirfwKQwGNp3NNgmSbnQ`) and links directly to `https://www.youtube.com/channel/UCu6oirfwKQwGNp3NNgmSbnQ`.
   - To also display individual clickable video thumbnail cards, add comma-separated 11-character public video IDs from your channel to `VITE_YOUTUBE_VIDEO_IDS`.
3. **Backend Enquiry Email / CRM Endpoint (`VITE_ENQUIRY_API_ENDPOINT`)**:
   - Without a backend URL configured, enquiry forms validate input and provide direct WhatsApp and Email transmission links without falsely claiming server delivery.
   - Set `VITE_ENQUIRY_API_ENDPOINT` to a `POST` webhook or backend email API endpoint to enable automatic server-side delivery.
4. **Live Domain Sitemap Update**:
   - Prefix `<loc>` URLs in `public/sitemap.xml` and the `Sitemap:` line in `public/robots.txt` with your live `https://yourdomain.com` domain before submitting to Google Search Console.
