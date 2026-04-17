# AI Coding Instructions for site-blog

## Project Overview

Next.js 16 blog/landing page using **Pages Router** (not App Router), TypeScript, Tailwind CSS, and Contentlayer for markdown-based blog posts. The project showcases a product landing page with blog functionality.

## Tech Stack & Core Dependencies

- **Framework**: Next.js 16 with Pages Router (`/src/pages` directory)
- **Content**: Contentlayer for type-safe markdown posts in `/posts` directory
- **Styling**: Tailwind CSS with custom design system + shadcn/ui components
- **UI Library**: Radix UI primitives via shadcn/ui + Lucide React icons
- **Fonts**: Next.js font optimization with Inter (body) and PT Sans Caption (headings)

## Architecture Patterns

### Component Organization

Components follow a **barrel export pattern** with `index.ts` files:

```
src/components/component-name/
  component-name.tsx   # Implementation
  index.ts             # Export barrel
```

Example from [src/components/active-link/index.ts](src/components/active-link/index.ts):

```typescript
export * from './active-link'
```

### Import Aliases

Use `@/*` for all src imports (configured in [tsconfig.json](tsconfig.json)):

```typescript
import { Layout } from '@/components/layout'
import { cn } from '@/lib/utils'
```

### Template Architecture

Pages use **template composition** pattern:

- [src/pages/index.tsx](src/pages/index.tsx) → renders `<LandingPage />` template
- Templates in `src/templates/` compose multiple sections
- Sections are reusable components in `src/templates/*/sections/`

**LandingPage sections** (in render order):

1. `HeroSection` — headline, feature bullets, CTA button, hero illustration
2. `FeatureSection` — feature cards grid (Simples, Prático, Personalizável)
3. `SupportSection` — three support cards with icons
4. `CustomerStorySection` — testimonial cards with customer photos
5. `CallToAction` — gradient section with final CTA button

### Layout System

Global layout wraps all pages via [\_app.tsx](src/pages/_app.tsx):

```typescript
// All pages automatically get Header + Footer
<Layout>
  <Component {...pageProps} />
</Layout>
```

## Styling Conventions

### Custom Design System

The project has a **custom color palette and typography scale** defined in [tailwind.config.ts](tailwind.config.ts):

**Colors**: `blue-100/200/300/400`, `cyan-100/200/300`, `gray-100-800` (NOT default Tailwind colors)

**Typography classes** (custom):

- Headings: `text-heading-hg` (48px), `text-heading-xl` (32px), `text-heading-lg` (28px), `text-heading-md` (24px), `text-heading-sm` (20px), `text-heading-xs` (16px)
- Body: `text-body-md` (16px), `text-body-sm` (14px), `text-body-xs` (12px)
- Tag: `text-body-tag` (12px, 500 weight, letter-spacing 0.6px — used for section labels/badges)
- Actions: `text-action-md` (16px), `text-action-sm` (14px)

**Font families**:

- `font-sans`: PT Sans Caption (headings)
- `font-inter`: Inter (body text, default)

### shadcn/ui Integration

UI components use shadcn/ui with customizations:

- Install with: `npx shadcn@latest add <component>`
- Config: [components.json](components.json)
- Custom variants in [src/components/ui/button.tsx](src/components/ui/button.tsx):
  - `variant="primary"` - Blue rounded-full button (**default variant**)
  - `variant="secondary"` - Gray rounded-full button

### Animations

The project uses `tailwindcss-animate` plugin (configured in [tailwind.config.ts](tailwind.config.ts)). Use Tailwind animation utilities normally.

### Utility Function

Use `cn()` helper from [src/lib/utils.ts](src/lib/utils.ts) to merge Tailwind classes:

```typescript
className={cn('base-classes', conditionalClasses, className)}
```

## Content Management (Contentlayer)

Blog posts are markdown files in `/posts` with frontmatter:

```markdown
---
title: Post title
description: Post description
date: 2024-12-20 10:20:00
image: /assets/image.png
---

Post content here...
```

