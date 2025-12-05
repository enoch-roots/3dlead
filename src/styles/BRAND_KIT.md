# Blanket Brand Kit

A luxury wellness sleep tech design system built on a refined purple palette.

---

## Table of Contents

1. [Color Palette](#color-palette)
2. [Typography](#typography)
3. [Component Classes](#component-classes)
4. [Tailwind Utilities](#tailwind-utilities)
5. [Usage Examples](#usage-examples)
6. [Accessibility](#accessibility)

---

## Color Palette

### Core Brand Colors

| Name | Hex | CSS Variable | Tailwind Class | Usage |
|------|-----|--------------|----------------|-------|
| **Brand 950** | `#1a0938` | `--brand-950` | `bg-brand-950` | Ultra-dark sections |
| **Brand 900** | `#290e56` | `--brand-900` | `bg-brand-900` | Primary background |
| **Brand 800** | `#3e1d77` | `--brand-800` | `bg-brand-800` | Cards, panels |
| **Brand 700** | `#4a2a8a` | `--brand-700` | `bg-brand-700` | Elevated surfaces |
| **Brand 600** | `#532c97` | `--brand-600` | `bg-brand-600` | Primary buttons |
| **Brand 500** | `#5b4888` | `--brand-500` | `bg-brand-500` | Secondary elements |
| **Brand 400** | `#6363d8` | `--brand-400` | `bg-brand-400` | Highlights, accents |

### Semantic Colors

```jsx
// Backgrounds
<div className="bg-surface-primary" />    // Main page background
<div className="bg-surface-secondary" />  // Cards, panels
<div className="bg-surface-elevated" />   // Modals, dropdowns

// Text
<p className="text-content-primary" />    // Primary text (white)
<p className="text-content-secondary" />  // Secondary text (lavender grey)
<p className="text-content-tertiary" />   // Tertiary text
<p className="text-content-muted" />      // Muted/disabled

// Status
<div className="bg-status-success-bg text-status-success" />
<div className="bg-status-warning-bg text-status-warning" />
<div className="bg-status-error-bg text-status-error" />
```

### Accent Colors

```jsx
// Gold accents for premium CTAs
<button className="bg-accent-gold text-content-inverse" />
<span className="text-accent-gold" />
```

---

## Typography

### Font Families

| Variable | Font | Usage |
|----------|------|-------|
| `--font-display` | DM Sans | Headlines, buttons |
| `--font-body` | DM Sans | Body text, UI |
| `--font-mono` | JetBrains Mono | Code, data |

### Tailwind Usage

```jsx
<h1 className="font-display text-fluid-6xl" />
<p className="font-body text-fluid-base" />
<code className="font-mono text-fluid-sm" />
```

### Fluid Type Scale

All text sizes are responsive using `clamp()`:

| Class | Min | Max |
|-------|-----|-----|
| `text-fluid-xs` | 0.75rem | 0.8125rem |
| `text-fluid-sm` | 0.8125rem | 0.875rem |
| `text-fluid-base` | 0.9375rem | 1rem |
| `text-fluid-lg` | 1.0625rem | 1.125rem |
| `text-fluid-xl` | 1.1875rem | 1.25rem |
| `text-fluid-2xl` | 1.4375rem | 1.5rem |
| `text-fluid-3xl` | 1.75rem | 1.875rem |
| `text-fluid-4xl` | 2.125rem | 2.25rem |
| `text-fluid-5xl` | 2.75rem | 3rem |
| `text-fluid-6xl` | 3.5rem | 3.75rem |
| `text-fluid-7xl` | 4.25rem | 4.5rem |

---

## Component Classes

### Buttons

```jsx
// Primary button (purple gradient)
<button className="btn btn-primary">Get Started</button>

// Highlight button (electric periwinkle)
<button className="btn btn-highlight">Learn More</button>

// Gold premium CTA
<button className="btn btn-gold">Claim Your Offer</button>

// Ghost button (outlined)
<button className="btn btn-ghost">Cancel</button>

// Size variants
<button className="btn btn-primary btn-sm">Small</button>
<button className="btn btn-primary btn-lg">Large</button>
```

### Cards

```jsx
// Basic card
<div className="card p-6">
  <h3>Card Title</h3>
  <p>Card content...</p>
</div>

// Elevated card (for modals, dropdowns)
<div className="card-elevated p-6">
  <h3>Elevated Content</h3>
</div>

// Interactive card (hover effects)
<div className="card-interactive p-6">
  <h3>Click Me</h3>
</div>

// Glass morphism card
<div className="card-glass p-6">
  <h3>Frosted Glass</h3>
</div>
```

### Form Inputs

```jsx
// Label
<label className="label">Email Address</label>

// Input
<input className="input" placeholder="Enter your email" />

// Input with error
<input className="input input-error" />
<p className="text-status-error text-sm mt-1">Invalid email</p>
```

### Badges

```jsx
<span className="badge badge-primary">New</span>
<span className="badge badge-highlight">Featured</span>
<span className="badge badge-gold">Premium</span>
<span className="badge badge-success">Active</span>
<span className="badge badge-warning">Pending</span>
<span className="badge badge-error">Expired</span>
```

### Alerts

```jsx
<div className="alert alert-success">Success message</div>
<div className="alert alert-warning">Warning message</div>
<div className="alert alert-error">Error message</div>
<div className="alert alert-info">Info message</div>
```

---

## Tailwind Utilities

### Glass Morphism

```jsx
<div className="glass" />           // Standard glass effect
<div className="glass-subtle" />    // Lighter glass
<div className="glass-strong" />    // More opaque glass
```

### Text Gradients

```jsx
<h1 className="text-gradient-brand">Gradient Text</h1>
<h2 className="text-gradient-highlight">Highlight Gradient</h2>
<span className="text-gradient-gold">Gold Accent</span>
```

### Interactive Effects

```jsx
// Lift on hover (translateY + shadow)
<div className="interactive-lift" />

// Glow on hover (purple)
<button className="interactive-glow" />

// Highlight glow on hover (periwinkle)
<button className="interactive-highlight-glow" />
```

### Shadows & Glows

```jsx
// Box shadows
<div className="shadow-brand-sm" />
<div className="shadow-brand-md" />
<div className="shadow-brand-lg" />
<div className="shadow-brand-xl" />

// Glow effects
<div className="shadow-glow-primary" />
<div className="shadow-glow-highlight" />
<div className="shadow-glow-gold" />
```

### Animations

```jsx
<div className="animate-fade-in" />        // Fade in
<div className="animate-fade-up" />        // Fade + slide up
<div className="animate-fade-down" />      // Fade + slide down
<div className="animate-scale-in" />       // Scale up + fade
<div className="animate-glow-pulse" />     // Pulsing glow

// With delays (staggered animations)
<div className="animate-fade-up delay-100" />
<div className="animate-fade-up delay-200" />
<div className="animate-fade-up delay-300" />
```

### Scrollbars

```jsx
<div className="scrollbar-thin overflow-auto" />  // Styled scrollbar
<div className="scrollbar-hide overflow-auto" />  // Hidden scrollbar
```

### Focus States

```jsx
<button className="focus-ring-brand">Accessible Button</button>
```

---

## Usage Examples

### Hero Section

```jsx
export function Hero() {
  return (
    <section className="bg-brand-gradient min-h-screen flex items-center">
      <div className="container-brand text-center">
        <h1 className="text-fluid-7xl font-display font-bold text-gradient-brand animate-fade-up">
          Sleep Better Tonight
        </h1>
        <p className="text-fluid-xl text-content-secondary mt-6 animate-fade-up delay-200">
          Revolutionary wellness technology for deep, restorative rest.
        </p>
        <div className="flex gap-4 justify-center mt-10 animate-fade-up delay-300">
          <button className="btn btn-gold btn-lg">
            Pre-Order Now
          </button>
          <button className="btn btn-ghost btn-lg">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}
```

### Feature Card

```jsx
export function FeatureCard({ title, description, icon }) {
  return (
    <div className="card-interactive p-8">
      <div className="w-12 h-12 rounded-brand-lg bg-brand-700 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-fluid-xl font-display font-semibold text-content-primary mb-2">
        {title}
      </h3>
      <p className="text-content-secondary">
        {description}
      </p>
    </div>
  )
}
```

### Form Section

```jsx
export function ContactForm() {
  return (
    <div className="card-glass p-8 max-w-md mx-auto">
      <h2 className="text-fluid-2xl font-display font-bold text-content-primary mb-6">
        Get in Touch
      </h2>
      
      <div className="space-y-4">
        <div>
          <label className="label">Full Name</label>
          <input className="input" placeholder="John Doe" />
        </div>
        
        <div>
          <label className="label">Email</label>
          <input className="input" type="email" placeholder="john@example.com" />
        </div>
        
        <button className="btn btn-primary w-full">
          Submit
        </button>
      </div>
    </div>
  )
}
```

### Status Messages

```jsx
// Success state
<div className="alert alert-success">
  <CheckIcon className="w-5 h-5" />
  <span>Your order has been confirmed!</span>
</div>

// Error state
<div className="alert alert-error">
  <AlertIcon className="w-5 h-5" />
  <span>Something went wrong. Please try again.</span>
</div>
```

---

## Accessibility

### Contrast Ratios (on `#290e56` background)

| Color | Ratio | WCAG Level |
|-------|-------|------------|
| `#ffffff` (Primary Text) | 12.8:1 | AAA ✓ |
| `#b8b0c7` (Secondary Text) | 7.2:1 | AAA ✓ |
| `#9a91ab` (Tertiary Text) | 5.1:1 | AA ✓ |
| `#7c7490` (Muted Text) | 3.7:1 | Decorative only |

### Focus Indicators

All interactive elements include visible focus states using `focus-ring-brand`:

```jsx
<button className="btn btn-primary focus-ring-brand">
  Accessible Button
</button>
```

### Reduced Motion

Animations respect `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## CSS Custom Properties Reference

### Quick Reference

```css
/* Backgrounds */
var(--color-bg-primary)      /* #290e56 */
var(--color-bg-secondary)    /* #3e1d77 */
var(--color-bg-elevated)     /* #4a2a8a */

/* Text */
var(--color-text-primary)    /* #ffffff */
var(--color-text-secondary)  /* #b8b0c7 */
var(--color-text-tertiary)   /* #9a91ab */

/* Interactive */
var(--color-interactive-primary)        /* #532c97 */
var(--color-interactive-primary-hover)  /* #6234a8 */
var(--color-interactive-highlight)      /* #6363d8 */

/* Accents */
var(--color-accent-gold)     /* #d4af37 */

/* Status */
var(--color-success)         /* #7dd3a8 */
var(--color-warning)         /* #e8c468 */
var(--color-error)           /* #e87777 */

/* Borders */
var(--color-border-subtle)   /* rgba(255,255,255,0.08) */
var(--color-border-default)  /* rgba(255,255,255,0.12) */
var(--color-border-focus)    /* #6363d8 */

/* Shadows */
var(--shadow-lg)
var(--glow-primary)
var(--glow-highlight)
var(--glow-gold)

/* Gradients */
var(--gradient-bg-primary)
var(--gradient-primary)
var(--gradient-highlight)
var(--gradient-gold)
```

---

## Migration Notes

The following legacy variables are maintained for backward compatibility:

```css
--foreground-rgb: 255, 255, 255;
--background-rgb: 41, 14, 86;
--background: var(--color-bg-primary);
--foreground: var(--color-text-primary);
```

These will be removed in a future update. Please migrate to semantic color variables.

