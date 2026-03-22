# Assignment 1 — Responsive HTML/CSS/Bootstrap Template 1

**Weeks:** 3–4 (Jan 19 – Jan 30, 2026)  
**Mentor:** Techon Dater Systems Pvt. Ltd.

## Overview

A fully responsive multi-section landing page built entirely with **HTML5**, **CSS3**, and **Bootstrap 5**. This was the first frontend assignment — focused on understanding Bootstrap's grid system, utility classes, and responsive breakpoints.

## Features

- ✅ **Sticky Navbar** — Brand logo, navigation links, hamburger menu on mobile (Bootstrap `navbar-toggler`)
- ✅ **Hero Section** — Full-width background image with overlay, headline text, and two CTA buttons
- ✅ **Services Section** — Three-column grid using Bootstrap cards, collapses to single column on mobile
- ✅ **About Section** — Two-column layout: image on the left, text on the right
- ✅ **Contact Section** — Styled Bootstrap form with name, email, and message fields
- ✅ **Footer** — Links, social icons (Font Awesome), and copyright text

## Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Semantic page structure |
| CSS3 | Custom overrides, brand colors, hover transitions |
| Bootstrap 5 | Grid system, components, responsive utilities |
| Font Awesome | Icons in footer |

## How to Run

No build step needed. Just open `index.html` in any modern browser.

## Responsive Breakpoints Tested

| Viewport | Width | Display |
|----------|-------|---------|
| Mobile | 375px | 1-column, hamburger nav |
| Tablet | 768px | 2-column cards |
| Desktop | 1280px | Full 3-column layout |

## Key Learnings

- How Bootstrap's 12-column grid works with `col-md-4`, `col-sm-6`, etc.
- The difference between `px-*`, `py-*`, `mx-auto`, and `container` vs `container-fluid`
- How to use custom CSS variables alongside Bootstrap without conflicts
- Making navbars sticky with `sticky-top` and adding a scroll shadow effect

## What I'd Improve Next Time

- Use CSS custom properties more consistently instead of hardcoded hex values
- Extract repeated card structure into a reusable component (useful context before learning React)
