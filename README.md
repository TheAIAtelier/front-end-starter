# Front-End Starter Kit

🚀 A modern, production-ready React starter kit with all the essentials.

## ✨ Features

- ⚡ **Vite** - Lightning fast dev server & builds
- ⚛️ **React 19** - Latest React with automatic batching
- 📘 **TypeScript** - Type safety out of the box
- 🎨 **TailwindCSS v4** - Utility-first CSS framework
- 🛣️ **React Router v7** - Client-side routing
- 🐻 **Zustand** - Lightweight state management
- 🔔 **Sonner** - Beautiful toast notifications
- 🎯 **Lucide Icons** - Beautiful open source icons
- 🔧 **ESLint + Prettier** - Code quality & formatting
- 🐶 **Husky + lint-staged** - Pre-commit hooks

## 📁 Project Structure

```
src/
├── components/     # Reusable UI components
├── hooks/          # Custom React hooks
├── layouts/        # Page layouts
├── lib/            # Utilities (cn, etc.)
├── pages/          # Route pages
└── stores/         # Zustand stores
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📝 Available Scripts

| Command            | Description               |
| ------------------ | ------------------------- |
| `npm run dev`      | Start development server  |
| `npm run build`    | Build for production      |
| `npm run preview`  | Preview production build  |
| `npm run lint`     | Lint code with ESLint     |
| `npm run lint:fix` | Fix linting issues        |
| `npm run format`   | Format code with Prettier |

## 🛠️ Path Aliases

Use `@/*` to import from the `src` directory:

```tsx
import { Button } from '@/components'
import { useCounterStore } from '@/stores'
import { cn } from '@/lib/utils'
```

## 🎨 Styling with `cn` Utility

Merge Tailwind classes conditionally:

```tsx
import { cn } from '@/lib/utils'

;<div
  className={cn(
    'base-classes',
    isActive && 'active-classes',
    variant === 'primary' && 'primary-classes'
  )}
/>
```

## 📦 State Management with Zustand

```tsx
// Create a store
import { create } from 'zustand'

interface CounterState {
  count: number
  increment: () => void
}

export const useCounterStore = create<CounterState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}))

// Use in components
const { count, increment } = useCounterStore()
```

## 📄 License

MIT
