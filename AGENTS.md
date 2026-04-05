<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AGENTS.md

## Project Overview

- **Name**: my-app
- **Type**: Next.js 16 web application with React 19
- **Purpose**: Modern React/Next.js application with Tailwind CSS and shadcn-like component patterns

## Tech Stack

- **Framework**: Next.js 16.2.2 (App Router)
- **React**: 19.2.4
- **Styling**: Tailwind CSS 4 with `@tailwindcss/postcss`
- **UI Components**: shadcn-style pattern using `class-variance-authority`, `clsx`, `tailwind-merge`
- **Icons**: lucide-react, @hugeicons/react, @remixicon/react
- **TypeScript**: 5.x

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Code Conventions

### Component Structure

Components follow this pattern:
- UI primitives in `src/components/ui/`
- Use `cn()` utility from `src/lib/utils.ts` for className merging
- Use `cva()` from `class-variance-authority` for variant components

### File Organization

```
src/
├── app/           # Next.js App Router pages and layouts
├── components/
│   └── ui/        # Reusable UI primitives (Button, etc.)
└── lib/
    └── utils.ts   # Utility functions (cn, etc.)
```

### Tailwind CSS

- Uses Tailwind CSS 4 with CSS-based configuration
- Custom styles in `src/app/globals.css`
- Dark theme styling in page components

### TypeScript

- Strict mode enabled
- Use absolute imports with `@/` prefix
- Path alias configured in tsconfig.json

## Important Notes

1. **Next.js 16** - This is a bleeding edge version. Check `node_modules/next/dist/docs/` for latest API changes
2. **React 19** - Uses new features including new hooks and compiler optimizations
3. **Babel Plugin** - Project uses `babel-plugin-react-compiler` for React 19 optimizations
4. **ESLint 9** - Uses flat config in `eslint.config.mjs`

## Guidelines for AI Agents

- Read relevant docs in `node_modules/next/dist/docs/` before making changes
- Follow existing component patterns in `src/components/ui/`
- Run `npm run lint` before committing any code changes
- Use TypeScript for all new files
- Prefer functional components with hooks