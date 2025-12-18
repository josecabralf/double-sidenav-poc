# Double Side Navigation POC

A proof of concept for the double side navigation component used in Canonical 360 Review application.

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will open automatically in your browser at `http://localhost:3000`.


### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Files for Review

The core implementation files to review are:

1. **[templates/_sidenav.html](templates/_sidenav.html)** - Navigation HTML structure
2. **[sass/_layout_side-navigation.scss](sass/_layout_side-navigation.scss)** - Navigation styles and responsive behavior
3. **[sidenav/index.js](sidenav/index.js)** - Navigation JavaScript functionality

The rest of the files in this repository were created to give "life" to the demo and provide context for the navigation component.
