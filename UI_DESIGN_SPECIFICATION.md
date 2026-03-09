# PMAV Viewer - UI/UX Design Specification

## Document Version
- **Version:** 1.0
- **Created:** January 2026
- **Status:** MVP Design Complete

---

## 1. Executive Summary

This design specification outlines the user interface and experience for the PMAV (Property Map of Assessable Vegetation) Viewer application. The design prioritizes:

1. **Simplicity** - Minimal learning curve for rural landholders
2. **Clarity** - Clear visual hierarchy and information architecture
3. **Speed** - Fast property lookups and instant map visualization
4. **Mobile-First** - Full functionality on tablets/phones for field use

---

## 2. Design System

### 2.1 Color Palette

#### Primary Colors
```css
/* Queensland Government Green - Trust & Authority */
--primary-green: #1a5f2a;
--primary-green-light: #2d7d3e;
--primary-green-dark: #145222;

/* Neutral Colors */
--neutral-900: #1a1a1a;
--neutral-700: #333333;
--neutral-500: #666666;
--neutral-300: #999999;
--neutral-100: #f5f5f5;
--white: #ffffff;
```

#### Vegetation Category Colors (WCAG AA Compliant)
```css
/* High contrast colors for map overlays */
--category-a: #e74c3c;  /* Red - Offsets/Compliance */
--category-b: #27ae60;  /* Green - Remnant (protected) */
--category-c: #f1c40f;  /* Yellow - High-value regrowth */
--category-r: #3498db;  /* Blue - Reef-regrowth watercourse */
--category-x: #95a5a6;  /* Gray - Exempt areas */
```

#### Status Colors
```css
--success: #28a745;
--warning: #ffc107;
--danger: #dc3545;
--info: #17a2b8;
```

### 2.2 Typography

```css
/* System Font Stack - Fast loading, familiar */
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
             'Helvetica Neue', Arial, sans-serif;

/* Type Scale */
--text-xs: 0.75rem;    /* 12px - Help text, labels */
--text-sm: 0.875rem;   /* 14px - Body text */
--text-base: 1rem;     /* 16px - Base size */
--text-lg: 1.125rem;   /* 18px - Section headers */
--text-xl: 1.25rem;    /* 20px - Card titles */
--text-2xl: 1.5rem;    /* 24px - Page titles */
```

### 2.3 Spacing Scale

```css
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
--space-3: 0.75rem;  /* 12px */
--space-4: 1rem;     /* 16px */
--space-5: 1.25rem;  /* 20px */
--space-6: 1.5rem;   /* 24px */
--space-8: 2rem;     /* 32px */
```

### 2.4 Border Radius

```css
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-full: 9999px;
```

### 2.5 Shadows

```css
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.15);
```

---

## 3. Layout Structure

### 3.1 Desktop Layout (>768px)

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER - Logo, Title, Subtitle                         Height: 64px │
├──────────────────┬──────────────────────────────────────────────┤
│                  │                                              │
│    SIDEBAR       │               MAP AREA                       │
│   Width: 380px   │            Flex: 1                           │
│                  │                                              │
│  ┌────────────┐  │  ┌──────────────────────────────────────┐   │
│  │  Warning   │  │  │                                      │   │
│  │  Banner    │  │  │     Interactive Map                  │   │
│  └────────────┘  │  │     (Leaflet + Satellite)            │   │
│                  │  │                                      │   │
│  ┌────────────┐  │  │     ┌─────────────────┐              │   │
│  │  Search    │  │  │     │  Layer Controls │              │   │
│  │  Section   │  │  │     │  (Top Right)    │              │   │
│  └────────────┘  │  │     └─────────────────┘              │   │
│                  │  │                                      │   │
│  ┌────────────┐  │  │     ┌─────────────────┐              │   │
│  │  Results   │  │  │     │  Zoom Controls  │              │   │
│  │  Section   │  │  │     │  (Bottom Right) │              │   │
│  └────────────┘  │  │     └─────────────────┘              │   │
│                  │  │                                      │   │
│  ┌────────────┐  │  └──────────────────────────────────────┘   │
│  │  Legend    │  │                                              │
│  │  Section   │  │                                              │
│  └────────────┘  │                                              │
│                  │                                              │
└──────────────────┴──────────────────────────────────────────────┘
```

### 3.2 Mobile Layout (<768px)

```
┌─────────────────────────────────────┐
│  HEADER - Compact                   │
├─────────────────────────────────────┤
│                                     │
│         MAP AREA (50vh)             │
│                                     │
│    ┌───────────────────────────┐    │
│    │ Floating Search Bar       │    │
│    └───────────────────────────┘    │
│                                     │
├─────────────────────────────────────┤
│                                     │
│  BOTTOM SHEET (Collapsible)         │
│  - Swipe up to expand               │
│  - Contains results & legend        │
│                                     │
└─────────────────────────────────────┘
```

---

## 4. Component Specifications

### 4.1 Header Component

**Purpose:** Brand identity and navigation anchor

**Desktop Design:**
```
┌──────────────────────────────────────────────────────────────┐
│  🌿 PMAV Viewer                                    ⓘ Help   │
│  Queensland Property Map of Assessable Vegetation            │
└──────────────────────────────────────────────────────────────┘
```

**Specifications:**
- Height: 64px
- Background: Linear gradient `#1a5f2a → #2d7d3e`
- Logo: Leaf icon (optional) + "PMAV Viewer" in white
- Subtitle: "Queensland Property Map..." in white, 90% opacity
- Help icon: Right-aligned, opens modal with usage guide

