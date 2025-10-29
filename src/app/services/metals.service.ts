import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface MetalPrice {
  metal: string;
  price: number;
  change?: number;
  changePercent?: number;
  timestamp: Date;
}

export interface HistoricalPrice {
  date: string;
  price: number;
}

@Injectable({
  providedIn: 'root'
})
export class MetalsService {
  private currentPricesSubject = new BehaviorSubject<MetalPrice[]>([]);
  public currentPrices$ = this.currentPricesSubject.asObservable();

  constructor(private http: HttpClient) {}

  /**
   * Get current prices for Gold (XAU) and Silver (XAG)
   */
  getCurrentPrices(): Observable<MetalPrice[]> {
    // MetalpriceAPI latest endpoint. With base=USD and currencies=XAU,XAG, the API returns
    // rates as units of metal per 1 USD. Convert to USD per 1 unit of metal by inverting.
    const url = `${environment.apiUrl}/latest?api_key=${environment.apiKey}&base=USD&currencies=XAU,XAG`;

    return this.http.get<any>(url).pipe(
      map(response => {
        const rateXauPerUsd = response?.rates?.XAU;
        const rateXagPerUsd = response?.rates?.XAG;

        const usdPerXau = rateXauPerUsd ? (1 / rateXauPerUsd) : NaN;
        const usdPerXag = rateXagPerUsd ? (1 / rateXagPerUsd) : NaN;

        const prices: MetalPrice[] = [
          {
            metal: 'Gold',
            price: usdPerXau,
            timestamp: new Date()
          },
          {
            metal: 'Silver',
            price: usdPerXag,
            timestamp: new Date()
          }
        ];
        this.currentPricesSubject.next(prices);
        return prices;
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Get historical prices for a specific metal
   */
  getHistoricalPrices(metal: string, startDate: string, endDate: string): Observable<HistoricalPrice[]> {
    const symbol = metal === 'Gold' ? 'XAU' : 'XAG';
    // MetalpriceAPI uses the timeframe endpoint for historical ranges
    const url = `${environment.apiUrl}/timeframe?api_key=${environment.apiKey}&base=USD&currencies=${symbol}&start_date=${startDate}&end_date=${endDate}`;

    return this.http.get<any>(url).pipe(
      map(response => {
        const historicalData: HistoricalPrice[] = [];
        const rates = response?.rates ?? {};

        for (const date in rates) {
          if (Object.prototype.hasOwnProperty.call(rates, date)) {
            const rateMetalPerUsd = rates[date]?.[symbol];
            const usdPerMetal = rateMetalPerUsd ? (1 / rateMetalPerUsd) : NaN;
            historicalData.push({
              date: date,
              price: usdPerMetal
            });
          }
        }

        return historicalData.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Get daily prices for the last 30 days
   */
  getDailyPrices(metal: string): Observable<HistoricalPrice[]> {
    const endDate = new Date();
    const startDate = new Date();
    // Limit to last 15 days to fit free plan constraints
    startDate.setDate(startDate.getDate() - 15);
    
    return this.getHistoricalPrices(metal, this.formatDate(startDate), this.formatDate(endDate));
  }

  /**
   * Get weekly prices for the last 12 weeks
   */
  getWeeklyPrices(metal: string): Observable<HistoricalPrice[]> {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 84); // 12 weeks
    
    return this.getHistoricalPrices(metal, this.formatDate(startDate), this.formatDate(endDate));
  }

  /**
   * Get monthly prices for the last 12 months
   */
  getMonthlyPrices(metal: string): Observable<HistoricalPrice[]> {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - 12);
    
    return this.getHistoricalPrices(metal, this.formatDate(startDate), this.formatDate(endDate));
  }

  /**
   * Calculate price change percentage
   */
  calculatePriceChange(currentPrice: number, previousPrice: number): { change: number; changePercent: number } {
    const change = currentPrice - previousPrice;
    const changePercent = previousPrice !== 0 ? (change / previousPrice) * 100 : 0;
    
    return { change, changePercent };
  }

  /**
   * Format date to YYYY-MM-DD format
   */
  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  /**
   * Handle HTTP errors
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred!';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      switch (error.status) {
        case 401:
          errorMessage = 'Invalid API key. Please check your configuration.';
          break;
        case 403:
          errorMessage = 'API access forbidden. Please check your subscription.';
          break;
        case 429:
          errorMessage = 'API rate limit exceeded. Please try again later.';
          break;
        case 500:
          errorMessage = 'Server error. Please try again later.';
          break;
        default:
          errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
      }
    }
    
    console.error('MetalsService Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
