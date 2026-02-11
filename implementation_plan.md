# Implementation Plan - Export Web Maker

This plan outlines the steps to build the 'Export Web Maker' landing page for Totaro (TOTARO), focusing on the "Anti-Gravity" (Future-Oriented 3D) concept and the 5 key sections.

## 1. Setup & Dependencies
- [ ] Install necessary dependencies: `@splinetool/react-spline`, `framer-motion`, `lucide-react`.
- [ ] Ensure Tailwind CSS is configured correctly (already present).

## 2. Component Development
### Core Layout
- [ ] `app/layout.tsx`: Update metadata, fonts (Inter/Orbitron), and global styles (Dark mode default).
- [ ] `app/globals.css`: Add custom utilities for Glassmorphism and "Floating" animations.

### Sections (S1 - S5)
- [ ] **S1. Hero Section (`components/hero-section.tsx`)**:
    - Implement Spline iframe background with logo hiding strategy.
    - Add "Floating" text animation using Framer Motion.
    - Main copy: "사장님은 제품만 만드세요..."
- [ ] **S2. Company & Team (`components/about-section.tsx` & `components/team-section.tsx`)**:
    - Reuse/Refine the `Team` component from `totaro_team`.
    - Add "Company Info" text explaining Totaro's mission.
- [ ] **S3. Service Flow (`components/service-flow.tsx`)**:
    - Visual Step 1-5 flow (Market Analysis -> Unmanned Operation).
    - Interactive hover effects.
- [ ] **S4. References (`components/reference-section.tsx`)**:
    - Portfolio grid/slider showing examples.
- [ ] **S5. Contact & Conversion (`components/contact-section.tsx`)**:
    - Fixed WhatsApp button (Floating).
    - "Lite Package 890,000 KRW" Call-to-Action.
    - Simple Inquiry Form.

## 3. Page Assembly
- [ ] `app/page.tsx`: Assemble all sections in order.

## 4. Final Polish
- [ ] Verify "Anti-Gravity" animations.
- [ ] Check Mobile Responsiveness.
- [ ] SEO Meta tags configuration.
