# Design Guidelines: Student Projects Showcase Website

## Design Approach

**Selected Approach**: Reference-Based with Educational Platform Adaptation
- Primary inspiration: Behance project showcases + Etsy product displays + educational warmth
- Feminine aesthetic with professional credibility
- Right-to-left (RTL) Arabic layout with graceful typography
- Emphasis on visual storytelling through student work

**Key Design Principles**:
1. Celebrate student creativity through generous visual space
2. Balance youthful energy with professional presentation
3. Create an encouraging, supportive atmosphere
4. Ensure easy navigation for both students and teachers

## Typography

**Font Families** (Google Fonts):
- Primary (Arabic): 'Tajawal' - clean, modern Arabic font
- Secondary (Arabic): 'Cairo' - for headings and emphasis
- English fallback: 'Poppins' for any English elements

**Hierarchy**:
- Hero Headings: 3xl to 5xl (48-64px), font-weight 700
- Section Headings: 2xl to 3xl (32-48px), font-weight 600
- Card Titles: xl (24px), font-weight 600
- Body Text: base to lg (16-18px), font-weight 400
- Captions/Meta: sm (14px), font-weight 400

## Layout System

**Spacing Units** (Tailwind): Consistent use of 4, 6, 8, 12, 16, 20, 24 units
- Component padding: p-6 to p-8
- Section spacing: py-16 to py-24 (desktop), py-12 (mobile)
- Card gaps: gap-6 to gap-8
- Container max-width: max-w-7xl with px-4 to px-8

