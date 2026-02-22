# eav kivumu - Business Directory Website Specification

## 1. Project Overview

- **Project Name**: eav kivumu (ኢቭ ኪቩሙ)
- **Project Type**: Business Directory Website (Next.js)
- **Core Functionality**: A comprehensive business and trade directory featuring various categories including SOD, BDC, PWC, Animal Health, Accounting, O-Level, and AGR
- **Target Users**: Business owners, investors, students, and general public seeking trade and services information

## 2. UI/UX Specification

### Layout Structure

**Header**
- Fixed navigation bar
- Logo: "eav kivumu" with decorative elements
- Navigation links: Home, Categories, About, Contact
- Search bar for businesses

**Hero Section**
- Large hero with background pattern
- Main headline and subheadline
- Search functionality
- Call-to-action buttons

**Categories Section**
- Grid layout displaying all business categories
- Each category card with icon, name, and description
- Hover effects with smooth transitions

**Featured Businesses Section**
- Featured/premium business listings
- Card layout with business details
- Contact information and ratings

**Footer**
- Company information
- Quick links
- Social media links
- Copyright notice

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Visual Design

**Color Palette**
- Primary: #1a365d (Deep Navy Blue - Trust & Professionalism)
- Secondary: #c53030 (Rich Red - Energy & Trade)
- Accent: #d69e2e (Golden Amber - Prosperity)
- Background: #fffaf0 (Warm White)
- Text Primary: #2d3748 (Dark Gray)
- Text Secondary: #718096 (Medium Gray)
- Card Background: #ffffff
- Border: #e2e8f0

**Typography**
- Headings: "Playfair Display", serif (Elegant, traditional)
- Body: "Source Sans Pro", sans-serif (Clean, readable)
- Logo/Brand: "Cinzel Decorative", serif (Distinctive African feel)

**Spacing System**
- Base unit: 4px
- Section padding: 64px vertical
- Card padding: 24px
- Grid gap: 32px

**Visual Effects**
- Subtle box shadows on cards
- Smooth hover transitions (0.3s ease)
- Gradient overlays on hero
- Decorative geometric patterns
- Border radius: 12px for cards

### Components

**Navigation Bar**
- Sticky on scroll
- Mobile hamburger menu
- Active state indicators

**Category Cards**
- Icon representation
- Business count badge
- Hover scale effect
- Click to filter

**Business Cards**
- Business logo/avatar
- Business name and category
- Location and contact
- Rating stars
- Quick action buttons

**Search Component**
- Input field with icon
- Filter options
- Autocomplete suggestions

**Footer**
- Multi-column layout
- Newsletter signup
- Social media icons

## 3. Functionality Specification

### Core Features

1. **Homepage**
   - Hero section with search
   - Category showcase (SOD, BDC, PWC, Animal Health, Accounting, O-Level, AGR)
   - Featured businesses
   - Quick links

2. **Category Pages**
   - Filter businesses by category
   - Sort by name/rating
   - Pagination

3. **Business Listings**
   - Mock data for each category
   - Business details view
   - Contact information
   - Category badges

4. **Search Functionality**
   - Search by business name
   - Filter by category
   - Real-time filtering

### Categories to Include

1. **SOD** - Special Operations Division / Trade Services
2. **BDC** - Business Development Company
3. **PWC** - Professional Services (Audit, Consulting)
4. **Animal Health** - Veterinary Services, Animal Products
5. **Accounting** - Accounting Firms, Bookkeeping
6. **O-Level** - Secondary Education Resources
7. **AGR** - Agriculture (Farming, Agribusiness)

### User Interactions
- Click category to filter businesses
- Search businesses by name
- View business details
- Navigate between pages

### Data Handling
- Static mock data for all businesses
- Client-side filtering and search
- No backend required

## 4. Acceptance Criteria

1. ✅ Website loads without errors
2. ✅ All 7 categories are displayed and accessible
3. ✅ Search functionality works correctly
4. ✅ Responsive design works on mobile/tablet/desktop
5. ✅ Category filtering displays correct businesses
6. ✅ Navigation between pages works smoothly
7. ✅ Professional and polished appearance
8. ✅ Fast loading with Next.js optimizations

## 5. Technical Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: CSS Modules
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Playfair Display, Source Sans Pro, Cinzel Decorative)
- **No external UI libraries** - Custom components only
