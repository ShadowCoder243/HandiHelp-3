# HederaSoutien - Design Guidelines

## Design Approach

**System-Based with Humanitarian Character**: This platform combines Material Design principles for accessibility with a warm, trust-building aesthetic appropriate for a social support application. The design must convey professionalism, transparency, and compassion while maintaining excellent usability for users with diverse accessibility needs.

## Core Design Principles

1. **Trust & Transparency**: Visual elements emphasize blockchain verification and donation tracking
2. **Dual-User Experience**: Clear visual distinction between handicapped user and partner interfaces
3. **Accessibility-First**: All interactions must work with assistive technologies
4. **Emotional Warmth**: Despite technical features, maintain a supportive, human-centered feel

## Typography

**Font Families** (via Google Fonts CDN):
- Primary: Inter (400, 500, 600, 700) - Clean, highly legible, excellent for accessibility
- Accent: Poppins (600, 700) - Headlines and CTAs for visual impact

**Hierarchy**:
- Hero Headlines: text-5xl md:text-6xl font-bold (Poppins)
- Section Headers: text-3xl md:text-4xl font-semibold (Poppins)
- Card Titles: text-xl font-semibold (Inter)
- Body Text: text-base leading-relaxed (Inter)
- Small Text: text-sm (Inter)
- Button Text: text-base font-medium (Inter)

## Layout System

**Spacing Scale**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Component padding: p-4 to p-8
- Section spacing: py-12 md:py-20
- Card gaps: gap-6 md:gap-8
- Button padding: px-6 py-3

**Container Strategy**:
- Max-width: max-w-7xl mx-auto px-4
- Dashboard grids: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Cards: Consistent rounded-xl with shadow-lg

## Color System (From Specification)

**Primary Palette**:
- Primary Blue: #2563eb (Trust, technology, blockchain)
- Primary Green: #10b981 (Success, donation completion)
- Primary Purple: #8b5cf6 (NFT badges, premium features)

**Status Colors**:
- Success: #22c55e
- Warning: #f59e0b
- Error: #ef4444
- Info: #3b82f6

**Urgency Indicators** (Critical for Need Cards):
- Low: #10b981 (green badge, subtle)
- Medium: #f59e0b (amber badge, moderate)
- High: #f97316 (orange badge, prominent)
- Critical: #ef4444 (red badge with pulse animation)

**Backgrounds**:
- Primary: White/Neutral-50
- Secondary: Neutral-100
- Cards: White with shadow
- Sidebar: Neutral-800 for dashboards

## Component Library

### Navigation
- **Top Bar**: Fixed header with logo, navigation links, user avatar/login
- **Accessibility Toolbar**: Floating bar with A+/A-, contrast toggle, screen reader button (always visible)
- **Mobile Menu**: Slide-in drawer with smooth transition

### Home Page Components
- **Hero Section**: Full-width with background gradient (blue-to-purple), centered content, dual CTAs with distinct colors (blue for handicapped, purple for partner)
- **Statistics Cards**: 3-column grid, large numbers (text-4xl), icon + metric + label, animated count-up on scroll
- **Feature Cards**: Icon-title-description pattern with hover lift effect
- **Testimonials**: Card-based with user avatar, quote, verification badge icon

### Authentication Pages
- **Login Forms**: Centered card (max-w-md), generous padding (p-8), clear field labels, primary button full-width
- **Visual Differentiation**: Handicapped login uses blue accent, Partner login uses purple accent
- **Remember Me**: Checkbox with accessible label
- **Links**: Text-sm with underline hover state

### Dashboard Layouts
- **Sidebar Navigation**: Fixed left sidebar (w-64) with icons + labels, active state with primary color background
- **Main Content**: Scrollable area with generous padding (p-6 md:p-8)
- **Card Grids**: Responsive grid with consistent card heights

