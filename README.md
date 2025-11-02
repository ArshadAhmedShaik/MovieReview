# Movie Review App

Small Express + EJS demo that lists movies from a simple `data.json` file and shows details for each movie.

## Features
- List movies with image, title, genre and rating
- Filter movies by genre using `?genre=<genre>` on the `/movies` route
- View movie details on `/movies/:id`
- Static assets served from the `public` directory

## Prerequisites
- Node.js (v14+ recommended)
- npm (bundled with Node.js)

## Install
From the project root:

```powershell
npm install
```

This will install `express` and `ejs` per `package.json`.

## Run
Start the app with Node:

```powershell
node app.js
```

The app listens on port 3000 by default. Open http://localhost:3000 in your browser.

## Routes
- `/` — redirects to `/movies`
- `/movies` — shows the movie list. Optional query: `?genre=Action` (case-insensitive)
- `/movies/:id` — shows details for a single movie (404 if not found)

## Data
The sample data lives in `data.json` and contains a `movies` array with fields: `id`, `title`, `genre`, `rating`, and `image` (path under `public/images`).

## Files of interest
- `app.js` — main Express app and route definitions
- `data.json` — sample movie data
- `views/` — EJS templates (`movies.ejs`, `movieDetails.ejs`, `partials/header.ejs`, `partials/footer.ejs`)
- `public/` — static assets (CSS, images). CSS is in `public/css/style.css`
- `package.json` — project metadata and dependencies

## Notes / Tips
- To change the port, edit the `port` variable in `app.js`.
- Add more movies by editing `data.json` and placing corresponding images in `public/images/`.
- There are no test scripts configured. You can add an npm `start` script if you prefer, e.g.:

```json
"scripts": {
  "start": "node app.js"
}
```

Then run with `npm start`.

## License
This is a small demo project. Add a license file if you intend to publish.
