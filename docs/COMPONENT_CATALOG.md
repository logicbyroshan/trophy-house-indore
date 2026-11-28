# TROPHY HOUSE INDORE — COMPONENT CATALOG

**Location:** `src/components/ui/` (barrel export: `@/components/ui`)  
**Scope:** 24 unified, theme-aware, accessible UI primitives covering all 22 Phase 2 foundation requirements plus catalogue-specific helpers (`FilterPills`, `Pagination`).

---

## 1. Actions & Navigation

### 1.1 `Button` (`src/components/ui/Button.tsx`)
Polymorphic action button supporting `<button>`, Next.js `<Link>`, and external `<a>` tags (automatically adds `target="_blank" rel="noopener noreferrer"` for `http*` URLs).
- **Variants:** `primary` (ink), `secondary` (surface + border), `outline` (champagne-gold outline), `ghost`, `gold` (metallic gold foil with hover sheen sweep), `destructive` (accessible crimson), `whatsapp` (refined emerald), `tertiary` (champagne wash), `on-ink-outline`.
- **Sizes:** `sm` (`36px`), `md` (`44px`), `lg` (`52px`).
- **States:** Default, Hover, Focus-visible (gold ring), Active (`scale-[0.985]`), Disabled, Loading (`loading?: boolean` renders spinner + `aria-busy="true"`).
- **Props:** `variant`, `size`, `fullWidth`, `loading`, `iconLeft`, `iconRight`, `href`, `external`.

### 1.2 `IconButton` (`src/components/ui/IconButton.tsx`)
Circular icon-only control with required accessible `label` (`aria-label` + `title`).
- **Tones:** `surface`, `outline`, `ghost`, `gold`, `on-ink`, `destructive`.
- **Sizes:** `sm` (`36px`), `md` (`40px`), `lg` (`48px`).
- **States:** Hover, Focus-visible, Active, Disabled, Loading.

### 1.3 `Breadcrumb` (`src/components/Breadcrumbs.tsx`, re-exported as `Breadcrumb`)
Semantic `<nav aria-label="Breadcrumb">` with automatic Schema.org `BreadcrumbList` JSON-LD injection.
- **Props:** `items: { label: string; href?: string }[]`, `onInk?: boolean`.

### 1.4 `Tabs` (`src/components/ui/Tabs.tsx`)
WAI-ARIA compliant tab interface (`role="tablist"`, `role="tab"`, `role="tabpanel"`) supporting `ArrowLeft`, `ArrowRight`, `Home`, and `End` keyboard navigation.
- **Variants:** `underline` (metallic gold foil bottom indicator) and `pills` (ink active capsule).
- **Props:** `items: TabItem[]`, `defaultTabId`, `variant`, `ariaLabel`.

### 1.5 `Dropdown` (`src/components/ui/Dropdown.tsx`)
Accessible menu button (`aria-haspopup="menu"`, `aria-expanded`) with click-outside dismissal, `Escape` close, optional icons, `dividerBefore`, `disabled`, and `destructive` item styling.
- **Props:** `label`, `items: DropdownItem[]`, `align?: "left" | "right"`.

### 1.6 `FilterPills` (`src/components/ui/FilterPills.tsx`)
Horizontal touch-scrollable filter pill rail with `aria-pressed` states and tabular numeral counts.
- **Props:** `items: FilterPillItem[]`, `activeId`, `onSelect`, `ariaLabel`, `size?: "sm" | "md"`.

### 1.7 `Pagination` (`src/components/ui/Pagination.tsx`)
Load-more catalogue pagination displaying tabular progress counts (`Showing X of Y`) and a metallic gold foil progress bar.
- **Props:** `shown`, `total`, `step`, `onLoadMore`.

---

## 2. Layout & Typography

### 2.1 `Container` (`src/components/ui/Container.tsx`)
Centered responsive shell enforcing standardized horizontal page gutters (`px-4 sm:px-6 lg:px-8`).
- **Sizes:** `sm` (`42rem`), `md` (`56rem`), `lg` (`68rem`), `shell` (`78rem`), `full`.

### 2.2 `Section` & `SectionHeader` (`src/components/ui/Section.tsx`)
Architectural page band composing `Container` with standardized vertical rhythm and optional `1px` fading gold hairline top edge.
- **Tones:** `default` (`bg-bg`), `alt` (`bg-bg-alt` with top/bottom borders), `ink` (`.ink-band` with top champagne hairline).
- **Spacing:** `compact`, `default`, `spacious`.

