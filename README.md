# 🎬 Movie Library

A role-based movie library web app with user authentication, an admin panel for managing the movie catalog, and a browsing experience with filters, a hero carousel, and a cart system — built with React, Vite, Material UI, and Bootstrap.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![MUI](https://img.shields.io/badge/MUI-Material%20UI-007FFF?logo=mui&logoColor=white)](https://mui.com/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## 🎯 What it does

Movie Library is a full-featured movie catalog app with two distinct experiences:

**👤 User side**
- Sign up / log in (with hashed passwords via `bcryptjs`)
- Browse movies with a hero carousel and filterable grid
- View movie details in a modal
- Add movies to a cart

**🛠️ Admin side**
- Manage the movie catalog — add, edit, and organize movie entries
- A dedicated admin movie card view for catalog management

Movie data is stored locally (`movies.json`) rather than pulled from an external API, so the admin panel is the source of truth for what appears in the catalog.

---

## ✨ Key Features

- 🔐 **Authentication** — signup/login flow with password hashing (`bcryptjs`) and an `AuthContext` managing session state
- 🛠️ **Admin panel** — dedicated views (`Admin.jsx`, `AdminMovieCard.jsx`) for managing the movie catalog
- 🎠 **Hero slider** — a rotating banner to highlight featured movies
- 🔍 **Filters** — narrow down the movie grid by category/criteria
- 🖼️ **Movie cards & modal** — clean grid view with a detail modal per movie
- 🛒 **Cart page** — add movies to a cart
- 🎨 **Custom MUI theme** — consistent design system via `theme.jsx`
- 🧭 **Context-driven state** — `AuthContext` and `MovieContext` manage global auth and movie data

---

## 🧠 Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | Core UI library |
| Vite | Build tool & dev server |
| React Router DOM | Client-side routing/navigation |
| Material UI (MUI) | Component library, icons, custom theme |
| Bootstrap 5 | Layout and utility styling |
| Emotion | Styling engine used by MUI |
| animate.css | CSS animations |
| bcryptjs | Password hashing for authentication |
| ESLint | Code linting |

---

## 📂 Project Structure

```
Movie-Library-Project/
├── public/
│   ├── movies.json          # Movie catalog data
│   └── vite.svg
├── src/
│   ├── assets/
│   │   ├── Poster/           # Movie poster images
│   │   └── react.svg
│   ├── components/
│   │   ├── Admin.jsx              # Admin dashboard
│   │   ├── AdminMovieCard.jsx     # Admin-side movie card/management view
│   │   ├── AuthPages.css
│   │   ├── CartPage.jsx           # Cart view
│   │   ├── Filters.jsx            # Movie filtering UI
│   │   ├── HeroSlider.jsx         # Homepage banner carousel
│   │   ├── Login.jsx
│   │   ├── MovieCard.jsx          # User-facing movie card
│   │   ├── MovieModal.jsx         # Movie detail modal
│   │   ├── Navbar.jsx
│   │   ├── Register.jsx
│   │   ├── UserHome.jsx           # Main user landing/browsing page
│   │   └── users.json             # User account data
│   ├── contexts/
│   │   ├── AuthContext.jsx        # Auth/session state
│   │   └── MovieContext.jsx       # Movie catalog state
│   ├── styles/
│   │   └── formStyles.css
│   ├── userDetails/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   ├── index.css
│   ├── styles.css
│   └── theme.jsx                  # Custom MUI theme
├── index.html
├── package.json
├── vite.config.js
└── eslint.config.js
```

---

## ⚙️ Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/Alpana176/Movie-Library-Project.git
cd Movie-Library-Project
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
```

### 5. Preview the production build
```bash
npm run preview
```

### 6. Lint the code
```bash
npm run lint
```

---

## 📌 Roadmap

- [ ] Deploy the app live (Vercel or Netlify work well for a Vite app with no backend)
- [ ] Add a live demo link and screenshots to this README
- [ ] Consider migrating `movies.json`/`users.json` to a real backend or database for persistence beyond local storage

---

## 🤝 Contributing

This is a personal learning/portfolio project. Feedback and suggestions are welcome — feel free to open an issue.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 🙋‍♀️ Author

**Alpana Choubey**
[LinkedIn](https://www.linkedin.com/in/alpana-choubey-28152422a) • [GitHub](https://github.com/Alpana176)
