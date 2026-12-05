# AB Amaco Builders – static website

HTML5 + Tailwind CSS (CDN) + vanilla JavaScript. No backend.

## Run locally
    cd construction-website
    python3 -m http.server 8000   # then open http://localhost:8000
(Opening index.html directly also works; internet is needed for the Tailwind CDN.)

## Connect the quote form (Formspree)
1. Create a form at formspree.io and copy its ID.
2. In projects-contact.html replace `YOUR_FORM_ID` in the form `action` URL.
Until then the form shows an honest "not connected" message and sends nothing. Success is shown only when Formspree returns an OK response.

## Before going live
Replace `https://www.abamacobuilders.com` (canonical, Open Graph, JSON-LD, robots.txt, sitemap.xml) with the real domain.

## Deploy (static hosting)
Upload the folder contents to Netlify, Vercel, Cloudflare Pages, GitHub Pages or any web host. All paths are relative (./), so subdirectory hosting works.