### 2.3 `Heading` (`src/components/ui/Heading.tsx`)
Semantic heading component (`as="h1".."h6"`) decoupled from visual scale (`variant="display" | "h1".."h6"`).
- **Accents:** `none`, `gold` (for dark/ink bands), `gold-surface` (for light alabaster surfaces).

### 2.4 `Divider` (`src/components/ui/Divider.tsx`)
Horizontal or vertical `1px` architectural separator with optional centered eyebrow `label`.
- **Variants:** `default`, `soft`, `gold` (`.hairline-gold`).

---

## 3. Data Display & Surfaces

### 3.1 `Card`, `CardHeader`, `CardBody`, `CardFooter` (`src/components/ui/Card.tsx`)
Unified surface container with standardized `rounded-lg` radius, borders, and shadow depth.
- **Variants:** `default`, `interactive` (hover elevation + gold edge), `subtle`, `ink`, `gold` (soft champagne wash).
- **Padding:** `none`, `sm`, `md`, `lg`.

### 3.2 `Badge` (`src/components/ui/Badge.tsx`)
Restrained pill indicator with optional leading status `dot`.
- **Variants:** `default`, `gold`, `premium` (obsidian ink + champagne border & gold text), `success`, `warning`, `error`, `info`, plus legacy-compatible `ink`, `surface`, `subtle`, `on-ink`.
- **Sizes:** `xs` (uppercase micro badge), `sm` (standard pill).

### 3.3 `Accordion` (`src/components/ui/Accordion.tsx`)
Smooth CSS grid-row animated disclosure stack with full `aria-expanded`, `aria-controls`, and `role="region"` accessibility.
- **Props:** `items: AccordionItem[]`, `defaultOpenId`.

---

## 4. Form Controls

### 4.1 `Input` & `SearchInput` (`src/components/ui/Input.tsx`)
- `Input`: Accessible form field with auto-linked `<label>`, required asterisk, `hint`, `error` (`aria-invalid` + `role="alert"`), `size` (`sm`/`md`/`lg`), `iconLeft`, `iconRight`, and disabled state.
- `SearchInput`: Pill-shaped omnibox search field (`md`/`lg`) with search icon and accessible clear button.

### 4.2 `Textarea` (`src/components/ui/Textarea.tsx`)
Multi-line text control matching `Input` geometry, border tokens, focus-visible gold rings, hints, and error states.

### 4.3 `Select` (`src/components/ui/Select.tsx`)
Custom-styled native `<select>` with crisp chevron icon, accessible `<label>`, optional `fullWidth` mode (rounded-md for forms vs rounded-full for toolbars), `hint`, `error`, and `disabled`.

### 4.4 `Checkbox` (`src/components/ui/Checkbox.tsx`)
Custom accessible checkbox with champagne-gold checked fill, `description`, `error`, keyboard focus ring, and disabled state.

### 4.5 `Radio` & `RadioGroup` (`src/components/ui/Radio.tsx`)
Accessible `<fieldset>`/`<legend>` radio group supporting `vertical` and `horizontal` orientations, optional item descriptions, and metallic gold selection dot.

---

## 5. Overlays, Feedback & States

### 5.1 `Modal` (`src/components/ui/Modal.tsx`)
Portal-rendered accessible dialog (`role="dialog"`, `aria-modal="true"`) with backdrop blur, focus management, `Escape` dismissal, and body scroll lock.

### 5.2 `Tooltip` (`src/components/ui/Tooltip.tsx`)
Zero-layout-shift ink tooltip with champagne-gold hairline border supporting `top` and `bottom` placement on hover.

### 5.3 `ToastProvider` & `useToast` (`src/components/ui/Toast.tsx`)
Global accessible notification queue (`aria-live="polite"`) supporting `default`, `success`, `warning`, `error`, and `info` semantic variants with auto-dismiss and manual close.

### 5.4 `Skeleton`, `ProductCardSkeleton`, `CatalogueGridSkeleton` (`src/components/ui/Skeleton.tsx`)
Theme-aware shimmer loading placeholders (`text`, `circular`, `rectangular`) and pre-composed catalogue card skeletons.

### 5.5 `EmptyState` (`src/components/ui/EmptyState.tsx`)
Unified zero-results panel with dashed champagne-gold border, reset action, and direct WhatsApp reference fallback.
