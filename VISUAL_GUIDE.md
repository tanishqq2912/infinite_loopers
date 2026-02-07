# 🎨 OceanLink Visual Design Guide

## 🌊 Design Philosophy

OceanLink's design immerses users in a **Deep Sea experience** through:
- Glassmorphic semi-transparent layers
- Midnight blue depths
- Bioluminescent cyan accents
- Smooth, fluid animations
- Underwater atmosphere

---

## 🎨 Color Palette

### Primary Colors

```css
/* Deep Ocean Blues */
--deep-blue: #0a1628;      /* Primary background - Deepest ocean */
--ocean-dark: #0d1b2a;     /* Secondary background - Deep water */
--ocean-mid: #1b263b;      /* Card backgrounds - Mid-depth */

/* Bioluminescent Accents */
--cyan-glow: #00d9ff;      /* Primary accent - Bioluminescence */
--cyan-light: #7df9ff;     /* Text highlights - Light glow */
--bio-cyan: #00ffff;       /* Bright accents - Intense glow */

/* Alert Colors */
--warning-red: #ff006e;    /* Endangered species warning */
```

### Color Usage

**Backgrounds:**
- Body: `deep-blue` (#0a1628)
- Cards: `ocean-mid` (#1b263b) with transparency
- Overlays: `ocean-dark` (#0d1b2a) with blur

**Text:**
- Primary: `cyan-light` (#7df9ff)
- Headings: Gradient from `cyan-glow` to `bio-cyan`
- Body: `#e0f7ff` (light cyan)

**Accents:**
- Buttons: Gradient `cyan-glow` → `bio-cyan`
- Borders: `cyan-glow` with 20-30% opacity
- Hover: `cyan-glow` with glow effect

**Warnings:**
- Endangered species: `warning-red` (#ff006e)
- Pulsing animation for critical alerts

---

## 🔮 Glassmorphism

### Glass Effect Classes

```css
/* Light Glass */
.glass {
  background: rgba(13, 27, 42, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(0, 217, 255, 0.2);
  box-shadow: 0 8px 32px 0 rgba(0, 217, 255, 0.1);
}

/* Strong Glass */
.glass-strong {
  background: rgba(13, 27, 42, 0.8);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(0, 217, 255, 0.3);
  box-shadow: 0 8px 32px 0 rgba(0, 217, 255, 0.2);
}
```

### Usage Guidelines

**Light Glass (.glass):**
- Feature cards
- Hover states
- Secondary elements
- Subtle overlays

**Strong Glass (.glass-strong):**
- Navigation bar
- Modals/dialogs
- Primary cards
- Important sections

---

## ✨ Glow Effects

### Bioluminescent Glow

```css
/* Cyan Glow */
.bio-glow {
  box-shadow: 
    0 0 20px rgba(0, 217, 255, 0.5),
    0 0 40px rgba(0, 217, 255, 0.3),
    inset 0 0 20px rgba(0, 217, 255, 0.1);
}

/* Red Warning Glow */
.bio-glow-red {
  box-shadow: 
    0 0 20px rgba(255, 0, 110, 0.7),
    0 0 40px rgba(255, 0, 110, 0.5),
    inset 0 0 20px rgba(255, 0, 110, 0.2);
  animation: pulse-red 1.5s ease-in-out infinite;
}
```

### When to Use

**Cyan Glow:**
- Interactive elements on hover
- Active states
- Important buttons
- Feature highlights

**Red Glow:**
- Endangered species warnings
- Critical alerts
- Error states
- Urgent notifications

---

## 🎭 Animations

### Bubble Float

```css
@keyframes bubble-float {
  0% {
    transform: translateY(0) scale(1);
    opacity: 0.6;
  }
  50% {
    opacity: 0.8;
  }
  100% {
    transform: translateY(-100vh) scale(0.8);
    opacity: 0;
  }
}
```

**Usage:** Background atmosphere

### Pulse Glow

```css
@keyframes pulse-glow {
  0%, 100% { 
    box-shadow: 0 0 20px rgba(0, 217, 255, 0.5);
  }
  50% { 
    box-shadow: 0 0 40px rgba(0, 217, 255, 1);
  }
}
```

**Usage:** Interactive elements, notifications

### Float

```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}
```

**Usage:** Subtle element movement

### Shimmer

```css
@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}
```

**Usage:** Gradient text effects

---

## 📐 Layout Principles

### Spacing Scale

```
xs: 0.25rem (4px)
sm: 0.5rem (8px)
md: 1rem (16px)
lg: 1.5rem (24px)
xl: 2rem (32px)
2xl: 3rem (48px)
```

### Border Radius

```
sm: 0.5rem (8px)   - Small elements
md: 1rem (16px)    - Cards, buttons
lg: 1.5rem (24px)  - Large cards
xl: 2rem (32px)    - Hero sections
```

### Shadows

```
sm: 0 2px 8px rgba(0, 217, 255, 0.1)
md: 0 4px 16px rgba(0, 217, 255, 0.15)
lg: 0 8px 32px rgba(0, 217, 255, 0.2)
xl: 0 16px 64px rgba(0, 217, 255, 0.25)
```

---

## 🔤 Typography

### Font Stack

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 
             'Segoe UI', sans-serif;
```

### Font Sizes

```
xs: 0.75rem (12px)
sm: 0.875rem (14px)
base: 1rem (16px)
lg: 1.125rem (18px)
xl: 1.25rem (20px)
2xl: 1.5rem (24px)
3xl: 1.875rem (30px)
4xl: 2.25rem (36px)
5xl: 3rem (48px)
6xl: 3.75rem (60px)
```

### Font Weights

```
normal: 400
medium: 500
semibold: 600
bold: 700
```

### Gradient Text

```css
.gradient-text {
  background: linear-gradient(
    to right, 
    #00d9ff, 
    #7df9ff, 
    #00ffff
  );
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

---

## 🎯 Component Patterns

### Card Design

```jsx
<div className="glass-strong p-6 rounded-2xl hover:bio-glow transition-smooth">
  {/* Card content */}
</div>
```

**Features:**
- Glassmorphic background
- Rounded corners (2xl)
- Hover glow effect
- Smooth transitions

### Button Design

```jsx
<button className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-glow to-bio-cyan text-deep-blue font-bold hover:shadow-lg transition-smooth">
  Action
</button>
```

**Features:**
- Gradient background
- Bold text
- Shadow on hover
- Smooth transitions

### Input Design

```jsx
<input className="w-full px-4 py-3 rounded-lg bg-ocean-mid/50 border border-cyan-glow/30 focus:border-cyan-glow focus:outline-none transition-smooth" />
```

**Features:**
- Semi-transparent background
- Subtle border
- Glow on focus
- Smooth transitions

---

## 🌊 Interactive States

### Hover States

```css
/* Scale + Glow */
.hover-effect:hover {
  transform: scale(1.05);
  box-shadow: 0 0 20px rgba(0, 217, 255, 0.5);
}

/* Underline */
.nav-link:hover::after {
  width: 100%;
}
```

### Active States

```css
.active {
  background: rgba(0, 217, 255, 0.1);
  border-color: var(--cyan-glow);
}
```

### Focus States

```css
.focus-visible {
  outline: 2px solid var(--cyan-glow);
  outline-offset: 2px;
}
```

### Disabled States

```css
.disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}
```

---

## 📱 Responsive Design

### Breakpoints

```css
/* Mobile First */
sm: 640px   /* Small devices */
md: 768px   /* Tablets */
lg: 1024px  /* Laptops */
xl: 1280px  /* Desktops */
2xl: 1536px /* Large screens */
```

### Mobile Adaptations

**Navigation:**
- Hamburger menu (future)
- Bottom navigation (optional)
- Simplified layout

**Cards:**
- Full width on mobile
- Grid on tablet/desktop
- Reduced padding

**Typography:**
- Smaller headings
- Adjusted line heights
- Readable body text

---

## 🎨 Design Tokens

### Transitions

```css
--transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-base: 300ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-slow: 500ms cubic-bezier(0.4, 0, 0.2, 1);
```

### Z-Index Scale

```
dropdown: 10
sticky: 20
modal-backdrop: 40
modal: 50
toast: 60
tooltip: 70
```

---

## 🖼️ Visual Hierarchy

### Primary Elements
- Large headings with gradients
- High contrast
- Prominent positioning
- Glow effects

### Secondary Elements
- Medium size
- Subtle borders
- Glass effects
- Hover states

### Tertiary Elements
- Small text
- Low opacity
- Minimal styling
- Subtle interactions

---

## ✅ Design Checklist

### Every Component Should Have:
- [ ] Glassmorphic background
- [ ] Appropriate border radius
- [ ] Smooth transitions (300ms)
- [ ] Hover/focus states
- [ ] Proper spacing
- [ ] Accessible contrast
- [ ] Mobile responsive
- [ ] Consistent with theme

### Interactive Elements:
- [ ] Clear hover state
- [ ] Visual feedback
- [ ] Smooth animations
- [ ] Accessible focus
- [ ] Loading states
- [ ] Error states
- [ ] Success states

---

## 🎯 Best Practices

### Do's ✅
- Use glassmorphism consistently
- Apply glow effects sparingly
- Maintain color harmony
- Ensure smooth transitions
- Test on multiple devices
- Check accessibility
- Optimize performance

### Don'ts ❌
- Overuse animations
- Mix conflicting styles
- Ignore mobile users
- Forget hover states
- Skip accessibility
- Use too many colors
- Neglect performance

---

## 🌟 Signature Elements

### 1. Floating Bubbles
- Background atmosphere
- Continuous animation
- Random positioning
- Varying sizes

### 2. Glassmorphic Cards
- Semi-transparent
- Blurred backdrop
- Subtle borders
- Hover glow

### 3. Gradient Text
- Cyan to light cyan
- Shimmer animation
- Large headings
- Brand identity

### 4. Bioluminescent Glow
- Cyan for normal
- Red for warnings
- Pulsing animation
- Interactive feedback

---

## 📐 Grid System

### Container Widths

```css
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
max-w-7xl: 80rem (1280px)
```

### Grid Columns

```css
grid-cols-1   /* Mobile */
md:grid-cols-2 /* Tablet */
lg:grid-cols-3 /* Desktop */
xl:grid-cols-4 /* Large */
```

---

## 🎨 Inspiration

OceanLink's design draws inspiration from:
- Deep ocean bioluminescence
- Marine life aesthetics
- Underwater photography
- Modern glassmorphism
- Fluid dynamics
- Ocean conservation themes

---

## 🔍 Design Resources

### Tools Used
- Tailwind CSS for utility classes
- Custom CSS for effects
- React for components
- Vite for building

### References
- [Glassmorphism.com](https://glassmorphism.com)
- [Coolors.co](https://coolors.co) for palettes
- Ocean photography for inspiration
- Marine biology for authenticity

---

**Remember:** Every design decision should enhance the underwater, conservation-focused experience while maintaining usability and accessibility.

---

*Design with purpose. Build with passion. Protect our oceans.* 🌊

*Last Updated: February 7, 2026*
