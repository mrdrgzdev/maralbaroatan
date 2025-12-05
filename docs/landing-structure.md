# Landing Page Structure

This document defines the canonical structure of the Maralba landing page (index-original.html). Each section has a stable identifier that should be used when referencing specific parts of the page.

## Section Reference

### 1. NAVIGATION
- id: `navigation`
- file: index-original.html
- selector: `nav#navigation`
- heading: "MARALBA"
- description: Top navigation bar with logo and links to Residences, Location, and Inquire.

---

### 2. HERO
- id: `hero`
- file: index-original.html
- selector: `section#hero`
- heading: (No text - video only)
- description: Full-screen background video showcasing the property exterior (autoplay, loop, muted). Video file: hero-video.mp4

---

### 3. ESSENCE
- id: `essence`
- file: index-original.html
- selector: `section#essence`
- heading: "Mar + Alba - Sea + Dawn"
- description: Brand story section explaining the meaning and philosophy behind Maralba with three feature highlights (Golden Hour Living, Ocean Horizons, Architectural Poetry). All elements are centered.

---
### 4. EARLY_BIRD
- id: `early-bird`
- file: index-original.html
- selector: `section#early-bird`
- heading: "Early Bird Benefits"
- description: Limited time offer section promoting pre-construction advantages and special pricing for early buyers.

---

### 5. GALLERY
- id: `gallery`
- file: index-original.html
- selector: `section#gallery`
- heading: (Visual Gallery - no text heading)
- description: Image gallery showcasing exterior architecture, interior spaces, and property views in a grid layout.

---

### 6. INTERIOR_PERSPECTIVES
- id: `interior-perspectives`
- file: index-original.html
- selector: `section#interior-perspectives`
- heading: "Wake to Ocean Views"
- description: Interior design showcase featuring master bedroom views and highlighting master retreat, indoor-outdoor living, and premium finishes.

---

### 7. RESIDENCES
- id: `residences`
- file: index-original.html
- selector: `section#residences`
- heading: "Two Bedroom Sanctuaries"
- description: Overview of residence features including thoughtful design, modern amenities list, and property specifications (2 bed, 2 bath, ocean peek views).

---

### 8. LOCATION
- id: `location`
- file: index-original.html
- selector: `section#location`
- heading: "Pristine Bay, Roatán"
- description: Location and setting information describing the Pristine Bay community with proximity highlights (5 min to Beach Club, 10 min to Golf Course).

---

### 9. CONTACT
- id: `contact`
- file: index-original.html
- selector: `section#contact`
- heading: "Wake to Blue Horizons"
- description: Contact form and information section for inquiries with form fields (name, email, phone, message) and contact details.

---

### 10. LEGAL
- id: `legal`
- file: index-original.html
- selector: `section#legal`
- heading: "Policies and Guidelines"
- description: Legal information section with links to Terms of Service, Disclaimer, and Privacy Policy documents hosted on Próspera website.

---

## Usage Guidelines

- Use the UPPER_SNAKE_CASE constants when referencing sections in code or documentation
- Use the kebab-case IDs when writing HTML selectors or anchor links
- All sections appear in the order listed above (top to bottom on the page)
- Each section element has an `id` attribute matching the kebab-case identifier shown above
