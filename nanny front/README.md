# Nanny Services - Responsive Website with Theme Switcher

A modern, responsive website for a nanny services platform with three color themes and full functionality.

## Features

- **3 Color Themes**: Red (default), Blue, and Green themes with localStorage persistence
- **Theme Switcher Widget**: Fixed widget in bottom-right corner for easy theme switching
- **Responsive Design**: Works on all devices (desktop, tablet, mobile)
- **Semantic HTML**: WordPress-ready markup with proper semantic tags
- **BEM Methodology**: All CSS classes follow BEM naming convention
- **Component-Based Architecture**: Modular CSS and JS structure
- **Full Functionality**:
  - User authentication (Login/Registration)
  - Nanny catalog with filtering and sorting
  - Favorites system with localStorage
  - Appointment booking
  - Form validation
  - Modal dialogs
  - Password visibility toggle

## Project Structure

```
NannyServices/
├── index.html              # Home page with hero section
├── nannies.html           # Nanny catalog page
├── favorites.html         # Favorites page
├── css/
│   ├── base/
│   │   ├── reset.css     # CSS reset
│   │   ├── variables.css # CSS variables for themes
│   │   └── typography.css # Typography styles
│   ├── components/       # Component styles (BEM)
│   │   ├── button.css
│   │   ├── card.css
│   │   ├── filter.css
│   │   ├── form.css
│   │   ├── header.css
│   │   ├── hero.css
│   │   ├── modal.css
│   │   └── theme-switcher.css
│   └── main.css          # Main CSS file with imports
├── js/
│   ├── components/       # JavaScript modules
│   │   ├── theme-switcher.js
│   │   ├── modal.js
│   │   ├── form-validation.js
│   │   ├── favorites.js
│   │   ├── filters.js
│   │   └── nannies-data.js
│   └── main.js           # Main application entry point
└── images/               # Images folder
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern CSS with CSS Variables, Flexbox, Grid
- **JavaScript (ES6+)**: Modular ES6 modules
- **No frameworks**: Pure vanilla JavaScript
- **No build tools**: Ready to use out of the box

## Color Themes

### Red Theme (Default)
- Primary: `#F03F3B`
- Light: `#FBE9E7`
- Dark: `#D32F2F`

### Blue Theme
- Primary: `#0957C3`
- Light: `#E3F2FD`
- Dark: `#01579B`

### Green Theme
- Primary: `#103931`
- Light: `#E8F5E9`
- Dark: `#0A2822`

## How to Run

1. **Using Python HTTP Server** (Recommended):
   ```bash
   python3 -m http.server 8000
   ```
   Then open http://localhost:8000 in your browser

2. **Using Node.js http-server**:
   ```bash
   npx http-server -p 8000
   ```

3. **Using PHP**:
   ```bash
   php -S localhost:8000
   ```

4. **Using VS Code Live Server Extension**:
   - Install "Live Server" extension
   - Right-click on index.html
   - Select "Open with Live Server"

## WordPress Integration

The project is designed to be easily integrated into WordPress:

### 1. Inline Backgrounds
All background images use inline styles for easy WordPress template integration:
```html
<div style="background-image: url('<?php echo get_template_directory_uri(); ?>/images/hero-bg.jpg');">
```

### 2. Semantic HTML
- Proper heading hierarchy (h1-h6)
- Semantic tags: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`
- ARIA attributes for accessibility

### 3. BEM Naming
All CSS classes follow BEM methodology:
- **Block**: `.card`
- **Element**: `.card__title`, `.card__avatar`
- **Modifier**: `.card--favorite`, `.button--primary`

### 4. Component Structure
CSS is organized by components, making it easy to:
- Copy components to WordPress theme
- Enqueue specific component styles
- Maintain and update individual components

## Functionality

### Theme Switcher
- Fixed widget in bottom-right corner
- Three theme options (red, blue, green)
- Saves selection to localStorage
- Smooth transition between themes

### Authentication
- Login modal with email/password validation
- Registration modal with name/email/password
- User info displayed in header when logged in
- Logout functionality

### Nanny Catalog
- Display 3 nannies per page
- "Load more" button for pagination
- Filtering options:
  - A to Z / Z to A
  - Price less/greater than 10$
  - Popular / Not popular
  - Show all

### Favorites
- Add/remove nannies to favorites
- Favorites count in header
- Favorites persist in localStorage
- Dedicated favorites page

### Appointment Booking
- Requires user to be logged in
- Form with address, phone, child's age
- Time picker for meeting time
- Optional email and comment fields
- Form validation

## BEM Examples

```css
/* Block */
.button { }

/* Element */
.button__icon { }

/* Modifier */
.button--primary { }
.button--outline { }

/* Complex example */
.card { }
.card__header { }
.card__title { }
.card__favorite { }
.card__favorite--active { }
.card--favorite { }
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is created for educational purposes.

## Author

Created for Vika's practice project
