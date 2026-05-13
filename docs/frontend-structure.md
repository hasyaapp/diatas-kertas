# Frontend Structure

## Component Tree
```
src/
├── app/
│   ├── layout.tsx          # Root layout (fonts, metadata, lang)
│   ├── page.tsx            # Server component, loads data → PaperStore
│   ├── globals.css         # Theme, animations, hover effects
│   └── icon.svg            # Favicon
├── components/
│   ├── PaperStore.tsx      # Main orchestrator (shelf view + nav + overlay)
│   ├── BookCover.tsx       # Individual book card with hover effects
│   ├── BookFanOut.tsx      # Full-screen overlay with fanned cards
│   ├── PageDetail.tsx      # Single project detail view
│   └── Header.tsx          # PageTitle component
├── lib/
│   ├── data.ts             # Data loading functions
│   └── types.ts            # TypeScript type definitions
└── fonts/                  # Canva Sans Display (local font files)
```

## Data Flow
- `content/*.json` → `lib/data.ts` → `page.tsx` (server) → `PaperStore` (client)
- State: `openBookId` controls shelf ↔ fan-out transition
