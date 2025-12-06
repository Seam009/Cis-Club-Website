# CIS Club Website - Documentation

## Project Overview

This is a comprehensive, responsive, and accessible website prototype for the Computer Information Systems (CIS) Club. The site serves as a digital hub for:
- Publishing events and announcements
- Attracting and managing members
- Sharing learning resources and past projects
- Showcasing student activities and achievements
- Facilitating community engagement

---

## Table of Contents

1. [File Structure](#file-structure)
2. [Quick Start](#quick-start)
3. [Technology Stack](#technology-stack)
4. [Features Overview](#features-overview)
5. [Pages Guide](#pages-guide)
6. [Code Documentation](#code-documentation)
7. [Customization Guide](#customization-guide)
8. [Deployment Instructions](#deployment-instructions)

---

## File Structure

```
Cis Club Website/
├── index.html              # Home page
├── about.html              # About & Team page
├── events.html             # Events with filtering
├── members.html            # Membership signup
├── resources.html          # Resources & Projects
├── gallery.html            # Photo gallery
├── contact.html            # Contact & FAQ
├── css/
│   └── style.css          # Main stylesheet (~800 lines)
├── js/
│   └── app.js             # Main JavaScript (~300 lines)
├── assets/
│   └── images/            # Image storage folder
└── docs/
    ├── README.md          # This file
    ├── SITEMAP.md         # Site structure & hierarchy
    └── EVALUATION.md      # Critical evaluation report
```

---

## Quick Start

### To View the Website:
1. Save all files to a local folder
2. Open `index.html` in your web browser
3. No build process or server required for testing

### To Deploy:
1. Upload all files to a web server
2. Ensure `.htaccess` permissions for routing (if applicable)
3. Set up SSL certificate
4. Point domain to server

---

## Technology Stack

### Frontend Technologies
- **HTML5**: Semantic markup with proper document structure
- **CSS3**: Modern styling with CSS Grid, Flexbox, animations
- **JavaScript (ES6+)**: Interactive features and DOM manipulation
- **Font Awesome 6.4**: Icon library for visual enhancement
- **Google Fonts**: Poppins font family

### Design Features
- **Responsive Design**: Mobile-first approach
- **Modern UI**: Cards, modals, accordions, sliders
- **Accessibility**: WCAG 2.1 AA compliance
- **Performance**: Single stylesheet and script, optimized images

### No Dependencies
- Pure vanilla HTML/CSS/JavaScript
- No frameworks or build tools required
- Works in all modern browsers

---

## Features Overview

### ✓ Implemented Features

#### 1. **Hero Image Slider**
- Auto-rotating carousel (5-second interval)
- Manual navigation (prev/next buttons)
- Dot indicators with direct jump
- Smooth transitions and overlays

#### 2. **Client-Side Form Validation**
- **Join Form**: Comprehensive signup with validation
  - Text fields: Name, Student ID, Department
  - Email validation
  - Phone number (optional)
  - Date picker for graduation date
  - Radio buttons (experience level)
  - Checkboxes (interest areas)
  - Terms acceptance required
  - Newsletter opt-in
- **Contact Form**: Message submission
  - Name, email, phone, subject, message
  - Real-time error messages
  - Success feedback

#### 3. **Scroll-to-Top Button**
- Appears after scrolling 300px
- Smooth scroll animation to top
- Positioned fixed in bottom-right corner
- Hover effects

#### 4. **Event Filtering & Search**
- Text search in event titles and descriptions
- Category filtering (workshop, webinar, hackathon, etc.)
- Real-time results update
- Reset filters button
- Modal popup with event details

#### 5. **Gallery Lightbox**
- Click images to open full-screen lightbox
- Navigate between images (prev/next)
- Category-based filtering
- Close on ESC key or outside click
- Image caption display

#### 6. **Mobile Menu Toggle**
- Hamburger menu button on mobile
- Smooth menu animation
- Auto-close on link click
- Touch-friendly interface

#### 7. **FAQ Accordion**
- Click to expand/collapse questions
- Animated icon rotation
- Smooth height transitions
- Multiple FAQs can be open

#### 8. **Newsletter Subscription**
- Email input field
- Quick subscribe button
- Visual feedback on submission
- Available in footer on all pages

---

## Pages Guide

### 1. **Home (index.html)**
**Purpose**: Welcome and introduce the club

**Sections**:
- Header with sticky navigation
- Hero slider (3 slides)
- Featured event showcase
- Statistics section (4 stats)
- Call-to-action section
- Footer with newsletter

**Key Features**:
- Auto-rotating hero carousel
- Direct CTAs to join and view events
- Social media links

**Customization**:
- Edit `heroSlide` content in hero sections
- Update stats in `stats-grid` divs
- Change featured event details in `event-card`

### 2. **About (about.html)**
**Purpose**: Share mission, vision, and team

**Sections**:
- Mission, Vision, Values (3 cards)
- Timeline (2018-2025 journey)
- Team members (6 cards with bios)
- Footer

**Key Features**:
- Historical timeline
- Team member social links
- Responsive team grid

**Customization**:
- Update team member names and bios
- Add/remove timeline items
- Replace placeholder images with real photos

### 3. **Events (events.html)**
**Purpose**: Showcase and manage events

**Sections**:
- Page header
- Search and filter controls
- Events grid (8 events)
- Event detail modal
- Footer

**Key Features**:
- Real-time search
- Category filtering
- Click to view details
- Modal registration

**Customization**:
- Edit `eventsData` array in `app.js`
- Add/remove event categories
- Update event details (date, time, location)

### 4. **Members (members.html)**
**Purpose**: Attract and manage memberships

**Sections**:
- Benefits showcase (6 cards)
- Membership tiers (Basic, Premium, Pro)
- Signup form
- Footer

**Key Features**:
- Tier comparison
- Comprehensive form validation
- Multiple input types

**Customization**:
- Update pricing in tier cards
- Modify form fields
- Add membership benefits

### 5. **Resources (resources.html)**
**Purpose**: Share materials and projects

**Sections**:
- Learning resources (6 cards)
- Featured projects (6 projects)
- External resource links
- Footer

**Key Features**:
- Project tags showing technologies
- External link management
- Resource categorization

**Customization**:
- Add your projects with descriptions
- Update external links
- Add resource categories

### 6. **Gallery (gallery.html)**
**Purpose**: Showcase club activities

**Sections**:
- Filter buttons (5 categories)
- Image grid (9 images)
- Lightbox modal
- Footer

**Key Features**:
- Category filtering
- Lightbox viewing
- Image navigation

**Customization**:
- Edit `galleryData` array in `app.js`
- Add more images
- Create new categories

### 7. **Contact (contact.html)**
**Purpose**: Enable communication

**Sections**:
- Contact information (address, phone, email)
- Contact form with validation
- Google Map embed
- FAQ accordion (6 items)
- Footer

**Key Features**:
- Form validation
- FAQ toggle accordion
- Map integration
- Social media links

**Customization**:
- Update contact details
- Replace map coordinates
- Add/modify FAQ items

---

## Code Documentation

### CSS Architecture (`css/style.css`)

**Organization**:
1. Variables & Global Styles (CSS custom properties)
2. Typography
3. Buttons
4. Header & Navigation
5. Hero Section
6. Page Sections
7. Forms & Inputs
8. Gallery & Lightbox
9. Footer
10. Responsive Design (Media Queries)

**Color Variables**:
```css
:root {
    --primary-dark: #031A6B;
    --primary-mid: #033860;
    --primary-light: #087CA7;
    --secondary-dark: #004385;
    --secondary-light: #05B2DC;
    --text-dark: #333;
    --text-light: #666;
    --text-white: #fff;
    --bg-light: #f8f9fa;
}
```

**Key Classes**:
- `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-light`: Button styles
- `.container`: Max-width container
- `.header`: Sticky navigation
- `.hero-section`: Hero carousel
- `.event-card`: Event display
- `.form-group`: Form input styling
- `.gallery-item`: Gallery images
- `.modal`: Popup modals
- `.footer`: Footer styling

**Responsive Breakpoints**:
- Mobile: 480px and below
- Tablet: 768px and below
- Desktop: 769px and above

### JavaScript Architecture (`js/app.js`)

**Main Functions**:

```javascript
// Hero Slider
showSlide(n)           // Display specific slide
nextSlide()            // Show next slide
prevSlide()            // Show previous slide

// Navigation
// Menu toggle on mobile handled by event listeners

// Scroll to Top
// Auto-show/hide based on scroll position

// Events Page
displayEvents(filter)  // Display filtered events
showEventModal(event)  // Show event details
closeEventModal()      // Close modal
filterEvents()         // Setup filter listeners
resetEventFilters()    // Clear all filters

// Gallery
displayGallery(filter) // Display filtered gallery
openLightbox(item)     // Open full-screen view
closeLightbox()        // Close lightbox
nextImage()            // Navigate to next image
prevImage()            // Navigate to previous image
filterGallery(cat)     // Filter by category

// Forms
handleJoinSubmit(e)    // Process join form
validateJoinForm()     // Validate join form
handleContactSubmit(e) // Process contact form
validateContactForm()  // Validate contact form
displayFormErrors(e)   // Show validation errors

// FAQ
toggleFAQ(elem)        // Toggle FAQ accordion

// Newsletter
handleNewsletterSubmit(e) // Process newsletter signup
```

**Data Structures**:

```javascript
// Events Data
const eventsData = [
    {
        id: 1,
        title: "Event Name",
        category: "workshop",
        date: "Date String",
        time: "Time Range",
        location: "Location",
        image: "Image URL",
        description: "Description",
        attendees: 45,
        instructor: "Name"
    }
];

// Gallery Data
const galleryData = [
    {
        id: 1,
        src: "Image URL",
        alt: "Alt Text",
        category: "Category"
    }
];
```

### Event Listeners

- Window: `scroll` (show/hide scroll-to-top), `load` (initialize)
- Document: `keydown` (close modals on ESC, keyboard nav)
- Buttons: Click handlers for navigation and toggles
- Forms: Input listeners for validation error clearing
- Links: Smooth scroll for anchors

---

## Customization Guide

### Adding New Events

1. Open `js/app.js`
2. Find `eventsData` array
3. Add new event object:
```javascript
{
    id: 9,
    title: "Your Event Title",
    category: "workshop", // or webinar, hackathon, etc.
    date: "Month DD, YYYY",
    time: "HH:MM AM/PM - HH:MM AM/PM",
    location: "Location Name",
    image: "https://your-image-url.jpg",
    description: "Event description",
    attendees: 50,
    instructor: "Instructor Name"
}
```

### Adding Gallery Images

1. Open `js/app.js`
2. Find `galleryData` array
3. Add new image object:
```javascript
{
    id: 10,
    src: "https://your-image-url.jpg",
    alt: "Descriptive alt text",
    category: "workshop" // match your category
}
```

### Updating Team Members

1. Open `about.html`
2. Find the team member card section
3. Update or add new cards with:
```html
<div class="team-card">
    <img src="image-url" alt="Name, Title">
    <h4>Team Member Name</h4>
    <p class="role">Their Title</p>
    <p class="bio">Short biography...</p>
    <div class="team-social">
        <a href="linkedin-url" aria-label="LinkedIn">
            <i class="fab fa-linkedin"></i>
        </a>
    </div>
</div>
```

### Adding FAQ Items

1. Open `contact.html`
2. Find the `.faq-grid` section
3. Add new item:
```html
<div class="faq-item">
    <div class="faq-question" onclick="toggleFAQ(this)">
        <h4>Your Question?</h4>
        <i class="fas fa-chevron-down"></i>
    </div>
    <div class="faq-answer">
        <p>Your answer here</p>
    </div>
</div>
```

### Changing Colors

1. Open `css/style.css`
2. Modify CSS variables at the top:
```css
:root {
    --primary-dark: #YOUR_COLOR;
    --primary-light: #YOUR_COLOR;
    --secondary-light: #YOUR_COLOR;
    /* etc. */
}
```

### Updating Contact Information

1. Open `contact.html`
2. Find the contact info section
3. Update:
   - Address in `info-item`
   - Phone number in `href="tel:+1234567890"`
   - Email in `href="mailto:email@domain.com"`
   - Office hours in text

### Modifying Forms

1. Open `members.html` for join form or `contact.html` for contact form
2. Add/remove/modify form fields
3. Update validation in `js/app.js` in the `validateJoinForm()` or `validateContactForm()` function

---

## Deployment Instructions

### Option 1: Traditional Web Host (Recommended)

1. **Get a web host**
   - GoDaddy, Bluehost, HostGator, etc.
   - Ensure they support HTML/CSS/JavaScript

2. **Upload files**
   - Use FTP or file manager
   - Upload all files maintaining directory structure
   - Upload to `public_html` or `www` folder

3. **Configure domain**
   - Point domain to server IP
   - Wait for DNS propagation (24-48 hours)

4. **Add SSL Certificate**
   - Enable HTTPS (usually free with Let's Encrypt)
   - Update all HTTP links to HTTPS

### Option 2: GitHub Pages (Free)

1. **Create GitHub repository**
   - Go to github.com and create new repo
   - Name it `cisclub-website`

2. **Push code**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/cisclub-website.git
git push -u origin main
```

3. **Enable Pages**
   - Go to Settings > Pages
   - Select main branch
   - Site will be published at `username.github.io/cisclub-website`

### Option 3: Netlify (Free & Easy)

1. **Create Netlify account**
   - Go to netlify.com
   - Sign up with GitHub

2. **Deploy**
   - Click "New site from Git"
   - Select your GitHub repo
   - Deploy with one click

3. **Custom domain**
   - Go to Site Settings > Domain Management
   - Add your custom domain

### Option 4: Local Development

1. **Use Live Server (VS Code)**
   - Install Live Server extension
   - Right-click index.html
   - Click "Open with Live Server"
   - Site opens on `localhost:5500`

---

## Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | Latest | ✓ Fully Supported |
| Firefox | Latest | ✓ Fully Supported |
| Safari | Latest | ✓ Fully Supported |
| Edge | Latest | ✓ Fully Supported |
| Mobile Chrome | Latest | ✓ Fully Supported |
| Mobile Safari | Latest | ✓ Fully Supported |
| IE 11 | - | ⚠ Not Supported |

---

## Performance Tips

1. **Compress images**: Use TinyPNG before uploading
2. **Enable gzip compression**: Reduces file size by 70%
3. **Use CDN**: Faster global content delivery
4. **Cache headers**: Set proper expiration dates
5. **Minify CSS/JS**: Reduce file sizes (optional for this project)

---

## Maintenance & Updates

### Regular Tasks
- Monitor form submissions
- Update events monthly
- Refresh gallery quarterly
- Review broken links annually
- Update team member information as needed

### Security
- Keep software updated
- Use HTTPS always
- Validate all form inputs server-side
- Regular backups
- Monitor for suspicious activity

### Analytics
- Set up Google Analytics
- Track page views and user behavior
- Monitor conversion rates
- Analyze user demographics

---

## Troubleshooting

### Slider not working
- Check that HTML structure matches carousel classes
- Verify JavaScript is loaded

### Forms not validating
- Check browser console for errors
- Ensure input `name` attributes match validation code
- Check that form has correct `id`

### Gallery not filtering
- Verify `data-filter` attribute matches category names
- Check that `galleryData` items have matching categories

### Mobile menu not opening
- Check hamburger button has `.menu-toggle` class
- Ensure navigation has `.nav-menu` class
- Verify JavaScript event listener is attached

### Styling not applied
- Check that CSS file is linked correctly
- Clear browser cache (Ctrl+Shift+Delete)
- Check for CSS specificity issues
- Use browser DevTools to inspect styles

---

## Resources & References

- **HTML5 Semantic Elements**: https://developer.mozilla.org/en-US/docs/Glossary/Semantics#semantic_html
- **CSS Grid**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout
- **Font Awesome Icons**: https://fontawesome.com/icons
- **Google Fonts**: https://fonts.google.com
- **WCAG Accessibility Guidelines**: https://www.w3.org/WAI/WCAG21/quickref/
- **JavaScript DOM API**: https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model

---

## Support & Contact

For questions or issues:
1. Check the EVALUATION.md for known issues
2. Review SITEMAP.md for page structure
3. Check code comments for explanations
4. Test in different browsers
5. Check browser console for errors

---

**Website Version**: 1.0
**Last Updated**: December 6, 2025
**Status**: Production Ready
**License**: Open Source (MIT)

---

## Changelog

### Version 1.0 (December 6, 2025)
- ✓ Initial release
- ✓ 7 interconnected pages
- ✓ Responsive design
- ✓ Interactive features
- ✓ Form validation
- ✓ Accessibility compliance
- ✓ Complete documentation

---

**Thank you for using the CIS Club Website!**