### Need Cards (Critical Component)
- **Structure**: Image placeholder top (aspect-video), content area with title, description truncated, progress bar
- **Progress Bar**: Full-width, rounded-full, animated fill, shows percentage
- **Urgency Badge**: Absolute positioned top-right, rounded-full px-3 py-1, with corresponding color
- **Actions**: Button group at bottom (Handicapped: Edit/Delete, Partner: Support/Save)
- **Hover State**: Subtle shadow increase, transform scale-105

### NFT Badges
- **Display**: Hexagonal or circular container with colored border indicating rarity
- **Rarity Levels**: 
  - Common: Silver border
  - Rare: Gold border
  - Epic: Purple gradient border
  - Legendary: Rainbow gradient border with glow
- **Grid Layout**: Masonry or equal-height grid, gap-4
- **Tooltip**: Shows details on hover (name, date acquired, attributes)

### Transaction Items
- **List Format**: Flex row with icon left, details center, amount right
- **Icons**: Color-coded by type (donation: green, receipt: blue, transfer: purple)
- **Status Indicator**: Small badge or dot (pending: yellow, success: green, failed: red)
- **Link**: "View on HashScan" in text-sm with external icon

### Forms
- **Input Fields**: Rounded-lg border, p-3, focus ring with primary color
- **Labels**: font-medium mb-2, required asterisk in error color
- **Validation**: Error messages in text-sm text-red-600 below field
- **File Upload**: Dashed border drag-and-drop zone with icon

## Accessibility Features

**Toolbar Implementation**:
- Persistent button group in top-right or bottom-right
- Font Size: A- and A+ buttons adjust root font-size (14px to 20px range)
- High Contrast Mode: Toggle switches to high-contrast CSS (black text, white backgrounds, thick borders)
- Screen Reader: Activate button with speaker icon (visual indicator when active)

**Visual Indicators**:
- Focus states: 2px ring with primary color offset
- Skip links: "Skip to main content" for keyboard navigation
- ARIA labels on all interactive elements
- Color is never the only indicator (use icons + text)

## Responsive Behavior

**Breakpoints**:
- Mobile: < 768px - Single column, stacked cards, hamburger menu
- Tablet: 768px-1024px - 2-column grids, visible sidebar
- Desktop: > 1024px - 3-column grids, full layout

**Mobile Optimizations**:
- Larger touch targets (min 44x44px)
- Bottom navigation for dashboards
- Swipe gestures for card actions
- Collapsible sections for long content

## Images

**Hero Section**: Use a warm, inclusive image showing diverse people collaborating or receiving support. Overlay with gradient (from primary blue at 80% opacity to transparent) to ensure text readability. Image should convey community and empowerment.

**Testimonial Avatars**: Circular placeholder images (96x96px) with colored ring matching user type.

**NFT Badge Graphics**: Use simple, recognizable icons representing achievement categories (e.g., heart for donations, handshake for partnerships, star for milestones). SVG format preferred.

**Need Card Images**: Placeholder images showing relevant content (medical equipment, housing, mobility aids). Aspect ratio 16:9, with subtle overlay darkening for text readability.

## Special UI Patterns

**Dual CTA Pattern** (Home Page):
- Side-by-side buttons with equal visual weight
- Left button: Blue background for "Je suis une personne handicapée"
- Right button: Purple background for "Je suis un partenaire"
- Both use white text, rounded-lg, px-8 py-4, shadow-lg, transform hover:scale-105

**Progress Indicators**:
- Donation progress: Animated bar with percentage label
- Multi-step forms: Numbered steps with connecting lines
- Loading states: Skeleton screens matching final content layout

**Empty States**:
- Centered icon + message + action button
- Friendly, encouraging copy
- Suggest next action clearly

**Notification System**:
- Toast messages slide from top-right
- Color-coded by type (success/error/info)
- Auto-dismiss after 5 seconds with progress indicator
- Closeable with X button

This design creates a professional, accessible, and emotionally intelligent platform that serves vulnerable users with dignity while maintaining technical sophistication for blockchain integration.