# Movie browser

## Description

This app lets you browse popular movies, search for a movie by title, see its details and save your favorites.
It can be used by anyone who wants to find a movie to watch. The data comes from The Movie Database (TMDB).

## Screenshot

![movieApp-homepage](screenshots/movie app homepage.jpg)

## Live demo

[Open the app on Vercel](https://movie-browser-khaki.vercel.app/)

## Getting started

1. Clone the repository:

```bash
git clone https://github.com/btissambenzehaf100-lab/movie-browser.git
cd movie-browser
```

2. Install the dependencies:

```bash
npm install
```

3. Get a free API key on [themoviedb.org](https://www.themoviedb.org/) (Settings, then API). Create a file named `.env` in the project root and add your key:

```bash
VITE_TMDB_KEY=your_key_here
```

4. Start the app:

```bash
npm run dev
```

5. Open the address shown in the terminal (usually `http://localhost:5173`).

## Features

- see the list of popular movies
- search for a movie by title (the search is saved in the URL, so you can share or refresh it)
- open a detail page with the poster, genres, overview, release date and rating
- add or remove a movie from your favorites (saved in the browser with localStorage)
- loading, error and "no results" messages
- a page for unknown addresses (404)

## What I learned

During the process I learned how to fetch data from an API with `useEffect`, how to use React Router with page routes and URL parameters (`useParams`, `useSearchParams`), how to style with Tailwind CSS, how to keep an API key in an environment variable, and how to deploy on Vercel.

## Used technologies

Built with React, Vite, React Router, Tailwind CSS, JavaScript and the TMDB API.

## Author

By Btissam Benzehaf
[Github link](https://github.com/btissambenzehaf100-lab)