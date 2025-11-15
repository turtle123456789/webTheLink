# Copilot Instructions for Real Estate Project

## Project Overview
This is a **Next.js 16 real estate showcase application** built with React 19, TypeScript, and Tailwind CSS v4. The project demonstrates Vietnamese real estate projects (primary focus: "The Link City" in Đồng Nai province).

## Architecture & Data Flow

### Directory Structure
- **`app/`**: Next.js App Router pages using file-based routing
  - `page.tsx`: Home page (landing)
  - `projects/page.tsx`: Projects listing page
  - `projects/[slug]/page.tsx`: Dynamic project detail page (currently loads JSON via require)
- **`data/projects/`**: JSON files containing project metadata (location, infrastructure, planning, connections)
- **`components/`**: Empty (no reusable components yet)
- **`lib/`**: Empty (utility functions can be added here)
- **`styles/`**: Global styling via Tailwind CSS with theme variables

### Key Data Pattern
Projects are stored as **JSON files** in `/data/projects/` and accessed dynamically:
```tsx
// app/projects/[slug]/page.tsx
const data = require(`@/data/${slug}.json`);
```
⚠️ **Note**: This uses runtime `require()` for dynamic imports. As project scales, consider static imports or a data layer.

### Path Aliases
- **`@/*`** maps to root directory, enabling clean imports:
  ```tsx
  import projects from "@/data/projects/the-link-city.json";
  ```

## Development Workflows

### Local Development
```powershell
npm run dev              # Start Next.js dev server (http://localhost:3000)
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint with Next.js + TypeScript rules
```

### Key Configuration Files
- **`next.config.ts`**: Empty config (add customizations here as needed)
- **`tsconfig.json`**: Strict mode enabled, ES2017 target, path aliases configured
- **`eslint.config.mjs`**: Uses Next.js core-web-vitals + TypeScript rules
- **`postcss.config.mjs`**: Tailwind CSS v4 with inline `@theme`

## Styling Convention
- **Tailwind CSS v4** with `@import "tailwindcss"` in `app/globals.css`
- Theme variables in `:root` CSS variables (background/foreground)
- Dark mode support via `@media (prefers-color-scheme: dark)`
- Font stack: Geist Sans (default), Geist Mono (monospace)
- Use **inline Tailwind classes** for all styling (avoid custom CSS where possible)

## Project-Specific Patterns

### Localization
Content uses **Vietnamese language**:
- Page titles: "Dự án nổi bật" (Featured Projects)
- Button text: "Xem chi tiết" (View Details)
- When adding new pages, maintain Vietnamese labels for consistency

### JSON Project Schema
See `/data/projects/the-link-city.json` for structure:
```json
{
  "id": "slug-format",
  "name": "Display Name",
  "slug": "url-safe-slug",
  "province": "Province Name",
  "summary": "Brief description",
  "overview": { "scale": "...", "developer": "...", "products": "..." },
  "infrastructure": { "internal": "...", "external": "..." },
  "planning": { "description": "...", "advantages": [...] },
  "locationHighlights": { "connections": [...], "majorRoads": [...] }
}
```
When adding new projects, follow this schema for consistency.

## Common Tasks

### Add a New Project
1. Create `/data/projects/new-project-slug.json` with schema above
2. Projects auto-appear on `/projects` page (currently hardcoded to show one)
3. Dynamic route `/projects/[slug]` loads matching JSON file

### Add New Page
1. Create `.tsx` file in `app/` following Next.js App Router conventions
2. Use path aliases (`@/`) for imports
3. Apply Tailwind classes for styling; follow dark mode pattern

### Update Styling
- Modify `app/globals.css` for theme variables or global rules
- Use `className` props with Tailwind utilities on components
- Test dark mode with browser DevTools color scheme

## Integration Points & Dependencies
- **Next.js 16**: Framework with App Router and built-in image optimization
- **React 19**: UI library (use functional components, hooks)
- **Tailwind CSS v4**: Styling with `@import` directive (newer syntax)
- **TypeScript 5**: Strict type checking
- **ESLint 9**: Enforces Next.js and TypeScript best practices

## Notes for AI Agents
- Dynamic import via `require()` in `[slug]/page.tsx` works but consider migration to static imports for better build optimization
- `components/` and `lib/` are empty—create utilities/components here as features expand
- No API routes present; project is currently frontend-only showcase
- Vietnamese content is primary; maintain consistency in labels/descriptions
