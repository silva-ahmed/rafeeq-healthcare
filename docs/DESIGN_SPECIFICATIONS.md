# Rafeeq Design Specifications
# مواصفات تصميم رفيق

---

## Brand Colors | الألوان الرسمية

### Primary Colors | الألوان الأساسية

| Name | Hex Code | RGB | Usage |
|------|----------|-----|-------|
| **Teal Primary** | `#119698` | rgb(17, 150, 152) | Parent portal, main brand color, buttons, links |
| **Teal Light** | `#2EC4B6` | rgb(46, 196, 182) | Specialist portal, secondary actions |
| **Teal Dark** | `#0d7a7c` | rgb(13, 122, 124) | Hover states for primary buttons |
| **Teal Lighter** | `#25a094` | rgb(37, 160, 148) | Hover states for specialist elements |

### Neutral Colors | الألوان المحايدة

| Name | Hex Code | Usage |
|------|----------|-------|
| **White** | `#FFFFFF` | Backgrounds, cards |
| **Gray 50** | `#F9FAFB` | Light backgrounds |
| **Gray 100** | `#F3F4F6` | Borders, dividers |
| **Gray 200** | `#E5E7EB` | Input borders |
| **Gray 400** | `#9CA3AF` | Placeholder text |
| **Gray 500** | `#6B7280` | Secondary text |
| **Gray 700** | `#374151` | Body text |
| **Gray 900** | `#111827` | Headings |

### Semantic Colors | ألوان الحالات

| Name | Hex Code | Usage |
|------|----------|-------|
| **Success** | `#10B981` | Success messages, completed status |
| **Warning** | `#F59E0B` | Warning messages, pending status |
| **Error** | `#EF4444` | Error messages, destructive actions |
| **Info** | `#3B82F6` | Information messages |

---

## Typography | الخطوط

### Font Family

```css
font-family: 'Tajawal', sans-serif;
```

**Google Fonts Import:**
```html
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@200;300;400;500;700;800;900&display=swap" rel="stylesheet">
```

### Font Weights | أوزان الخط

| Weight | Name | Usage |
|--------|------|-------|
| 200 | ExtraLight | - |
| 300 | Light | Subtle text |
| 400 | Regular | Body text |
| 500 | Medium | Labels |
| 700 | Bold | Headings, buttons |
| 800 | ExtraBold | Main headings |
| 900 | Black | Hero titles |

### Font Sizes | أحجام الخط

| Name | Size | Line Height | Usage |
|------|------|-------------|-------|
| xs | 12px | 16px | Small labels |
| sm | 14px | 20px | Secondary text |
| base | 16px | 24px | Body text |
| lg | 18px | 28px | Large text |
| xl | 20px | 28px | Subheadings |
| 2xl | 24px | 32px | Section titles |
| 3xl | 30px | 36px | Page titles |
| 4xl | 36px | 40px | Main headings |
| 5xl | 48px | 48px | Hero titles |

---

## Spacing | المسافات

### Base Unit: 4px

| Name | Size | Usage |
|------|------|-------|
| 1 | 4px | Minimal spacing |
| 2 | 8px | Tight spacing |
| 3 | 12px | Small gaps |
| 4 | 16px | Default spacing |
| 5 | 20px | Medium gaps |
| 6 | 24px | Section padding |
| 8 | 32px | Large gaps |
| 10 | 40px | Section margins |
| 12 | 48px | Page sections |
| 16 | 64px | Hero sections |
| 20 | 80px | Major sections |

---

## Border Radius | الحواف المستديرة

| Name | Size | Usage |
|------|------|-------|
| sm | 4px | Small elements |
| md | 6px | Buttons, inputs |
| lg | 8px | Cards |
| xl | 12px | Large cards, modals |
| 2xl | 16px | Feature cards |
| 3xl | 24px | Hero elements |
| full | 9999px | Circular elements, pills |

---

## Shadows | الظلال

### Card Shadow
```css
box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
```

### Elevated Shadow
```css
box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
```

### Large Shadow
```css
box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
```

### XL Shadow
```css
box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
```

### Brand Shadow (Teal Glow)
```css
box-shadow: 0 20px 25px -5px rgb(17 150 152 / 0.2);
```

---

## Components | المكونات

### Buttons | الأزرار

#### Primary Button (Parent)
```css
background-color: #119698;
color: white;
font-weight: 700;
padding: 12px 24px;
border-radius: 12px;
box-shadow: 0 10px 15px -3px rgb(17 150 152 / 0.2);
```

