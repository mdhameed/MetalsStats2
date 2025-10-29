# Precious Metals Dashboard

A lightweight Angular dashboard that displays real-time and historical pricing trends for Gold and Silver precious metals.

## Features

- **Real-time Prices**: Current Gold and Silver prices in USD
- **Historical Trends**: Daily (30 days), Weekly (12 weeks), and Monthly (12 months) price trends
- **Auto-refresh**: Automatically updates every 5 hours
- **Manual Refresh**: Manual refresh button for immediate updates
- **Color-coded Changes**: Green for price increases, red for decreases
- **Responsive Design**: Works on desktop and mobile devices
- **Error Handling**: Friendly error messages when API is unavailable

## Prerequisites

Before running this application, you need to install:

1. **Node.js** (includes npm)
   - Download from: https://nodejs.org/
   - Recommended: LTS version
   - Verify installation: `node --version` and `npm --version`

2. **Angular CLI**
   ```bash
   npm install -g @angular/cli
   ```

## Setup Instructions

### 1. Install Dependencies

Navigate to the project directory and install dependencies:

```bash
cd precious-metals-dashboard
npm install
```

### 2. Get API Key

1. Visit [MetalpriceAPI.com](https://metalpriceapi.com/)
2. Sign up for a free account
3. Get your API key from the dashboard

### 3. Configure API Key

Open `src/environments/environment.ts` and replace `YOUR_METALPRICEAPI_KEY_HERE` with your actual API key:

```typescript
export const environment = {
  production: false,
  apiKey: 'your-actual-api-key-here',
  apiUrl: 'https://api.metalpriceapi.com/v1'
};
```

### 4. Run the Application

Start the development server:

```bash
ng serve
```

Open your browser and navigate to `http://localhost:4200/`

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── dashboard/
│   │       ├── dashboard.component.ts
│   │       ├── dashboard.component.html
│   │       └── dashboard.component.css
│   ├── services/
│   │   └── metals.service.ts
│   └── app.component.ts
├── environments/
│   ├── environment.ts
│   └── environment.prod.ts
├── assets/
├── styles.css
├── index.html
└── main.ts
```

## API Information

This application uses the MetalpriceAPI.com service:

- **Free Tier**: 100 requests per month
- **Metals Supported**: Gold (XAU) and Silver (XAG)
- **Update Frequency**: Every 5 hours (well within free tier limits)
- **Data Format**: Real-time and historical pricing data

## Features Explained

### Current Prices
- Displays live Gold and Silver prices
- Updates automatically every 5 hours
- Shows last update timestamp

### Historical Trends
- **Daily**: Last 30 days of price data
- **Weekly**: Last 12 weeks of price data  
- **Monthly**: Last 12 months of price data
- Color-coded price changes (green/red)
- Percentage change calculations

### Error Handling
- Graceful handling of API failures
- User-friendly error messages
- No mock data - shows error state only
- Retry functionality

## Customization

### Adding More Metals
To add Platinum or Palladium:

1. Update the service to include new metal symbols
2. Add the metals to the dashboard component
3. Update the HTML template

### Changing Refresh Interval
Modify `REFRESH_INTERVAL_MS` in `dashboard.component.ts`:

```typescript
private readonly REFRESH_INTERVAL_MS = 2 * 60 * 60 * 1000; // 2 hours
```

### Styling
- Modify `dashboard.component.css` for component-specific styles
- Update `styles.css` for global styles
- Bootstrap classes are available for quick styling

## Production Build

To build for production:

```bash
ng build --configuration production
```

The build artifacts will be stored in the `dist/` directory.

## Troubleshooting

### Common Issues

1. **API Key Error (401)**
   - Verify your API key is correct
   - Check if the key is active in your MetalpriceAPI dashboard

2. **Rate Limit Error (429)**
   - The free tier allows 100 requests per month
   - Current setup uses ~2 requests per 5 hours (well within limits)

3. **Network Errors**
   - Check your internet connection
   - Verify MetalpriceAPI.com is accessible

4. **Build Errors**
   - Ensure all dependencies are installed: `npm install`
   - Check Node.js and Angular CLI versions

### Getting Help

- Check the browser console for detailed error messages
- Verify API key configuration
- Ensure all dependencies are properly installed

## Future Enhancements

Potential improvements for future versions:

- Chart.js integration for visual trend graphs
- Additional precious metals (Platinum, Palladium)
- Currency conversion options
- Price alerts and notifications
- Data export functionality
- Dark mode theme

## License

This project is for educational and personal use. Please respect the MetalpriceAPI.com terms of service.
