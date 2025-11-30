# 🌍 World Time Converter

A beautiful, real-time timezone converter that makes it easy to compare times across different timezones.

## Features

- **Real-time Updates** - Clock updates every second automatically
- **Easy Timezone Search** - Search boxes to quickly find any timezone
- **Timezone Offsets** - Shows GMT offsets (e.g., GMT+5) for easy identification
- **Quick Access Buttons** - Popular cities for one-click selection
- **Responsive Design** - Works great on desktop and mobile
- **Modern UI** - Clean gradient design with card-based layout

## How to Use

1. Open `index.html` in your browser
2. Use the search boxes to find timezones by typing city or region names
3. Or click the quick-access buttons for popular cities
4. Times update automatically in real-time

## Files

- `index.html` - Main HTML structure with search inputs and timezone selectors
- `script.js` - JavaScript for timezone logic, search filtering, and real-time updates
- `style.css` - Modern styling with gradient background and responsive layout

## Session History

### Initial Request
- Improve visual appearance of the timezone converter
- Make it easier to find timezones

### Improvements Made
1. Added search/filter functionality for both timezone dropdowns
2. Display timezone offsets (GMT+X) alongside timezone names
3. Added quick-access buttons for popular cities (NYC, London, Tokyo, LA, Paris, Sydney)
4. Implemented real-time clock updates (refreshes every second)
5. Redesigned UI with:
   - Modern gradient background (purple theme)
   - Card-based layout for better organization
   - Improved typography and spacing
   - Responsive design for mobile devices
   - Side-by-side comparison view with visual arrow
6. Removed manual "Convert" button - now updates automatically on selection change
7. Enhanced time display format to include day, date, and full timestamp

## Browser Compatibility

Works in all modern browsers that support:
- `Intl.supportedValuesOf("timeZone")`
- ES6 JavaScript features
