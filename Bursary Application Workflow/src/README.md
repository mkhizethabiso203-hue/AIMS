# AIMS - ASSET Integrated Management System

A comprehensive bursary management platform built with vanilla HTML, CSS, and JavaScript.

## Overview

AIMS is a complete web application for managing bursary applications, featuring:
- 16 different screens/pages
- Multi-step application form
- Role-based dashboards (Applicant, Admin, Donor)
- Application review system
- Analytics and reporting
- Training hub
- Settings and audit logs
- Responsive design

## Technology Stack

- **HTML5** - Markup structure
- **CSS3** - Custom styling
- **Vanilla JavaScript** - Application logic and state management
- **Tailwind CSS** (CDN) - Utility-first CSS framework
- **Lucide Icons** (CDN) - Beautiful icon library

## File Structure

```
/
├── index.html              # Main HTML entry point
├── css/
│   └── styles.css         # Custom CSS styles
└── js/
    ├── app.js             # Main router and initialization
    ├── state.js           # Global state management
    ├── utils.js           # Utility functions
    ├── components.js      # Reusable components
    └── pages/
        ├── landing.js           # Landing page
        ├── login.js             # Login page
        ├── application-form.js  # Multi-step application form
        ├── applicant-dashboard.js
        ├── admin-dashboard.js
        ├── donor-dashboard.js
        ├── application-review.js
        ├── analytics.js
        ├── training.js
        ├── settings.js
        ├── audit-logs.js
        └── thank-you.js
```

## Features

### 1. Landing Page
- Hero section with call-to-action
- Feature highlights
- Statistics display
- Responsive navigation

### 2. Authentication
- Login system with role-based routing
- Demo accounts for testing:
  - `applicant@aims.co.za` - Applicant role
  - `admin@aims.co.za` - Admin role
  - `donor@aims.co.za` - Donor role

### 3. Application Form (5 Steps)
- Personal Information
- Academic Information
- Financial Information
- Document Upload
- Review and Submit

### 4. Role-Based Dashboards

**Applicant Dashboard:**
- View submitted applications
- Track application status
- Quick actions for new applications
- Access to training hub

**Admin Dashboard:**
- Review pending applications
- Application statistics
- System management
- Access to analytics and audit logs

**Donor Dashboard:**
- Impact metrics
- Funded student overview
- Contribution tracking
- Success stories

### 5. Additional Features
- Analytics Dashboard with comprehensive metrics
- Training Hub with course catalog
- Settings for profile and preferences
- Audit Logs for system activity tracking
- Thank You/About page

## State Management

The application uses a global `AppState` object for state management:

```javascript
AppState = {
  user: null,              // Current logged-in user
  currentApplication: {},  // Form data for multi-step application
  applications: [],        // All applications in the system
  // Methods for state manipulation
  login(), logout(), updateApplication(), etc.
}
```

State is persisted to localStorage for data persistence across sessions.

## Routing

Hash-based routing using `window.location.hash`:
- `#landing` - Landing page
- `#login` - Login page
- `#application` - Application form
- `#applicant-dashboard` - Applicant dashboard
- `#admin-dashboard` - Admin dashboard
- `#donor-dashboard` - Donor dashboard
- `#application-review-{id}` - Review specific application
- `#analytics` - Analytics dashboard
- `#training` - Training hub
- `#settings` - Settings page
- `#audit-logs` - Audit logs
- `#about` - Thank you/about page

## How to Run

1. **Simple HTTP Server:**
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Python 2
   python -m SimpleHTTPServer 8000
   
   # Using Node.js (install http-server globally)
   npx http-server -p 8000
   ```

2. **Open in browser:**
   Navigate to `http://localhost:8000`

3. **Or use Live Server:**
   - Install Live Server extension in VS Code
   - Right-click `index.html` and select "Open with Live Server"

## Demo Accounts

Use these credentials to test different user roles:

| Email | Role | Password |
|-------|------|----------|
| applicant@aims.co.za | Applicant | any |
| admin@aims.co.za | Admin | any |
| donor@aims.co.za | Donor | any |

(Password validation is mocked in this demo)

## Key Functions

### Navigation
```javascript
navigate(page)  // Navigate to a page
```

### Notifications
```javascript
showToast(message, type)  // Show toast notification
// Types: 'success', 'error', 'info'
```

### Utilities
```javascript
formatDate(dateString)     // Format dates
formatCurrency(amount)     // Format currency
validateEmail(email)       // Validate email
validateIdNumber(id)       // Validate SA ID number
```

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

Requires modern browser with ES6 support.

## Customization

### Styling
Edit `/css/styles.css` to customize:
- Colors and themes
- Component styles
- Responsive breakpoints

### Mock Data
Edit `/js/state.js` to modify:
- Initial applications
- User roles
- Sample data

### Routes
Edit `/js/app.js` to add new pages or modify routing.

## Security Notes

⚠️ **Important:** This is a demo/prototype application with:
- Mock authentication (no real password validation)
- Client-side only state management
- No backend API integration
- LocalStorage for data persistence

For production use:
- Implement proper backend authentication
- Use secure API endpoints
- Add proper authorization and validation
- Implement HTTPS
- Add CSRF protection
- Follow POPIA compliance requirements

## Development

To add a new page:

1. Create a new file in `/js/pages/`
2. Export `render{PageName}()` and `init{PageName}()` functions
3. Add route to `/js/app.js` routes object
4. Add navigation links where needed

## Credits

- **System:** ASSET Integrated Management System (AIMS)
- **Powered by:** Tomorrow Engineering Technology (T@E²)
- **Icons:** Lucide Icons
- **CSS Framework:** Tailwind CSS

## License

© 2025 ASSET. All rights reserved.