#### Primary Button (Specialist)
```css
background-color: #2EC4B6;
color: white;
font-weight: 700;
padding: 12px 24px;
border-radius: 12px;
box-shadow: 0 10px 15px -3px rgb(46 196 182 / 0.2);
```

#### Button Sizes
| Size | Height | Padding | Font Size |
|------|--------|---------|-----------|
| sm | 36px | 8px 16px | 14px |
| md | 44px | 10px 20px | 16px |
| lg | 56px | 12px 24px | 18px |

### Input Fields | حقول الإدخال

```css
height: 56px;
border-radius: 12px;
border: 2px solid #F3F4F6;
background-color: #F9FAFB;
padding: 0 48px;
font-size: 18px;
text-align: right;
direction: rtl;
```

**Focus State:**
```css
border-color: #119698;
background-color: white;
box-shadow: 0 0 0 4px rgb(17 150 152 / 0.1);
```

### Cards | البطاقات

```css
background-color: white;
border-radius: 16px;
padding: 24px;
box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1);
```

**Hover State:**
```css
box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);
transform: translateY(-4px);
```

---

## Layout | التخطيط

### Direction
```css
direction: rtl;
text-align: right;
```

### Container Widths
| Name | Max Width | Usage |
|------|-----------|-------|
| sm | 640px | Small content |
| md | 768px | Forms, cards |
| lg | 1024px | Content pages |
| xl | 1280px | Dashboard |
| 2xl | 1536px | Full layouts |

### Grid System
- 12-column grid
- Gap: 24px (default)
- Responsive breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)

---

## Icons | الأيقونات

### Library: Lucide React
- Website: https://lucide.dev/icons
- Size: 20px (default), 24px (large), 16px (small)
- Stroke Width: 2px

### Common Icons Used
- User, Users, UserPlus
- Calendar, Clock, CalendarDays
- MessageCircle, Send, Bell
- Heart, Activity, Stethoscope
- FileText, ClipboardList
- Settings, LogOut
- ChevronRight, ChevronLeft, ArrowRight
- Check, X, Plus, Minus
- Search, Filter
- Play, Pause

---

## Animations | الحركات

### Transition Duration
- Fast: 150ms
- Normal: 300ms
- Slow: 500ms

### Easing Functions
```css
transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); /* ease-out */
```

### Common Animations
```css
/* Fade In */
animation: fadeIn 0.7s ease-out;

/* Slide In from Right (RTL) */
animation: slideInFromRight 0.7s ease-out;

/* Scale on Hover */
transform: scale(1.02);
transition: transform 0.3s ease;

/* Button Press */
transform: scale(0.95);
```

---

## Page Structure | هيكل الصفحات

### Landing Page
1. Header (Sticky, 72px height)
2. Hero Section (min-height: 100vh)
3. Features Section
4. Specialists Section
5. Pricing Section
6. Contact Section
7. Footer

### Dashboard Layout
1. Sidebar (280px width, fixed)
2. Main Content Area (flex: 1)
3. Top Navigation Bar (64px height)

### Authentication Pages
- Two-column layout on desktop
- Form on right (RTL)
- Illustration/Branding on left
- Full-width form on mobile

---

## Responsive Breakpoints | نقاط التوقف

| Name | Min Width | Usage |
|------|-----------|-------|
| sm | 640px | Small tablets |
| md | 768px | Tablets |
| lg | 1024px | Small laptops |
| xl | 1280px | Desktops |
| 2xl | 1536px | Large screens |

---

## Accessibility | إمكانية الوصول

- Minimum contrast ratio: 4.5:1 for text
- Focus indicators: 2px solid ring
- Interactive elements: minimum 44x44px touch target
- Alt text for all images
- Semantic HTML structure
- ARIA labels where needed

---

## File Structure for Figma

Recommended Figma file structure:
```
📁 Rafeeq Design System
├── 📄 Cover
├── 📁 Foundations
│   ├── Colors
│   ├── Typography
│   ├── Spacing
│   ├── Icons
│   └── Shadows
├── 📁 Components
│   ├── Buttons
│   ├── Inputs
│   ├── Cards
│   ├── Navigation
│   ├── Modals
│   └── Tables
├── 📁 Pages - Parent Portal
│   ├── Landing
│   ├── Login
│   ├── Signup
│   ├── Dashboard
│   ├── Exercises
│   ├── Specialists
│   ├── Schedule
│   ├── Chat
│   ├── Reports
│   └── Profile
└── 📁 Pages - Specialist Portal
    ├── Dashboard
    ├── Patients
    ├── Schedule
    ├── Reports
    ├── Chat
    └── Settings
```