Configuration in [contentlayer.config.ts](contentlayer.config.ts) generates:

- Type-safe `Post` type
- Computed `slug` field from filename
- Import from: `contentlayer/generated`

## Development Workflow

### Commands

```bash
npm run dev    # Start dev server (localhost:3000)
npm run build  # Production build
npm run lint   # ESLint check
```

### Key Development Notes

1. **Contentlayer + Turbopack**: Empty `turbopack: {}` in [next.config.ts](next.config.ts) silences compatibility warnings
2. **React 19**: Project uses React 19.2.0 (latest)
3. **Strict Mode**: TypeScript strict mode enabled
4. **Font Loading**: Fonts configured in [src/components/layout/layout.tsx](src/components/layout/layout.tsx) with `next/font/google`

## Common Patterns

### Images

Use `next/image` for all images:

```typescript
// Fixed dimensions
<Image src="/hero-section.svg" alt="..." width={200} height={400} />

// Fill parent container (use className with object-cover/contain)
<div className="relative h-10 w-10 overflow-hidden rounded-full">
  <Image src={avatar} alt={name} fill className="object-cover" />
</div>
```

### Creating New Components

1. Create folder in `src/components/component-name/`
2. Add `component-name.tsx` with typed props
3. Export via `index.ts`
4. Use named exports, not default

### Logo

Use the `<Logo>` component ([src/components/logo/logo.tsx](src/components/logo/logo.tsx)) which renders a linked `next/image` pointing to `/logo.svg`:

```typescript
import { Logo } from '@/components/logo'
<Logo />
```

### Adding Navigation Links

Use `<ActiveLink>` component ([src/components/active-link/active-link.tsx](src/components/active-link/active-link.tsx)) instead of plain `<Link>`:

```typescript
<ActiveLink href="/blog">Blog</ActiveLink>
```

Automatically highlights based on current route.

### Creating Buttons

Use shadcn Button with custom variants:

```typescript
<Button variant="primary" asChild>
  <Link href="/path">Button Text</Link>
</Button>
```

Use `asChild` when wrapping Link components.

### Building Sections

Landing page sections follow this pattern:

```typescript
export const SectionName = () => {
  return (
    <section className="container">
      {/* Section content */}
    </section>
  )
}
```

## What NOT to Do

- ❌ Don't use App Router conventions (`app/` directory) - this is Pages Router
- ❌ Don't use default Tailwind color names without checking [tailwind.config.ts](tailwind.config.ts) - custom palette in use
- ❌ Don't use arbitrary font sizes - use custom typography scale (`text-heading-*`, `text-body-*`)
- ❌ Don't import components from nested paths - use barrel exports via `index.ts`
- ❌ Don't add `@tailwindcss/typography` or other plugins without checking compatibility with shadcn/ui

## Pages

| Rota    | Arquivo                                              | Descrição                                  |
| ------- | ---------------------------------------------------- | ------------------------------------------ |
| `/`     | [src/pages/index.tsx](src/pages/index.tsx)           | Landing page (renderiza `<LandingPage />`) |
| `/blog` | [src/pages/blog/index.tsx](src/pages/blog/index.tsx) | Listagem de posts do blog                  |

## File References

- Config: [next.config.ts](next.config.ts), [tailwind.config.ts](tailwind.config.ts), [components.json](components.json)
- Content: [contentlayer.config.ts](contentlayer.config.ts), `/posts/*.md`
- Entry: [src/pages/\_app.tsx](src/pages/_app.tsx), [src/pages/index.tsx](src/pages/index.tsx)
- Layout: [src/components/layout/layout.tsx](src/components/layout/layout.tsx)
- Components: [src/components/logo/logo.tsx](src/components/logo/logo.tsx), [src/components/active-link/active-link.tsx](src/components/active-link/active-link.tsx), [src/components/ui/button.tsx](src/components/ui/button.tsx)
