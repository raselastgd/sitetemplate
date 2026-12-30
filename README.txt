Probey Services local preview
=============================

Open http://probeyservices.test/ on this Mac with Herd running.

Alternatively run the following command in this directory with Python 3.9+.

    python3 serve.py

Open http://127.0.0.1:8000/ and press Ctrl+C in the terminal to stop.
Use --port 8080 if port 8000 is busy. Serve this folder at the site root.
Opening index.html directly from Finder will skip the local HTTP server.

Contents
--------

The export contains 374 page documents including the homepage, service pages,
case studies, articles and policies. Each page has its own index.html. The
markup and embedded page data work together with the compiled Next.js client
in _next/static. The public frontend runs directly from these files.
The preview runs without a package installation or build step.

Editing the homepage header and hero
------------------------------------

The homepage uses the Together AI section in
src/sections/hero-and-trusted-customers/. Its images, fonts and logos are local.
The main navigation uses the ASTGD desktop and mobile menus from the original
site layout. The logo, announcements and call-to-action links point to Together AI.

After editing the section, run npm ci once and npm run build from this directory.
The build refreshes the rendered section in index.html, the assets in homepage/
and the two astgd-home-*.js files in _next/static/chunks/. The build uses the
original exported Next.js chunks as templates. Keep those files in place.
The homepage palette and mobile section visibility are in src/homepage.css.

Keep the full index.html when copying or deploying the site. The scripts at
the end of the file contain the page data needed by the menus, counters,
slides, tabs and contact steps. A shortened HTML preview will lose those
interactions. Serve the site at the domain root so /_next and /api resolve.

Preview behavior
----------------

local.js handles navigation between saved pages, blog search, and read-only
JSON data in api/. Fonts, images, 3D textures and the silent product demos
are served from disk. A few images and icons unavailable at the source use
local substitutes. Unavailable testimonial clips show a poster and text.

Form submission, newsletter subscriptions, live AI replies and analytics
are disabled in the preview. External booking, phone, mail and social links
still open their original destinations.

The working directory also contains a separate pulumi-app project and legacy
captures. These are excluded from the preview ZIP.
