# Dark Premium SaaS Design System
## UX Talk About - Brand Guidelines

---

## 🎨 Brand Colors

### Primary Brand Color: Orange (#FF4A00)
**Usage:** Primary CTA buttons, highlights, interactive elements, and key focus areas.

**Color Scale:**
- `brand-orange-50`: #fff4f0 (Lightest)
- `brand-orange-100`: #ffe6dd
- `brand-orange-200`: #ffccbc
- `brand-orange-300`: #ffa588
- `brand-orange-400`: #ff754d
- **`brand-orange-500`: #FF4A00** ← Primary Brand Color
- `brand-orange-600`: #E64200
- `brand-orange-700`: #bf2d01
- `brand-orange-800`: #992301
- `brand-orange-900`: #781c01 (Darkest)

### Secondary Brand Color: Navy (#2F3E56)
**Usage:** Structural accents, secondary UI elements, and subtle backgrounds.

**Color Scale:**
- `brand-navy-50`: #f5f7f9 (Lightest)
- `brand-navy-100`: #e8ecf1
- `brand-navy-200`: #d1dae5
- `brand-navy-300`: #a8b9ce
- `brand-navy-400`: #7891b0
- **`brand-navy-500`: #2F3E56** ← Secondary Brand Color
- `brand-navy-600`: #283548
- `brand-navy-700`: #212c3a
- `brand-navy-800`: #1a232d
- `brand-navy-900`: #131a22 (Darkest)

### Neutral Colors (Dark Mode)
**Usage:** Backgrounds, borders, text, and UI structure.

- `neutral-50`: #fafafa (Lightest)
- `neutral-100`: #f5f5f5
- `neutral-200`: #e5e5e5
- `neutral-300`: #d4d4d4 (Body text)
- `neutral-400`: #a3a3a3
- `neutral-500`: #737373
- `neutral-600`: #525252
- `neutral-700`: #404040
- `neutral-800`: #262626 (Borders)
- `neutral-900`: #171717 (Cards)
- **`neutral-950`: #0a0a0a** ← Primary Background

