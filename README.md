# 🌍 Globe & Garland

A web app for discovering the world's great cultural festivals, celebrations, and rites - and deciding which one to travel to next.

## Features

- **93 festivals across every continent**, each with cultural background, highlights, practical travel tips, dates, crowd levels, cost guides, and photos
- **Search, filter, and sort** by continent, category, month, and rating
- **Compare** up to four events side by side - dates, ratings, crowds, and costs
- **Real traveler reviews** - visitors can read and post reviews (powered by Supabase)
- **Community suggestions** - anyone can propose a festival for the catalog
- **Support the project** via Ko-fi
- **Flight search** - coming soon

## Running locally

No build step, no dependencies - it's a fully static site. From the project root:

```sh
python3 -m http.server 8421
```

Then open `http://localhost:8421`. Any static file server works.

## Architecture

- Vanilla JavaScript (ES modules), Tailwind CSS via CDN - no framework, no bundler
- `js/data.js` - the festival catalog (content lives in code; no CMS)
- `js/views/` - one module per page (Discover, Detail, Compare, Suggest), rendered via a tiny hash router in `js/app.js`
- `js/reviews-api.js` + `js/config.js` - Supabase client for reviews and suggestions; the app degrades gracefully to "coming soon" states if credentials are absent
- Reviews are publicly readable and writable; suggestions are write-only for the public (readable only by the project owner via the Supabase dashboard). Both are enforced with Postgres Row Level Security.

## Content notes

- Festival photos are hotlinked from Wikimedia Commons and credited in the UI
- Sample reviews are illustrative; real visitor reviews appear alongside them
- Dates and cultural details are researched guides, not guarantees - always confirm with official sources before booking travel
