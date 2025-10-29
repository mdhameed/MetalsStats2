# Angular Precious Metals Dashboard

## Project Setup

1. **Initialize Angular Project**

- Create new Angular 17+ project with standalone components
- Install Bootstrap for styling
- Configure `angular.json` to include Bootstrap CSS

2. **Project Structure**

- Create a `metals.service.ts` to handle API calls
- Create a `dashboard.component.ts` for the main UI
- Set up proper environment configuration for API key

## API Integration

**API Choice**: Use MetalpriceAPI.com (free tier available)

- Provides real-time precious metals rates
- Supports historical data for trends
- Gold (XAU) and Silver (XAG) symbols
- Free tier includes sufficient requests for 5-hour refresh cycle

## Core Features

1. **Service Layer** (`metals.service.ts`)

- Implement `getCurrentPrices()` method
- Implement `getHistoricalPrices()` for daily/weekly/monthly trends
- Add proper error handling with RxJS catchError
- Use environment variables for API key

2. **Dashboard Component** (`dashboard.component.ts`)

- Display current prices for Gold and Silver
- Show price trends (daily, weekly, monthly) in simple tables
- Color-code price changes (green for increase, red for decrease)
- Auto-refresh every 5 hours using setInterval
- Manual refresh button
- Loading states while fetching data
- Error message display on API failure

3. **Styling**

- Use Bootstrap grid for responsive layout
- Bootstrap cards for metal price displays
- Bootstrap table for trends
- Bootstrap alerts for error messages
- Simple color indicators for price changes

## Technical Implementation Details

**Files to Create**:

- `src/app/services/metals.service.ts` - API service
- `src/app/components/dashboard/dashboard.component.ts` - Main component
- `src/app/components/dashboard/dashboard.component.html` - Template
- `src/app/components/dashboard/dashboard.component.css` - Styles
- `src/environments/environment.ts` - Environment config with API key
- `README.md` - Setup instructions

**Key Dependencies**:

- Angular 17+ with standalone components
- Bootstrap 5
- HttpClient for API calls
- RxJS for reactive programming

## Error Handling

- Display friendly messages like "Unable to fetch prices. Please try again later."
- No mock data - show error state only
- Retry button available in error state
- Console logging for debugging

## Future Enhancements (Not Implemented Now)

- Chart.js integration for visual trends
- Additional metals (Platinum, Palladium)
- Currency conversion
- Historical data export
- Price alerts/notifications