# Portfolio Website

## Overview

This is a modern, responsive personal portfolio website built with vanilla HTML, CSS, and JavaScript. The site showcases professional skills, projects, achievements, and provides a way for visitors to connect. It features a clean, modern design with smooth animations, mobile-responsive navigation, and interactive elements like modals for viewing certifications.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Pure HTML/CSS/JavaScript**: No frameworks used, keeping the codebase lightweight and fast-loading
- **Component-based CSS**: Uses CSS custom properties (CSS variables) for consistent theming and easy maintenance
- **Class-based JavaScript**: Organized with a main `PortfolioApp` class that handles all functionality
- **Mobile-first responsive design**: Uses CSS Grid and Flexbox for layout with mobile hamburger navigation

### Design System
- **CSS Custom Properties**: Comprehensive design token system with colors, typography, and spacing variables
- **Color scheme**: Dark theme with primary (indigo), secondary (cyan), and accent (amber) colors
- **Typography**: Inter font family with defined size scale from xs to 5xl
- **Spacing system**: Consistent spacing scale using rem units

### JavaScript Architecture
- **Intersection Observer API**: Used for scroll-triggered animations and element visibility detection
- **Event delegation**: Efficient event handling with throttled scroll events
- **Animation management**: Controls for counters, progress bars, and scroll animations
- **Modal system**: Built-in modal functionality for displaying content overlays

### Navigation System
- **Smooth scrolling**: JavaScript-powered navigation between sections
- **Mobile hamburger menu**: Responsive navigation that collapses on mobile devices
- **Active state management**: Dynamic highlighting of current section in navigation

### Performance Optimizations
- **Throttled scroll events**: Prevents excessive scroll event firing
- **Intersection Observer**: Efficient way to handle scroll-based animations
- **CSS-only animations**: Leverages CSS transitions and transforms for smooth performance

## External Dependencies

### Fonts
- **Google Fonts**: Inter font family for typography
- **Font Awesome 6.4.0**: Icon library for social media and UI icons
- **Devicon**: Developer technology icons for skills display

### CDN Resources
- All external dependencies are loaded via CDN for faster delivery and reduced hosting requirements
- No JavaScript frameworks or libraries - uses vanilla web technologies only

### Browser APIs
- **Intersection Observer API**: For scroll-triggered animations
- **CSS Custom Properties**: For theming and design consistency
- **CSS Grid and Flexbox**: For responsive layouts