### Semantic Colors
- **Success:** `success-500` (#10b981), `success-600` (#059669)
- **Warning:** `warning-500` (#f59e0b), `warning-600` (#d97706)
- **Error:** `error-500` (#ef4444), `error-600` (#dc2626)
- **Info:** `info-500` (#3b82f6), `info-600` (#2563eb)

---

## 📏 Design Principles

### 1. **Orange Only for Primary Actions**
- Primary Orange: `#FF4A00` (Main CTA, Highlights)
- Hover Orange: `#E64200` (Hover States)
  - Primary CTA buttons
  - Important highlights
  - Interactive hover states
  - Key focus indicators
- **Avoid** overusing orange - it should stand out

### 2. **Navy as Structural Accent**
- Use navy (#2F3E56) for:
  - Secondary UI elements
  - Subtle backgrounds
  - Accent borders
  - Non-critical highlights

### 3. **High Contrast & Clean Spacing**
- Maintain WCAG AAA contrast ratios
- Use generous whitespace
- Clear visual hierarchy
- Readable typography

### 4. **Modern Minimal SaaS Aesthetic**
- Dark-first design
- Clean, uncluttered interfaces
- Subtle shadows and glows
- Smooth transitions

---

## 🔤 Typography

### Heading Styles
```css
.heading-1  /* 36px → 48px → 60px (responsive) */
.heading-2  /* 30px → 36px → 48px */
.heading-3  /* 24px → 30px → 36px */
.heading-4  /* 20px → 24px → 30px */
.heading-5  /* 18px → 20px → 24px */
```

### Body Text Styles
```css
.body-large  /* 18px → 20px, neutral-300 */
.body-base   /* 16px, neutral-300 */
.body-small  /* 14px, neutral-400 */
```

### Text Gradients
```css
.text-gradient-orange  /* Orange gradient effect */
.text-gradient-white   /* White to gray gradient */
```

---

## 🎯 Components

### Buttons

#### Primary Button (`.btn-primary`)
- **Background:** `brand-orange-500` (#FF4A00)
- **Hover:** `brand-orange-600` with glow effect
- **Usage:** Main CTAs, important actions
- **Example:** "Get Started", "Sign Up", "Purchase"

#### Secondary Button (`.btn-secondary`)
- **Background:** `neutral-800`
- **Border:** `neutral-700`
- **Usage:** Secondary actions
- **Example:** "Learn More", "Cancel"

#### Outline Button (`.btn-outline`)
- **Background:** Transparent
- **Border:** `neutral-700` → `brand-orange-500` on hover
- **Usage:** Tertiary actions
- **Example:** "View Details", "Explore"

#### Ghost Button (`.btn-ghost`)
- **Background:** Transparent → `neutral-800` on hover
- **Usage:** Subtle actions, navigation
- **Example:** Menu items, subtle links

#### Button Sizes
```css
.btn-sm   /* Small: 8px 16px */
.btn      /* Default: 12px 24px */
.btn-lg   /* Large: 16px 32px */
```

### Badges

```css
.badge-orange   /* Orange badge for featured/hot items */
.badge-navy     /* Navy badge for premium content */
.badge-success  /* Green badge for active/completed */
```

### Cards

```css
.card           /* Basic card with border */
.card-hover     /* Interactive card with hover effect */
.card-premium   /* Premium card with gradient background */
```

### Glass Effects

```css
.glass          /* Glassmorphism effect */
.glass-hover    /* Interactive glass effect */
```

### Form Inputs

```css
.input          /* Standard input field */
.input-error    /* Error state input */
```

---

## 📐 Spacing System

```css
--spacing-xs:  0.5rem   /* 8px */
--spacing-sm:  0.75rem  /* 12px */
--spacing-md:  1rem     /* 16px */
--spacing-lg:  1.5rem   /* 24px */
--spacing-xl:  2rem     /* 32px */
--spacing-2xl: 3rem     /* 48px */
--spacing-3xl: 4rem     /* 64px */
--spacing-4xl: 6rem     /* 96px */
--spacing-5xl: 8rem     /* 128px */
```

---

## 🎭 Effects & Animations

### Shadows
```css
--shadow-sm:   /* Subtle shadow */
--shadow-md:   /* Medium shadow */
--shadow-lg:   /* Large shadow */
--shadow-xl:   /* Extra large shadow */
--shadow-2xl:  /* Massive shadow */
--shadow-glow-orange:    /* Orange glow effect */
--shadow-glow-orange-lg: /* Large orange glow */
```

### Border Radius
```css
--radius-sm:   0.375rem  /* 6px */
--radius-md:   0.5rem    /* 8px */
--radius-lg:   0.75rem   /* 12px */
--radius-xl:   1rem      /* 16px */
--radius-2xl:  1.5rem    /* 24px */
--radius-full: 9999px    /* Fully rounded */
```

### Transitions
```css
--transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1)
--transition-base: 200ms cubic-bezier(0.4, 0, 0.2, 1)
--transition-slow: 300ms cubic-bezier(0.4, 0, 0.2, 1)
```

### Animation Classes
```css
.animate-fade-in    /* Fade in animation */
.animate-slide-up   /* Slide up animation */
.animate-scale-in   /* Scale in animation */
.animate-shimmer    /* Shimmer loading effect */
```

---

## 🎨 Usage Examples

### Primary CTA Section
```jsx
<div className="card-premium text-center space-y-6">
  <span className="badge-orange">
    <Sparkles className="w-3 h-3" />
    Limited Time Offer
  </span>
  <h2 className="heading-2 text-gradient-orange">
    Ready to Transform Your UX Skills?
  </h2>
  <p className="body-large">
    Join thousands of designers mastering user experience.
  </p>
  <button className="btn-primary btn-lg">
    Get Started Now
    <ArrowRight className="w-5 h-5" />
  </button>
</div>
```

### Navigation Bar
```jsx
<nav className="fixed w-full bg-neutral-950/90 backdrop-blur-xl border-b border-neutral-800/50">
  <div className="container-width">
    {/* Logo with proper spacing */}
    <Link href="/" className="flex items-center gap-3">
      <Image src="/logo.svg" alt="Logo" width={48} height={48} />
      <span className="text-xl font-bold text-neutral-100">
        UX Talk About
      </span>
    </Link>
    
    {/* Navigation links */}
    <Link className="text-neutral-300 hover:text-brand-orange-500">
      Courses
    </Link>
    
    {/* Primary CTA */}
    <button className="btn-primary">Get Started</button>
  </div>
</nav>
```

### Feature Card
```jsx
<div className="card-hover">
  <div className="badge-orange mb-4">
    <Star className="w-3 h-3" />
    Featured
  </div>
  <h3 className="heading-4 mb-3">Premium Course</h3>
  <p className="body-base mb-6">
    Master the fundamentals of UX design.
  </p>
  <button className="btn-outline">
    Learn More
  </button>
</div>
```

---

## ✅ Do's and Don'ts

### ✅ DO:
- Use orange (#FF4A00) for primary CTAs and important highlights
- Maintain high contrast (white text on dark backgrounds)
- Use generous spacing and whitespace
- Apply subtle hover effects and transitions
- Keep the design clean and minimal
- Use the logo with proper spacing (gap-3)
- Ensure logo doesn't stretch or distort

### ❌ DON'T:
- Overuse orange - it should be reserved for primary actions
- Use low contrast color combinations
- Clutter the interface with too many elements
- Use orange for backgrounds or large areas
- Stretch or distort the logo
- Place logo without adequate whitespace
- Use navy for primary CTAs (use orange instead)

---

## 🚀 Quick Start

1. **View the design system:**
   ```
   http://localhost:3000/design-system
   ```

2. **Use container classes:**
   ```css
   .container-width   /* Standard container (max-width: 80rem) */
   .container-narrow  /* Narrow container (max-width: 56rem) */
   .container-wide    /* Wide container (max-width: 1400px) */
   ```

3. **Apply brand colors:**
   ```jsx
   className="bg-brand-orange-500"    // Orange background
   className="text-brand-orange-500"  // Orange text
   className="border-brand-navy-500"  // Navy border
   ```

4. **Use component classes:**
   ```jsx
   className="btn-primary"      // Primary button
   className="card-premium"     // Premium card
   className="badge-orange"     // Orange badge
   className="heading-1"        // Large heading
   ```

---

## 📱 Responsive Design

All components are mobile-first and fully responsive:
- **Mobile:** < 640px
- **Tablet:** 640px - 1024px
- **Desktop:** > 1024px

Typography, spacing, and components automatically adapt to screen size.

---

## 🎯 Accessibility

- **Contrast:** WCAG AAA compliant
- **Focus States:** Clear orange focus rings on all interactive elements
- **Keyboard Navigation:** Full keyboard support
- **Screen Readers:** Semantic HTML and ARIA labels

---

## 📦 Files

- **Design System:** `/app/globals.css`
- **Showcase Page:** `/app/design-system/page.tsx`
- **Navbar Component:** `/components/layout/Navbar.tsx`
- **Logo:** `/public/logo.svg`

---

**Built with Tailwind CSS v4 | Next.js 16 | React 19**
