# Feature-Sliced Design Article Management App

A modern React application built with **Feature-Sliced Design (FSD)** architecture, demonstrating best practices for scalable front-end development. This project implements an article management system with user authentication, CRUD operations, and a clean, maintainable codebase.

## 🏗️ Architecture

This project follows the [Feature-Sliced Design](https://feature-sliced.design/) methodology, which provides:

- **🔄 Clear separation of concerns** through layers and slices
- **📦 High modularity** and reusability
- **🧪 Easy testing** and maintenance
- **👥 Team collaboration** with predictable project structure

### FSD Layers Structure

```
src/
├── app/           # Application layer (routing, providers, stores)
├── pages/         # Pages layer (complete page components)
├── widgets/       # Widgets layer (complex UI components)
├── features/      # Features layer (user interactions)
├── entities/      # Entities layer (business entities)
└── shared/        # Shared layer (reusable code)
```

## 🚀 Features

- ✅ **Article Management**: Create, read, update, delete articles
- ✅ **User Authentication**: Login/logout functionality
- ✅ **Search & Pagination**: Find and navigate through articles
- ✅ **Responsive Design**: Mobile-first approach with Tailwind CSS
- ✅ **Type Safety**: Full TypeScript support
- ✅ **State Management**: Redux Toolkit with RTK Query
- ✅ **Modern UI**: Radix UI components with shadcn/ui
- ✅ **Form Handling**: React Hook Form with Zod validation

## 🛠️ Tech Stack

### Core

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server

### State Management

- **Redux Toolkit** - State management
- **RTK Query** - Data fetching and caching

### Styling

- **Tailwind CSS 4** - Utility-first CSS framework
- **Radix UI** - Headless UI components
- **shadcn/ui** - Component library
- **Lucide React** - Icon library

### Routing & Forms

- **React Router DOM** - Client-side routing
- **React Hook Form** - Form handling
- **Zod** - Schema validation

### Development

- **ESLint** - Code linting
- **JSON Server** - Mock API for development

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd feature-sliced-design
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Start the mock API server** (in a separate terminal)

   ```bash
   npm run server
   ```

5. **Open your browser**
   - Frontend: [http://localhost:5173](http://localhost:5173)
   - API Server: [http://localhost:5000](http://localhost:5000)

## 📁 Project Structure

### Detailed FSD Structure

```
src/
├── app/                        # Application configuration
│   ├── providers/             # App providers (Router, Store, Theme)
│   ├── router/                # Routing configuration
│   ├── stores/                # Global store setup
│   └── styles/                # Global styles
│
├── pages/                     # Page components
│   ├── HomePage/              # Home page with articles list
│   ├── ArticleReadPage/       # Article detail view
│   ├── ArticleEditPage/       # Article editing
│   └── LoginPage/             # User authentication
│
├── widgets/                   # Complex UI widgets
│   └── articleList/           # Article list widget
│       ├── model/             # Widget state logic
│       └── ui/                # Widget UI components
│
├── features/                  # User interaction features
│   ├── article-create/        # Article creation feature
│   ├── article-edit/          # Article editing feature
│   ├── article-delete/        # Article deletion feature
│   ├── article-search/        # Article search feature
│   ├── article-pagination/    # Pagination feature
│   └── login/                 # Authentication feature
│
├── entities/                  # Business entities
│   ├── article/               # Article entity
│   │   ├── api/               # Article API calls
│   │   ├── model/             # Article state & types
│   │   └── ui/                # Article UI components
│   └── user/                  # User entity
│       ├── api/               # User API calls
│       ├── model/             # User state & types
│       └── lib/               # User utilities
│
└── shared/                    # Shared resources
    ├── api/                   # Base API configuration
    ├── config/                # App configuration
    ├── lib/                   # Utilities and hooks
    └── ui/                    # Reusable UI components
```

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run server` - Start JSON server (mock API)

## 🔧 Configuration

### API Configuration

The mock API runs on port 5000 with the following endpoints:

- `GET /articles` - Get all articles
- `GET /articles/:id` - Get article by ID
- `POST /articles` - Create new article
- `PUT /articles/:id` - Update article
- `DELETE /articles/:id` - Delete article
- `GET /users` - Get all users
- `POST /users` - Create user

### Environment Setup

Create a `.env` file for environment variables:

```env
VITE_API_URL=http://localhost:5000
```

## 🧪 Development Guidelines

### FSD Principles

1. **Layers Independence**: Higher layers can only import from lower layers
2. **Slices Isolation**: Slices on the same layer cannot directly import from each other
3. **Public API**: Each slice exposes a public API through `index.ts`

### Import Rules

```typescript
// ✅ Allowed - importing from lower layers
import { Button } from "shared/ui";
import { Article } from "entities/article";

// ❌ Not allowed - importing from same layer slice
import { UserCard } from "entities/user"; // from entities/article

// ❌ Not allowed - importing from higher layers
import { ArticlePage } from "pages/ArticlePage"; // from entities/article
```

## 📚 Resources

- [Feature-Sliced Design Documentation](https://feature-sliced.design/)
- [React Documentation](https://react.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/)

```

```