### 4.2 Warning Banner Component

**Purpose:** Alert users to regulatory context

**Design:**
```
┌────────────────────────────────────────────────────────────┐
│ ⚠️ Important Notice                                        │
│                                                            │
│ New federal EPBC Act changes may affect vegetation         │
│ management. This tool shows current state-level PMAV       │
│ data. Always verify with official sources before clearing. │
│                                                 [Dismiss]  │
└────────────────────────────────────────────────────────────┘
```

**Specifications:**
- Background: `#fff3cd` (warning yellow)
- Left border: 4px solid `#ffc107`
- Dismissible: Yes, persists in localStorage
- Icon: Warning triangle, amber color

### 4.3 Search Section Component

**Purpose:** Primary interaction for property lookup

**Design:**
```
┌────────────────────────────────────────────────────────────┐
│ Search Property                                            │
│                                                            │
│ ┌─────────────┬─────────────┐                              │
│ │  Lot/Plan   │   Address   │  ← Tab buttons               │
│ └─────────────┴─────────────┘                              │
│                                                            │
│ ┌─────────────────────────────┬──────────┐                 │
│ │ e.g., 10SP234567           │  Search  │  ← Input + btn  │
│ └─────────────────────────────┴──────────┘                 │
│                                                            │
│ Enter lot and plan number without spaces                   │
└────────────────────────────────────────────────────────────┘
```

**Tab Button States:**
- Active: Green background `#1a5f2a`, white text
- Inactive: White background, green border & text
- Hover: Light green background

**Input Field States:**
- Default: 1px gray border `#ddd`
- Focus: 2px green border `#1a5f2a`, subtle shadow
- Error: 1px red border, error message below
- Loading: Disabled, with spinner in button

### 4.4 Results Section Component

**Purpose:** Display search results and property information

**Empty State:**
```
┌────────────────────────────────────────────────────────────┐
│                                                            │
│                    🗺️                                       │
│        Search for a property to view PMAV data             │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**With Results:**
```
┌────────────────────────────────────────────────────────────┐
│ 🟢 Property Results                                        │
│                                                            │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ 10SP234567                            [Current] ✓    │   │
│ │ PMAV: 2021/005815                                    │   │
│ │                                                      │   │
│ │ ┌──────────────┬──────────────┐                      │   │
│ │ │ 🟥 Cat A: 2  │ 🟩 Cat B: 5  │                      │   │
│ │ ├──────────────┼──────────────┤                      │   │
│ │ │ 🟨 Cat C: 1  │ ⬜ Cat X: 3  │                      │   │
│ │ └──────────────┴──────────────┘                      │   │
│ │                                                      │   │
│ │ [View on Map] [Export Report]                        │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**Property Card Specifications:**
- Background: `#f8f9fa`
- Border radius: 8px
- Padding: 16px
- Status badge: "Current" = green, "Superseded" = amber

