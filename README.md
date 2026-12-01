# MERN Articles Portal: React Router, Axios and Express

A multi-page Single-Page Application for publishing and browsing articles.
The React front end navigates between pages with **React Router v6** and talks
to an **Express REST API** through **Axios**, with **CORS** configured between
the two origins.

Built for the MERN Stack course at École Polytechnique de Sousse (Session 7).


## Features

- **Multi-page navigation** without page reloads, with an active menu link
- **Persistent layout**: navbar and footer written once, pages injected with `<Outlet />`
- **Article catalogue** loaded from the API, with loading and error states
- **Article detail** page driven by a dynamic URL (`/articles/:id`)
- **Publish form** that sends a `POST` request and redirects to the list
- **Delete** an article from its detail page
- **Instant category filter** (Tous, Architecture, Front-End, Back-End)
- **Custom 404 page** with a back button

## Architecture

| Layer | Technology | Port |
|---|---|---|
| Client | React 18, Vite, React Router v6, Axios | 5173 |
| API | Node.js, Express, CORS | 5000 |

The client uses one centralised Axios instance (`src/services/api.js`), so the API
address is written in a single place.

### API endpoints

| Method | Route | Description |
|---|---|---|
| GET | `/api/articles` | List all articles |
| GET | `/api/articles/:id` | Get one article (404 if missing) |
| POST | `/api/articles` | Create an article (400 if title or content is missing) |
| DELETE | `/api/articles/:id` | Delete an article |

### Client routes

| Path | Page |
|---|---|
| `/` | Home |
| `/articles` | Catalogue with filter |
| `/articles/:id` | Detail and delete |
| `/nouveau` | Publish form |
| `*` | 404 page |

## Project structure

```
├── server/
│   └── server.js             # Express API + CORS
└── src/
    ├── main.jsx              # BrowserRouter
    ├── App.jsx               # Route table (nested routes)
    ├── layouts/
    │   └── RootLayout.jsx    # Navbar + Outlet + Footer
    ├── services/
    │   └── api.js            # Axios instance
    ├── components/
    │   ├── Navbar.jsx
    │   └── Footer.jsx
    └── pages/
        ├── Accueil.jsx
        ├── ArticleList.jsx
        ├── ArticleDetail.jsx
        ├── ArticleCreate.jsx
        └── NotFound.jsx
```

## Getting started

```bash
git clone https://github.com/AmalMselmi/mern-articles-portal.git
cd mern-articles-portal
npm install
```

Run the API and the client in two terminals:

```bash
npm run server   # API on http://localhost:5000
npm run dev      # client on http://localhost:5173
```

The articles are stored in memory on the server, so they reset when the API restarts.

## What I implemented

- Nested routes with a shared layout, so the navbar is never duplicated
- `useParams` to read the article id and `useNavigate` for redirects after create and delete
- The loading / error / data pattern with `useEffect` and `try ... catch ... finally`
- A client-side category filter computed on each render, with no extra request
- Axios error handling for a missing article (404) and for a stopped server

## Tech stack

React 18, Vite, React Router v6, Axios, Express, CORS

## Author

**Amal Mselmi**: Software Engineering student, École Polytechnique de Sousse
[GitHub](https://github.com/AmalMselmi)