# CIS Club Website - Sitemap

## Website Structure

```
CIS Club Website
├── index.html (Home Page)
├── about.html (About & Team)
├── events.html (Events with Filters)
├── members.html (Join/Membership)
├── resources.html (Resources & Projects)
├── gallery.html (Image Gallery)
├── contact.html (Contact & FAQ)
├── css/
│   └── style.css (Main Stylesheet)
├── js/
│   └── app.js (Main JavaScript)
└── assets/
    └── images/ (Image storage)
```

## Page Hierarchy

### 1. **Home Page** (index.html)
- **Purpose**: Welcome visitors, showcase the club
- **Key Sections**:
  - Hero Slider (3 rotating slides with CTAs)
  - Featured Event Section
  - Statistics (Members, Events, Projects, Countries)
  - Call-to-Action Section
- **Interactive Features**:
  - Auto-rotating hero carousel
  - Slide navigation buttons
  - Direct links to join and view events

### 2. **About Page** (about.html)
- **Purpose**: Share club mission, history, and leadership
- **Key Sections**:
  - Mission, Vision, and Values cards
  - Timeline (2018-2025 club journey)
  - Team Member Cards (6 team members with bio)
- **Features**:
  - Responsive team grid
  - Social media links for each member
  - Historical milestones

### 3. **Events Page** (events.html)
- **Purpose**: Display all upcoming events with filtering
- **Key Sections**:
  - Event search and category filter
  - Events grid (8+ events)
  - Event detail modal on click
- **Interactive Features**:
  - Real-time search by title/keyword
  - Category-based filtering (workshop, webinar, hackathon, etc.)
  - Click to view full event details in modal
  - Event registration button

### 4. **Members/Join Page** (members.html)
- **Purpose**: Promote membership and collect signups
- **Key Sections**:
  - Membership benefits (6 benefit cards)
  - Membership tier comparison (Basic, Premium, Pro)
  - Comprehensive signup form
- **Form Features**:
  - Multiple input types: text, email, tel, date, select, radio, checkbox, textarea
  - Client-side validation with error messages
  - Terms acceptance required
  - Optional newsletter subscription

### 5. **Resources Page** (resources.html)
- **Purpose**: Share learning materials and past projects
- **Key Sections**:
  - Learning resources (6 resource cards)
  - Featured projects (6 past projects with details)
  - External resource links
- **Features**:
  - Project tags (technologies used)
  - External links with proper rel attributes
  - Categorized learning resources

### 6. **Gallery Page** (gallery.html)
- **Purpose**: Showcase club activities through images
- **Key Sections**:
  - Gallery filter buttons (All, Hackathons, Workshops, Networking, Competitions)
  - Image grid (9 items)
  - Lightbox modal for full view
- **Interactive Features**:
  - Dynamic filtering by category
  - Click to open lightbox
  - Previous/Next navigation in lightbox
  - Close on outside click or ESC key

### 7. **Contact Page** (contact.html)
- **Purpose**: Enable communication with club leadership
- **Key Sections**:
  - Contact information (address, phone, email, hours)
  - Contact form with validation
  - Embedded Google Map
  - FAQ accordion (6 FAQs)
- **Interactive Features**:
  - Form validation with error messages
  - FAQ toggle accordion
  - Social media links
  - Responsive form layout

## Navigation Structure

### Primary Navigation
All pages include a sticky header with navigation menu:
- Home
- About
- Events
- Join
- Resources
- Gallery
- Contact

### Mobile Navigation
- Hamburger menu toggle
- Dropdown menu that closes on link click
- Full-width mobile menu

### Footer Navigation
- Quick links section
- Social media links
- Contact information
- Newsletter subscription form

## Responsive Breakpoints

- **Desktop**: 1920×1080, 1366×768 (no modifications needed)
- **Tablet**: 768×1024 (2-column grids, adjusted spacing)
- **Mobile**: 375×812 (1-column layout, optimized spacing)

All pages are responsive with no horizontal scrolling at standard resolutions.

## Color Scheme

- **Primary Dark**: #031A6B (Main brand color)
- **Primary Mid**: #033860 (Accent)
- **Primary Light**: #087CA7 (Accent)
- **Secondary Dark**: #004385 (Buttons)
- **Secondary Light**: #05B2DC (Highlights, links)

## Typography

- **Font Family**: Poppins (Google Fonts)
- **Sizes**: 
  - H1: 2.5rem
  - H2: 2rem
  - H3: 1.5rem
  - Body: 1rem

## Accessibility Features

✓ Semantic HTML5 tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
✓ Alt text for all images
✓ ARIA labels for form inputs
✓ Proper heading hierarchy
✓ Form labels linked with `for` attribute
✓ Sufficient color contrast ratios
✓ Keyboard navigation support
✓ Focus states on interactive elements

## JavaScript Features

### Implemented (40 lines of code):
✓ Hero image slider with auto-rotation
✓ Mobile menu toggle
✓ Scroll-to-top button
✓ Event filtering and search
✓ Gallery lightbox with navigation
✓ Form validation (Join & Contact)
✓ FAQ accordion toggle
✓ Newsletter subscription
✓ Event modal display
✓ Smooth scrolling

## Performance Optimization

- Single CSS file (optimized for loading)
- Single JS file (all functionality in one)
- Placeholder images (easily replaceable)
- Minimized inline CSS
- Efficient DOM queries
- Event delegation where possible
- Lazy loading ready (images use placeholder URLs)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)
