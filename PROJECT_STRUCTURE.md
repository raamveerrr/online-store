# Project Structure

## Directory Overview

```
anti-chaos/
├── app/                          # Next.js App Router
│   ├── collections/              # Collection pages
│   │   ├── [slug]/              # Dynamic collection pages
│   │   │   └── page.tsx
│   │   └── new-arrivals/        # New Arrivals page
│   │       └── page.tsx
│   ├── products/                 # Product pages
│   │   └── [id]/                # Dynamic product pages
│   │       └── page.tsx
│   ├── globals.css              # Global styles & Tailwind
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page
│
├── components/                   # React components
│   ├── collections/             # Collection components
│   │   ├── collection-hero.tsx  # Hero banner component
│   │   └── filter-sort.tsx      # Filter & sort controls
│   ├── layout/                  # Layout components
│   │   ├── footer.tsx           # Site footer
│   │   └── header.tsx           # Site header/navigation
│   ├── products/                # Product components
│   │   ├── product-card.tsx     # Product card component
│   │   └── product-grid.tsx     # Product grid layout
│   └── ui/                      # ShadCN UI components
│       ├── button.tsx
│       ├── dropdown-menu.tsx
│       ├── separator.tsx
│       └── tabs.tsx
│
├── hooks/                        # Custom React hooks
│   ├── index.ts                 # Hook exports
│   └── use-cart.ts              # Shopping cart hook
│
├── lib/                          # Utility libraries
│   ├── constants.ts             # App constants
│   ├── format.ts                # Formatting utilities
│   └── utils.ts                 # General utilities
│
├── types/                        # TypeScript definitions
│   └── index.ts                 # Type definitions
│
├── public/                       # Static assets
│
└── Configuration Files
    ├── components.json          # ShadCN UI config
    ├── next.config.js           # Next.js config
    ├── package.json             # Dependencies
    ├── postcss.config.js        # PostCSS config
    ├── tailwind.config.ts       # Tailwind config
    └── tsconfig.json            # TypeScript config
```

## Component Architecture

### Layout Components
- **Header**: Main navigation with logo, menu items, and utility icons
- **Footer**: Site footer with links and information

### Product Components
- **ProductCard**: Individual product display card
- **ProductGrid**: Responsive grid layout for products

### Collection Components
- **CollectionHero**: Hero banner for collection pages
- **FilterSort**: Filtering and sorting controls

### UI Components (ShadCN)
- **Button**: Customizable button component
- **DropdownMenu**: Dropdown menu component
- **Tabs**: Tab navigation component
- **Separator**: Visual separator component

## Key Features

### ✅ Implemented
- Next.js 14 App Router setup
- Tailwind CSS configuration
- ShadCN UI component library
- Framer Motion animations
- TypeScript type safety
- Responsive design
- Production-ready folder structure
- Header with navigation
- Footer component
- Product and collection pages structure
- Shopping cart hook (UI ready)
- Filter and sort components

### 🚧 Ready for Backend Integration
- Product data fetching
- Collection data fetching
- Shopping cart persistence
- User authentication
- Search functionality
- Payment integration

## Development Workflow

1. **Install dependencies**: `npm install`
2. **Run development server**: `npm run dev`
3. **Build for production**: `npm run build`
4. **Start production server**: `npm start`

## Next Steps

1. Add backend API integration
2. Implement data fetching with React Query or SWR
3. Add product images and content
4. Implement shopping cart functionality
5. Add user authentication
6. Integrate payment processing
7. Add search functionality
8. Implement product reviews