### 4.5 Legend Section Component

**Purpose:** Explain vegetation category colors

**Design:**
```
┌────────────────────────────────────────────────────────────┐
│ Vegetation Categories                                      │
│                                                            │
│ 🟥 Category A                                              │
│    Offsets, compliance notices, VDecs                      │
│                                                            │
│ 🟩 Category B                                              │
│    Remnant vegetation (protected)                          │
│                                                            │
│ 🟨 Category C                                              │
│    High-value regrowth vegetation                          │
│                                                            │
│ 🟦 Category R                                              │
│    Reef-regrowth watercourse                               │
│                                                            │
│ ⬜ Category X                                              │
│    Exempt clearing areas                                   │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**Specifications:**
- Each category shows color swatch (20x20px) + title + description
- Collapsible on mobile to save space
- Color swatches match exact map overlay colors

### 4.6 Layer Controls Component

**Purpose:** Toggle map layers and change basemap

**Design:**
```
┌─────────────────────────────┐
│ Map Layers                  │
│                             │
│ ☑️ PMAV Layer               │
│ ☐ RVM Layer                 │
│                             │
│ ─────────────────────────── │
│                             │
│ Basemap                     │
│ ┌─────────────────────────┐ │
│ │ QLD Satellite Imagery ▼ │ │
│ └─────────────────────────┘ │
│                             │
└─────────────────────────────┘
```

**Position:** Absolutely positioned, top-right of map
**Specifications:**
- Background: White with shadow
- Border radius: 8px
- Z-index: 1000 (above map, below overlays)
- Checkboxes: Green accent color when checked

---

## 5. Interaction Patterns

### 5.1 Search Flow

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Idle      │───▶│  Loading    │───▶│   Results   │
│             │    │             │    │             │
│ Input empty │    │ Spinner     │    │ Cards shown │
│ or focused  │    │ in button   │    │ Map zoomed  │
└─────────────┘    └─────────────┘    └─────────────┘
                          │
                          ▼
                   ┌─────────────┐
                   │    Error    │
                   │             │
                   │ Toast shown │
                   │ Input reset │
                   └─────────────┘
```

### 5.2 Map Click Interaction

1. User clicks on map (zoom > 12)
2. Loading spinner appears at click location
3. Query sent to PMAV API with point geometry
4. If PMAV found:
   - Polygon highlighted
   - Popup displays summary
   - Results panel updates
5. If no PMAV:
   - Subtle toast: "No PMAV data at this location"

### 5.3 Layer Toggle Behavior

- **PMAV On:** Colored polygons visible
- **PMAV Off:** Polygons hidden, other layers remain
- **RVM On:** Additional layer appears (different opacity)
- **RVM Off:** RVM layer hidden
- **Basemap Switch:** Smooth fade transition

---

## 6. Responsive Breakpoints

### 6.1 Desktop (≥1024px)
- Full sidebar visible (380px)
- All features accessible
- Hover states active

### 6.2 Tablet (768px - 1023px)
- Sidebar width: 320px
- Legend collapsed by default
- Touch-friendly hit targets (44px minimum)

### 6.3 Mobile (<768px)
- Sidebar becomes bottom sheet
- Map takes 50% viewport height
- Floating search bar over map
- Pull-up gesture for results
- Simplified legend (tap to expand)

---

## 7. Loading States

### 7.1 Full Page Loading Overlay
**When:** Initial page load, switching basemaps
```
┌─────────────────────────────────────────────────┐
│                                                 │
│              ◯ (Spinning)                       │
│                                                 │
│        Loading vegetation data...               │
│                                                 │
└─────────────────────────────────────────────────┘
```

### 7.2 Button Loading State
**When:** Search in progress
- Button disabled
- Spinner replaces text or appears left of text
- Gray background `#ccc`

### 7.3 Map Loading Indicator
**When:** Tiles loading, layer data loading
- Subtle spinner in corner of map
- Progress bar at top of map area

---

## 8. Error States

### 8.1 Search Error
**Display:** Toast notification
```
┌─────────────────────────────────────────────────┐
│ ❌ Unable to search. Please check your          │
│    connection and try again.         [Dismiss]  │
└─────────────────────────────────────────────────┘
```

