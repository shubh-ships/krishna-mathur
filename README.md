# Krishna Mati Studio website

React + Tailwind CSS, built with Vite.

    npm install
    npm run dev       # work on it, with live preview
    npm run build     # makes the finished site in dist/

To put it online, upload the contents of `dist/` to any web host. It needs no server setup.

- `src/works.json`: every artwork's title, text, medium, page colour and photos
- `src/studio.js`: email, phone and social media links
- `src/Home.jsx`: main page (the gallery rows are listed near the top)
- `src/Work.jsx`: the one layout all artwork pages share
- `src/Landscape.jsx`: the illustrated Kumaon scene
- `src/parts.jsx`: header, footer, logo mark and Aipan drawing
- `public/img/`: photos (`name.jpg` large, `name-s.jpg` small, `name-cut.webp` sculpture cutouts)

To add an artwork: put its photos in `public/img/`, add an entry to `src/works.json`, and add its slug to a row in `src/Home.jsx`.

Each artwork has its own link, such as `index.html#pichora`. Open the site through `npm run dev` or a web host; double-clicking `dist/index.html` will not work.
