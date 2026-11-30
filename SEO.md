# SEO notes
Built in: unique title and description, one H1 with business name and place, semantic landmarks, `address`, verified-facts FAQ, ProfessionalService JSON-LD (name, phone, address, map link only; no rating, hours or coordinates), lazy images, SVG favicon, noindex headers for helper files.
Not generated until the real domain is known: canonical, og:url, og:image, sitemap.xml, robots Sitemap line. Run `node tools/seo-build.mjs https://YOUR-DOMAIN` (Netlify runs it on deploy with its `URL`).
Sample destinations, services and steps are rendered by JavaScript only and are not in static HTML, so sample text is not indexed as real.
Next steps: add the domain; add a Search Console property and submit `sitemap.xml`; claim and update the Google Business Profile (same name, address, phone, add the website link); add real photos and reviews. Indexing takes days to weeks and is not guaranteed.

## Pages
index, destinations, services, process and contact each have a unique title, description, one H1 (business name and place in a visually hidden prefix where the visual headline is a slogan) and the shared ProfessionalService JSON-LD (verified fields only). Destinations, services and steps are rendered from sample data, so they are deliberately not pre-rendered into the HTML until the owner confirms them.
