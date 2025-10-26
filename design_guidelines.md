# Sales Insight Dashboard - Design Guidelines

## Design Approach: Data-First Analytics System

**Selected Approach:** Design System (Carbon Design + Linear influences)
**Rationale:** Analytics dashboards prioritize clarity, scannability, and efficient data consumption. Drawing from Carbon Design's enterprise data patterns and Linear's refined typography creates a professional, focused experience.

**Key Principles:**
1. **Data Hierarchy First:** Metrics and insights dominate the visual hierarchy
2. **Breathing Room:** Generous spacing between data blocks for cognitive ease
3. **Scannable Layout:** Grid-based organization for quick pattern recognition
4. **Purposeful Density:** Information-rich without feeling overwhelming

---

## Typography System

**Font Families:**
- Primary: Inter (400, 500, 600, 700) - via Google Fonts CDN
- Monospace: JetBrains Mono (500) - for numeric data

**Hierarchy:**
- **Page Headers:** text-2xl, font-semibold (600)
- **Section Titles:** text-lg, font-semibold (600)
- **Card Headers:** text-base, font-medium (500)
- **Metrics (Large Numbers):** text-4xl, font-bold (700), font-mono
- **Metric Labels:** text-sm, font-medium (500), uppercase, tracking-wide
- **Chart Labels:** text-xs, font-medium (500)
- **Body Text:** text-sm, font-normal (400)
- **Secondary Text:** text-xs

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-6
- Section gaps: gap-6 or gap-8
- Card spacing: space-y-6
- Inline elements: gap-4
- Tight groupings: gap-2

**Grid Structure:**
- Dashboard uses 12-column grid (grid-cols-12)
- Main metrics: 3-column on desktop (grid-cols-1 md:grid-cols-3)
- Charts section: 2-column on desktop (grid-cols-1 lg:grid-cols-2)
- Sidebar filters: Fixed 280px width on desktop, full-width drawer on mobile

**Container:**
- Max width: max-w-7xl
- Page padding: px-6 lg:px-8
- Vertical rhythm: py-8

---

## Component Library

### 1. Dashboard Header
**Structure:**
- Full-width bar with title, date range display, and filter toggle
- Height: h-16
- Items: flex justify-between items-center
- Border bottom separator

### 2. Metric Cards (KPI Cards)
**Layout:**
- Card container: rounded-lg border with p-6
- Vertical stack: Large number → Label → Trend indicator
- Trend: Small arrow icon + percentage with text-xs

**Elements:**
- Primary metric: 4xl font-mono
- Secondary line: "vs last period" comparison
- Micro sparkline chart (optional for 1-2 cards)

### 3. Chart Containers
**Structure:**
- White card with rounded-lg border
- Header: flex justify-between items-center with p-6 pb-4
- Chart area: p-6 pt-2
- Min height: min-h-[400px] for consistency

**Chart Types:**
- **Line Chart (Sales Trend):** Clean axis, subtle grid lines, smooth curves
- **Bar Chart (Regional):** Horizontal bars for easy region name reading, grouped bars if comparing metrics
- **Pie/Donut Chart (Products):** Donut preferred for modern look, legend on right side

### 4. Filter Controls
**Filter Bar (Desktop):**
- Horizontal layout: flex items-center gap-4
- Dropdowns: Native select styled with appearance-none, custom arrow
- Date picker: Two inputs (From/To) with calendar icon
- Apply button: Primary CTA style

**Filter Drawer (Mobile):**
- Slide-in from right
- Full-height overlay
- Stacked filter groups with space-y-6
- Sticky footer with Apply/Reset buttons

**Select Styling:**
- Height: h-10
- Padding: px-4
- Border: border rounded-lg
- Focus ring: ring-2 offset-2

### 5. Data Table (for detailed view)
**Structure:**
- Sticky header row
- Alternating row treatment for readability
- Cell padding: px-4 py-3
- Numeric columns: Right-aligned, font-mono
- Sort indicators in headers

### 6. Empty States
**When no data/filters return nothing:**
- Centered container: max-w-sm mx-auto text-center
- Icon from Heroicons (outline style)
- Heading + supporting text
- Reset filters button

---

## Navigation & Layout Structure

**Main Layout:**
```
┌─────────────────────────────────────┐
│ Dashboard Header (Title + Filters)  │
├─────────────────────────────────────┤
│ ┌─────┐ ┌─────┐ ┌─────┐           │
│ │ KPI │ │ KPI │ │ KPI │  (3-col)  │
│ └─────┘ └─────┘ └─────┘           │
│                                     │
│ ┌──────────────┐ ┌──────────────┐ │
│ │  Line Chart  │ │   Bar Chart  │ │
│ └──────────────┘ └──────────────┘ │
│                                     │
│ ┌──────────────┐ ┌──────────────┐ │
│ │  Pie Chart   │ │ Recent Data  │ │
│ └──────────────┘ └──────────────┘ │
└─────────────────────────────────────┘
```

**Responsive Behavior:**
- Desktop (lg): 2-column charts, 3-column metrics
- Tablet (md): 2-column metrics, stacked charts
- Mobile: Everything stacks, filters in drawer

---

## Interactions & States

**Hover States:**
- Cards: Subtle shadow lift (shadow-md to shadow-lg transition)
- Buttons: Opacity 90%
- Table rows: Row highlight

**Loading States:**
- Skeleton screens for metric cards and charts
- Pulse animation on placeholders
- Spinner for filter application

**Chart Interactions:**
- Tooltips on hover showing exact values
- Legend click to toggle data series
- No complex zoom/pan (keep it simple)

---

## Icon System
**Library:** Heroicons (outline style) via CDN
**Usage:**
- Trend arrows in KPI cards
- Filter/calendar icons in controls
- Empty state illustrations
- Navigation icons if sidebar added

---

## Accessibility
- All interactive elements: Keyboard navigable, focus:ring-2
- Chart color combinations: Ensure sufficient contrast
- Form labels: Properly associated with inputs
- ARIA labels on icon-only buttons
- Loading states announced to screen readers

---

## Animation Philosophy
**Minimal & Purposeful:**
- Chart entry animations: 600ms ease-out on mount
- Card hover: 150ms transition
- Filter drawer: 300ms slide animation
- NO continuous animations, pulsing effects, or distracting motion
- Data transitions: Smooth number counting for metric changes (300ms)

---

## Images
**No hero images required** - This is a data application, not a marketing page. All visual interest comes from charts, metrics, and data visualization.

---

## Quality Checklist
✓ All numbers use monospace font for alignment
✓ Consistent card heights in each row
✓ Charts have proper aspect ratios (16:9 or 4:3)
✓ Filter controls are always accessible (sticky or drawer)
✓ Empty states provide clear next actions
✓ Mobile experience uses full viewport efficiently
✓ Loading states prevent layout shift