**Grid System**:
- Projects Grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`
- Image Gallery: `grid-cols-2 md:grid-cols-3 gap-4`
- Contact Layout: `md:grid-cols-2` (form + info)

## Core Components

### Navigation
- Top navigation bar with RTL alignment
- Sticky header with soft shadow on scroll
- Logo/site name on right, menu items on left
- Mobile: Hamburger menu with smooth slide-in drawer
- Links: Home | المشاريع | تواصلي معنا
- Teacher access link subtle in footer

### Hero Section (Home Page)
**Layout**: Full-width section, 70vh height
- Split layout: 40% inspiring message + 60% feature image/collage
- Headline + supportive subtext + primary CTA button
- Background: Soft gradient or gentle pattern overlay
- Image: Collage of student project highlights or inspiring illustration

### Project Cards
- Aspect ratio: 4:3 for cover images with object-fit cover
- Hover effect: Gentle lift (translateY -2px) + soft shadow expansion
- Card structure:
  - Cover image with subtle gradient overlay at bottom
  - Title overlay at bottom of image (white text, blurred dark background)
  - Student name + grade below image
  - Rounded corners (rounded-xl)
- Padding: p-0 for image, p-4 for text content

### Project Detail Page
**Layout Structure**:
1. Hero: Large cover image (60vh) with project title overlay
2. Project Info Section: Student name, grade, contact, description in well-spaced layout
3. Image Gallery: 2-3 column grid with lightbox functionality
4. Video Section: Embedded videos with 16:9 aspect ratio, max 2 videos
5. Back to Projects button prominently placed

### Contact Page
**Layout**: 2-column on desktop, stacked on mobile
- Left: Motivational text in decorative card with icons
- Right: Contact information with teacher name, role, subtle avatar/icon
- Full-width call-to-action section at bottom
- Decorative elements: Subtle floral or geometric patterns

### Teacher Admin Panel
- Clean, functional design (less decorative)
- Clear form layout with labeled sections
- File upload areas with drag-drop visual indicators
- Project list: Cards with thumbnail + delete button
- Color scheme: Slightly more professional (less pink, more neutral)

## Component Library

### Buttons
**Primary CTA**:
- Rounded-full or rounded-lg
- Generous padding: px-8 py-3
- When on images: backdrop-blur-md with semi-transparent white/light background
- Hover: Slight scale (scale-105) + shadow increase

**Secondary/Ghost**:
- Border style with transparent background
- Same padding as primary
- Hover: Background fill transition

### Cards
- Border: None or subtle 1px
- Shadow: Medium shadow (shadow-md), increases on hover (shadow-xl)
- Rounded corners: rounded-xl
- Background: White/cream with optional gradient

### Forms (Teacher Panel)
- Input fields: Full-width, rounded-lg, border with focus ring
- Labels: Above inputs, font-weight 500
- File inputs: Custom styled with upload icon and text
- Spacing: mb-4 between fields
- Submit button: Full-width on mobile, auto on desktop

### Image Galleries
- Grid with consistent gaps
- Lightbox overlay: Dark backdrop (bg-black/90)
- Navigation arrows: Circular buttons with blur background
- Close button: Top-right, clearly visible

### Videos
- Aspect ratio container (aspect-w-16 aspect-h-9)
- Rounded corners matching design system
- Controls visible, custom play button overlay

## Visual Elements

### Images
**Hero Image (Home)**:
- Description: Warm, inviting collage of student projects - cookies, crafts, artwork arranged in magazine style
- Placement: Right side of hero (60% width) on desktop, full-width on mobile
- Treatment: Soft vignette edges, optional subtle overlay

**Project Covers**:
- High-quality student project photos
- Consistent aspect ratio (4:3) enforced via object-fit
- Optional: Subtle gradient overlay for text legibility

**Gallery Images**:
- Student project detail photos
- Maintain original aspect ratios in grid
- Lightbox for full-size viewing

**Decorative Elements**:
- Subtle floral or geometric patterns in page corners
- Soft background shapes (circles, curves) in pastel tones
- Icon illustrations for features (not photos)

### Decorative Accents
- Soft corner decorations on main sections
- Gentle divider lines between sections
- Subtle background patterns (very light opacity)
- Icon set: Feminine, rounded style (Heroicons or similar)

## Page-Specific Guidelines

### Home Page (index.html)
**Sections** (5-6 total):
1. Hero: Welcome message + featured visual
2. About: Brief story about the platform (2-column: text + image)
3. Featured Projects: 3-4 highlighted student projects in grid
4. Success Story: Single featured student with quote/testimonial
5. How It Works: 3-step process with icons
6. CTA: Encourage submissions with contact info

### Projects Gallery (projects.html)
- Page title with inspiring subtitle
- Filter/search bar (future enhancement, include space for it)
- Responsive grid: 1 col mobile, 2 col tablet, 3 col desktop
- Load more or pagination (if many projects)

### Contact Page (contact.html)
- Motivational Arabic text (provided) in decorative feature box
- Teacher contact card with name, title, optional photo placeholder
- Icons for WhatsApp/phone contact methods
- Encouraging call-to-action at bottom

### Teacher Panel (teacher.html)
- Login screen: Centered card with password input
- Admin view: Side-by-side layout (form left, project list right on desktop)
- Clear section headings
- Success/error messages with appropriate styling

## Responsive Behavior

**Breakpoints**:
- Mobile: < 768px (base styles)
- Tablet: 768px (md:)
- Desktop: 1024px (lg:)

**Mobile Adaptations**:
- Hero: Stack text over image, reduce height to 50vh
- Grids: Single column throughout
- Navigation: Hamburger menu
- Text sizes: Reduce by 1 step (3xl → 2xl, etc.)
- Padding: Reduce section padding (py-12 instead of py-20)

**RTL Considerations**:
- All text alignment right-aligned
- Navigation flows right-to-left
- Card layouts mirror appropriately
- Icons/decorations flipped horizontally where appropriate

## Accessibility
- ARIA labels in Arabic for all interactive elements
- Sufficient color contrast (WCAG AA minimum)
- Keyboard navigation for all interactive components
- Focus states clearly visible (ring-2 ring-offset-2)
- Alt text in Arabic for all images
- Semantic HTML structure (header, nav, main, footer, article)