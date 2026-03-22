# Assignment 2 — Responsive HTML/CSS/Bootstrap Template 2

**Week:** 5 (Feb 2 – Feb 6, 2026)  
**Mentor:** Techon Dater Systems Pvt. Ltd.

## Overview

A second, distinct responsive landing page template with a more modern design aesthetic. Built on **HTML5**, **CSS3**, and **Bootstrap 5**, this template features a richer set of UI components including a testimonial carousel, pricing cards, and a multi-step "How It Works" section. The goal was to go beyond the first template and incorporate more complex Bootstrap patterns.

## Features

- ✅ **Full-Screen Hero** — Gradient overlay, animated headline, dual CTA buttons
- ✅ **How It Works Section** — Step-by-step numbered cards with icon accents
- ✅ **Testimonials** — Bootstrap Carousel with customer quotes, avatar images, and auto-advance
- ✅ **Pricing Cards** — Three-tier plan layout with a visually highlighted "Most Popular" card
- ✅ **Contact Form** — Bootstrap validation styles with HTML5 constraint validation
- ✅ **Animations** — CSS `transition` and `transform` hover effects on cards and buttons
- ✅ **Sticky Navbar** — Distinct from Template 1: transparent on scroll-top, solid on scroll-down (via JS)

## Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Semantic structure |
| CSS3 | Custom animations, gradients, palette |
| Bootstrap 5 | Grid, Carousel, Forms, Utilities |
| JavaScript (vanilla) | Navbar scroll behavior, form validation |

## What's Different from Template 1

| Feature | Template 1 | Template 2 |
|---------|-----------|-----------|
| Hero Background | Static image | CSS gradient |
| Testimonials | None | Bootstrap Carousel |
| Pricing | None | 3-tier cards |
| Form Validation | Basic HTML | Bootstrap validation classes |
| Navbar | Always solid | Transparent → solid on scroll |
| Animations | Hover transitions | Hover + keyframe entrance |

## How to Run

Open `index.html` in any modern browser. No dependencies or build needed.

## Key Learnings

- How to use Bootstrap's Carousel component and control it via `data-bs-*` attributes
- Theming Bootstrap components by overriding SCSS variables (learned conceptually; applied via custom CSS)
- Sticky vs fixed navbar and how scroll events work in vanilla JS
- Why pricing cards need visual hierarchy — the "popular" card uses a shadow and scale transform
