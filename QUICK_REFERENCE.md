# Design System Quick Reference

## 🎨 Brand Colors

### Primary: Orange #FF4A00

**Color Scale:**
- `50`: #fff4f0
- `100`: #ffe6dd
- `200`: #ffccbc
- `300`: #ffa588
- `400`: #ff754d
- **`500`: #FF4A00** (Primary)
- `600`: #E64200
- `700`: #bf2d01
- `800`: #992301
- `900`: #781c01

```jsx
// Use for CTAs and highlights ONLY
className="bg-brand-orange-500"
className="text-brand-orange-500"
className="border-brand-orange-500"
className="hover:text-brand-orange-500"
```


### Secondary: Navy #2F3E56

**Color Scale:**
- `50`: #f5f7f9
- `100`: #e8ecf1
- `200`: #d1dae5
- `300`: #a8b9ce
- `400`: #7891b0
- **`500`: #2F3E56** (Secondary)
- `600`: #283548
- `700`: #212c3a
- `800`: #1a232d
- `900`: #131a22

```jsx
// Use for structural accents
className="bg-brand-navy-500"
className="text-brand-navy-500"
className="border-brand-navy-500"
```


### Neutrals (Dark Mode)
```jsx
className="bg-neutral-950"    // Primary background
className="bg-neutral-900"    // Cards
className="border-neutral-800" // Borders
className="text-neutral-100"   // Primary text
className="text-neutral-300"   // Body text
className="text-neutral-400"   // Muted text
```

---

## 🔘 Buttons

```jsx
// Primary CTA (Orange)
<button className="btn-primary">Get Started</button>
<button className="btn-primary btn-sm">Small CTA</button>
<button className="btn-primary btn-lg">Large CTA</button>

// Secondary
<button className="btn-secondary">Learn More</button>

// Outline
<button className="btn-outline">View Details</button>

// Ghost
<button className="btn-ghost">Cancel</button>
```

---

## 🏷️ Badges

```jsx
<span className="badge-orange">Featured</span>
<span className="badge-navy">Premium</span>
<span className="badge-success">Active</span>
```

---

## 📦 Cards

```jsx
// Basic
<div className="card">Content</div>

// Hover effect
<div className="card-hover">Interactive content</div>

// Premium
<div className="card-premium">Premium content</div>

// Glass effect
<div className="glass p-8 rounded-2xl">Glass content</div>
```

---

## 📝 Typography

```jsx
<h1 className="heading-1">Main Title</h1>
<h2 className="heading-2">Section Title</h2>
<h3 className="heading-3">Subsection</h3>
<h4 className="heading-4">Card Title</h4>
<h5 className="heading-5">Small Heading</h5>

<p className="body-large">Large body text</p>
<p className="body-base">Normal body text</p>
<p className="body-small">Small body text</p>

// Gradients
<h2 className="heading-2 text-gradient-orange">Gradient Title</h2>
<h2 className="heading-2 text-gradient-white">White Gradient</h2>
```

---

## 📐 Layout

```jsx
// Containers
<div className="container-width">Standard container</div>
<div className="container-narrow">Narrow container</div>
<div className="container-wide">Wide container</div>
```

---

## 🎭 Effects

```jsx
// Glow
className="glow-orange"
className="glow-orange-lg"

// Animations
className="animate-fade-in"
className="animate-slide-up"
className="animate-scale-in"

// Dividers
<div className="divider" />
<div className="divider-gradient" />
```

---

## 📱 Forms

```jsx
// Input
<input className="input" placeholder="Enter text..." />

// Error state
<input className="input input-error" />

// Textarea
<textarea className="input min-h-32" />
```

---

## 🖼️ Logo Usage

```jsx
import Image from 'next/image';

<Link href="/" className="flex items-center gap-3 group">
  <div className="relative w-10 h-10 sm:w-12 sm:h-12 transition-transform duration-300 group-hover:scale-105">
    <Image
      src="/logo.svg"
      alt="UX Talk About Logo"
      fill
      className="object-contain"
      priority
    />
  </div>
  <span className="text-xl sm:text-2xl font-bold text-neutral-100 transition-colors duration-300 group-hover:text-brand-orange-400">
    UX Talk About
  </span>
</Link>
```

---

## 🎯 Common Patterns

### Hero Section
```jsx
<section className="text-center space-y-6 animate-fade-in">
  <span className="badge-orange">New Course</span>
  <h1 className="heading-1 text-gradient-orange">
    Master UX Design
  </h1>
  <p className="body-large max-w-2xl mx-auto">
    Learn from industry experts
  </p>
  <button className="btn-primary btn-lg">
    Get Started
    <ArrowRight className="w-5 h-5" />
  </button>
</section>
```

### Feature Card
```jsx
<div className="card-hover">
  <span className="badge-orange mb-4">Featured</span>
  <h3 className="heading-4 mb-3">Course Title</h3>
  <p className="body-base mb-6">Course description</p>
  <button className="btn-outline">Learn More</button>
</div>
```

### CTA Section
```jsx
<div className="card-premium text-center space-y-6">
  <span className="badge-orange">Limited Offer</span>
  <h2 className="heading-2 text-gradient-orange">
    Ready to Start?
  </h2>
  <p className="body-large">Join thousands of students</p>
  <div className="flex gap-4 justify-center">
    <button className="btn-primary btn-lg">Get Started</button>
    <button className="btn-outline btn-lg">Learn More</button>
  </div>
</div>
```

---

## ⚡ Performance Tips

1. **Use Next.js Image for logos:**
   ```jsx
   <Image src="/logo.svg" alt="Logo" fill className="object-contain" priority />
   ```

2. **Lazy load animations:**
   ```jsx
   className="animate-fade-in"  // Only animates on mount
   ```

3. **Use backdrop-blur sparingly:**
   ```jsx
   className="backdrop-blur-xl"  // Can impact performance
   ```

---

## 🚫 Common Mistakes

❌ **DON'T:**
```jsx
// Don't overuse orange
<div className="bg-brand-orange-500">Large orange background</div>

// Don't use orange for secondary actions
<button className="btn-primary">Cancel</button>

// Don't stretch the logo
<Image src="/logo.svg" width={200} height={50} />  // Wrong aspect ratio
```

✅ **DO:**
```jsx
// Use orange for primary CTAs only
<button className="btn-primary">Get Started</button>

// Use secondary/outline for other actions
<button className="btn-secondary">Cancel</button>

// Maintain logo aspect ratio
<Image src="/logo.svg" fill className="object-contain" />
```

---

## 📊 Color Usage Guidelines

| Element | Color | Class |
|---------|-------|-------|
| Primary CTA | Orange | `btn-primary` |
| Secondary CTA | Neutral-800 | `btn-secondary` |
| Hover States | Orange | `hover:text-brand-orange-500` |
| Backgrounds | Neutral-950 | `bg-neutral-950` |
| Cards | Neutral-900 | `bg-neutral-900` |
| Borders | Neutral-800 | `border-neutral-800` |
| Primary Text | Neutral-100 | `text-neutral-100` |
| Body Text | Neutral-300 | `text-neutral-300` |
| Muted Text | Neutral-400 | `text-neutral-400` |

---

**View full documentation:** `DESIGN_SYSTEM.md`
**Live showcase:** `http://localhost:3000/design-system`
