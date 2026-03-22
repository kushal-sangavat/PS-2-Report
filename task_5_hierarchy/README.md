# Assignment 5 — 3-Level Hierarchical Menu with Search Filter

**Week:** 8 (Feb 23 – Feb 27, 2026)  
**Mentor:** Techon Dater Systems Pvt. Ltd.  
**Stack:** React 18, TypeScript, Bootstrap 5, Vite

## Overview

A recursive, multi-level menu component in React + TypeScript. The menu renders 3 levels of depth (categories → subcategories → items), supports expand/collapse for each node, and has a **real-time search filter** that matches at any level and keeps parent nodes visible when a child matches.

## Features

- ✅ **3-Level Hierarchy** — Level 1 (categories), Level 2 (subcategories), Level 3 (items)
- ✅ **Recursive Component** — `MenuNode` renders itself recursively for each `children` array
- ✅ **Expand / Collapse** — Each node toggles independently; state stored in a `Set<string>` (using node `id`)
- ✅ **Real-Time Search Filter** — As user types, matching nodes are highlighted and non-matching branches collapse
- ✅ **Parent Visibility** — If a child matches the search, its parent (and grandparent) stays visible
- ✅ **Styled Indentation** — Bootstrap padding utilities + custom CSS for visual depth cues

## Component Architecture

```
App
└─ SearchInput
└─ MenuList
   └─ MenuNode (recursive)
      ├─ label (button to toggle expand)
      └─ MenuList (rendered if expanded)
         └─ MenuNode (recursive)
            └─ ...
```

## Data Structure

```typescript
interface MenuItem {
  id: string;
  label: string;
  children?: MenuItem[];
}
```

## Search Algorithm

The filter uses a recursive `matchesSearch(node, query)` function:
- Returns `true` if the node's label contains the query
- Returns `true` if **any descendant** matches (so parents stay visible)
- Returns `false` otherwise

```typescript
const matchesSearch = (node: MenuItem, query: string): boolean => {
  if (node.label.toLowerCase().includes(query.toLowerCase())) return true;
  return node.children?.some(child => matchesSearch(child, query)) ?? false;
};
```

## How to Run

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Key Learnings

- **Recursive React components**: The component calls itself in JSX — this is a clean pattern for tree-like data
- **Using a `Set` for toggle state**: Much better than a plain object for tracking which nodes are expanded (`Set.has()`, `Set.add()`, `Set.delete()` are all O(1))
- **Search with parent retention**: The "keep parent if child matches" logic requires a bottom-up recursive approach, not a simple `.filter()`
- **Memoization opportunity**: In a large tree, `matchesSearch` could be expensive — learned that `useMemo` would help here
