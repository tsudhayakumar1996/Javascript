# PageTurn

A small online bookstore we build step by step, one JS / Web API concept at a time.

## Run

```bash
cd pageturn
node server/server.js
```

Open http://localhost:8001

## Structure

```
pageturn/
├── server/
│   ├── server.js        API + static files (port 8001)
│   └── data/books.json  12 sample books
└── public/              everything the browser loads
    ├── index.html
    ├── css/styles.css
    └── js/
        ├── devlog.js    devlog('msg') → timestamped console log
        ├── config.js    store settings
        ├── analytics.js pretend third-party script
        └── app.js       the app (module)
```

## Handy

- Slow any file or API call: add `?delay=1500` (ms) to its URL.
- API so far: `GET /api/books`, `GET /api/books/:id`
