# Pokédex App

A modern, responsive Pokédex web application built with React and TypeScript. Browse, search, and explore detailed information about Pokémon — powered by the [PokéAPI](https://pokeapi.co/).

🌐 **Live Demo:** [https://pokedex-app-ahmad-hamdi.netlify.app](https://pokedex-app-ahmad-hamdi.netlify.app)

---

## Features

- **Browse Pokémon** — Paginated list with a "Load More" button for on-demand loading.
- **Search by Name** — Intelligent search that checks locally loaded data first before fetching from the API, minimizing unnecessary network requests.
- **Filter by Type** — Filter Pokémon by type (Fire, Water, Grass, etc.) using a dropdown selector.
- **Detailed View** — Click any Pokémon card to view base stats, abilities, height, weight, and official artwork in a modal dialog.
- **Dark / Light Mode** — Toggle between dark and light themes with a single click.
- **Responsive Design** — Fully responsive layout optimized for mobile, tablet, and desktop screens.

## Tech Stack

| Category        | Technology                                                        |
| --------------- | ----------------------------------------------------------------- |
| Framework       | [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| Build Tool      | [Vite](https://vite.dev/)                                         |
| Styling         | [Tailwind CSS 4](https://tailwindcss.com/)                        |
| UI Components   | [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/) |
| Data Fetching   | [SWR](https://swr.vercel.app/) + [Axios](https://axios-http.com/) |
| Icons           | [Lucide React](https://lucide.dev/)                               |
| Testing         | [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) |
| API             | [PokéAPI](https://pokeapi.co/)                                    |
| Deployment      | [Netlify](https://www.netlify.com/)                               |

## Prerequisites

Ensure the following are installed on your machine:

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [pnpm](https://pnpm.io/) (v8 or higher)

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/ahmadhamdidev/pokedex-app.git
cd pokedex-app
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Start the Development Server

```bash
pnpm run dev
```

The application will be available at `http://localhost:5173`.

### 4. Build for Production

```bash
pnpm run build
```

The production-ready output will be generated in the `dist/` directory.

### 5. Preview the Production Build

```bash
pnpm run preview
```

## Available Scripts

| Command             | Description                                |
| ------------------- | ------------------------------------------ |
| `pnpm run dev`      | Start the local development server         |
| `pnpm run build`    | Compile TypeScript and build for production|
| `pnpm run preview`  | Preview the production build locally       |
| `pnpm run lint`     | Run ESLint to check for code quality issues|
| `pnpm run test`     | Run the test suite once                    |
| `pnpm run test:watch` | Run tests in watch mode                  |

## Project Structure

```
src/
├── components/           # Reusable UI components (shadcn/ui)
├── constants/            # Application constants (pagination, etc.)
├── lib/                  # Utility libraries
├── modules/
│   └── pokemon/          # Pokemon feature module
│       ├── components/   # PokemonCard, PokemonGrid, PokemonFilterBar
│       ├── pokemon.hook.ts       # Custom hooks (usePokemonList, usePokemonDetail, usePokemonTypes)
│       ├── pokemon.interface.ts  # TypeScript interfaces and types
│       ├── pokemon.service.ts    # API service layer
│       └── index.tsx             # Pokemon page component
├── tests/                # Unit tests
├── utils/                # Utility functions (type colors, formatters)
├── App.tsx               # Root application component
├── main.tsx              # Application entry point
└── index.css             # Global styles and theme configuration
```

## License

This project is open source and available under the [MIT License](LICENSE).
