# Localists - Web Designer Marketplace

A pixel-perfect React application with Redux that replicates the Localists web designer marketplace interface for both desktop and mobile views.

## Features

- **Responsive Design**: Supports minimum 320px screen devices
- **Redux State Management**: Complete state management for filters, tabs, and data
- **Pixel-Perfect UI**: Matches the provided desktop and mobile designs exactly
- **Interactive Components**: Functional tabs, filters, and sorting
- **Professional Cards**: Detailed service provider listings

## Technologies Used

- React 18.2.0
- Redux Toolkit 1.9.7
- React-Redux 8.1.3
- CSS3 with responsive design
- Modern ES6+ JavaScript

## Color Scheme

- Primary Button Color: `#00AFE3`
- Filter Background: `#E3F6FC`
- Gradient Background: `linear-gradient(90deg, #8ED5EC 0%, #00AFE3 100%)`
- CTA Button Background: `#F74B00`
- Service Tags Background: `#AAC9D2`

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Top navigation with logo and user info
│   ├── Tabs.js            # Your matches / Replies tabs
│   ├── Filters.js         # Filter dropdowns and sorting
│   └── ProfessionalCard.js # Individual service provider cards
├── store/
│   └── index.js           # Redux store and slice configuration
├── styles/
│   └── App.css            # All styling with responsive breakpoints
├── App.js                 # Main application component
└── index.js               # Application entry point
```

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm start
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## Responsive Breakpoints

- **Desktop**: 1200px+ (default)
- **Tablet**: 768px - 1199px
- **Mobile Large**: 481px - 767px
- **Mobile Medium**: 321px - 480px
- **Mobile Small**: 320px (minimum supported)

## Redux State Structure

```javascript
{
  filters: {
    rating: 'All ratings',
    location: 'All locations', 
    responseTime: 'All response times'
  },
  sortBy: 'best match',
  activeTab: 'matches',
  professionals: [
    // Array of professional service providers
  ]
}
```

## Key Components

### Header
- Localists logo with tagline
- User profile section with avatar
- My requests link
- Login link

### Tabs
- "Your matches" (active by default)
- "Replies" tab
- Redux-powered state management

### Filters
- Rating dropdown filter
- Location dropdown filter
- Response time dropdown filter
- Sort by dropdown
- Live match count display

### Professional Cards
- Service provider image placeholder
- Company name and status indicator
- Distance and location info
- Service tags (Full website design, Banner design, New pages)
- Description text
- Star ratings
- View profile and quick response buttons
- Request reply functionality

## Mobile Optimizations

- Stack layout for cards on mobile
- Collapsible header elements
- Touch-friendly button sizing
- Optimized text sizing
- Responsive image handling
- Mobile-first CSS approach

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Notes

- Uses CSS Flexbox and Grid for layouts
- Implements CSS custom properties for theming
- Mobile-first responsive design approach
- Accessible HTML structure with proper semantic elements
- Performance optimized with React best practices

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (irreversible)

The application will open in your browser at [http://localhost:3000](http://localhost:3000).