### 8.2 No Results Found
**Display:** Inline in results section
```
┌─────────────────────────────────────────────────┐
│                    ⚠️                            │
│       No PMAV found for "10SP999999"            │
│                                                 │
│   This property may be covered by RVM           │
│   mapping only. Try enabling the RVM layer.     │
│                                                 │
│              [Search Again]                     │
└─────────────────────────────────────────────────┘
```

### 8.3 API Unavailable
**Display:** Banner at top of page
```
┌─────────────────────────────────────────────────┐
│ 🔴 Government data service temporarily          │
│    unavailable. Some features may not work.     │
└─────────────────────────────────────────────────┘
```

---

## 9. Accessibility Requirements

### 9.1 Color Contrast
- All text meets WCAG AA (4.5:1 for normal, 3:1 for large)
- Category colors distinguishable with color blindness
- Focus states visible (2px outline)

### 9.2 Keyboard Navigation
- Tab order: Header → Search → Tabs → Input → Button → Results → Map controls
- Map keyboard controls: Arrow keys for pan, +/- for zoom
- ESC closes modals/popups

### 9.3 Screen Reader Support
- Semantic HTML (header, main, aside, nav)
- ARIA labels for interactive elements
- Status announcements for search results

### 9.4 Motion Sensitivity
- Reduced motion media query respected
- No essential animations
- Spinner can be replaced with static indicator

---

## 10. Future Enhancements (Post-MVP)

### 10.1 Phase 2 Features
- [ ] PDF report export
- [ ] PMAV vs RVM comparison mode
- [ ] Historical timeline slider
- [ ] Area measurement tool
- [ ] Property boundary overlay (cadastral)

### 10.2 Phase 3 Features
- [ ] User accounts and saved properties
- [ ] Email alerts for map updates
- [ ] Multiple property comparison
- [ ] Integration with Qld Globe deep links
- [ ] Offline capability (PWA)

---

## 11. Implementation Notes

### 11.1 Replit Compatibility
- No build step required for MVP (vanilla JS)
- All dependencies via CDN (Leaflet)
- Express server for CORS proxy
- Environment variables for API keys if needed

### 11.2 Performance Targets
- Initial load: < 3 seconds
- Search response: < 2 seconds
- Map tile load: Progressive, priority on viewport

### 11.3 Browser Support
- Chrome 90+
- Safari 14+
- Firefox 88+
- Edge 90+
- Mobile Safari/Chrome (iOS 14+, Android 10+)

---

## 12. Asset Requirements

### 12.1 Icons Needed
- Search icon (magnifying glass)
- Map marker icon
- Warning/info icons
- Layer toggle icons
- Zoom controls
- Loading spinner

### 12.2 Suggested Icon Source
- Heroicons (MIT license)
- Inline SVG for performance
- No external icon font required

---

## Appendix A: Color Accessibility Matrix

| Category | Hex | Normal Text | Large Text | On Map |
|----------|-----|-------------|------------|--------|
| A | #e74c3c | ✓ White | ✓ White | ✓ High contrast |
| B | #27ae60 | ✓ White | ✓ White | ✓ High contrast |
| C | #f1c40f | ✓ Black | ✓ Black | ✓ High contrast |
| R | #3498db | ✓ White | ✓ White | ✓ High contrast |
| X | #95a5a6 | ✓ Black | ✓ Both | ✓ Medium contrast |

---

## Appendix B: Component CSS Variables

```css
:root {
  /* Colors */
  --color-primary: #1a5f2a;
  --color-primary-light: #2d7d3e;
  --color-primary-dark: #145222;

  /* Categories */
  --color-cat-a: #e74c3c;
  --color-cat-b: #27ae60;
  --color-cat-c: #f1c40f;
  --color-cat-r: #3498db;
  --color-cat-x: #95a5a6;

  /* Status */
  --color-success: #28a745;
  --color-warning: #ffc107;
  --color-danger: #dc3545;
  --color-info: #17a2b8;

  /* Layout */
  --sidebar-width: 380px;
  --header-height: 64px;

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-normal: 250ms ease;
}
```
