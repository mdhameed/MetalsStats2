import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MetalsService, MetalPrice, HistoricalPrice } from '../../services/metals.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {
  currentPrices: MetalPrice[] = [];
  dailyPrices: { [key: string]: HistoricalPrice[] } = {};
  weeklyPrices: { [key: string]: HistoricalPrice[] } = {};
  monthlyPrices: { [key: string]: HistoricalPrice[] } = {};
  
  loading = false;
  errorMessage: string | null = null;
  lastUpdated: Date | null = null;
  
  private refreshInterval: any;
  private readonly REFRESH_INTERVAL_MS = 5 * 60 * 60 * 1000; // 5 hours

  constructor(private metalsService: MetalsService) {}

  ngOnInit(): void {
    this.loadAllData();
    this.startAutoRefresh();
  }

  ngOnDestroy(): void {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }
  }

  /**
   * Load all data: current prices and historical trends
   */
  loadAllData(): void {
    this.loading = true;
    this.errorMessage = null;

    // Load current prices
    this.metalsService.getCurrentPrices().subscribe({
      next: (prices) => {
        this.currentPrices = prices;
        this.lastUpdated = new Date();
        this.loadHistoricalData();
      },
      error: (error) => {
        this.handleError('Failed to load current prices', error);
      }
    });
  }

  /**
   * Load historical data for trends
   */
  private loadHistoricalData(): void {
    const metals = ['Gold', 'Silver'];
    let completedRequests = 0;
    const totalRequests = metals.length * 3; // 3 types of historical data per metal

    metals.forEach(metal => {
      // Load daily prices
      this.metalsService.getDailyPrices(metal).subscribe({
        next: (prices) => {
          this.dailyPrices[metal] = prices;
          completedRequests++;
          this.checkAllDataLoaded(completedRequests, totalRequests);
        },
        error: (error) => {
          console.error(`Error loading daily prices for ${metal}:`, error);
          completedRequests++;
          this.checkAllDataLoaded(completedRequests, totalRequests);
        }
      });

      // Load weekly prices
      this.metalsService.getWeeklyPrices(metal).subscribe({
        next: (prices) => {
          this.weeklyPrices[metal] = prices;
          completedRequests++;
          this.checkAllDataLoaded(completedRequests, totalRequests);
        },
        error: (error) => {
          console.error(`Error loading weekly prices for ${metal}:`, error);
          completedRequests++;
          this.checkAllDataLoaded(completedRequests, totalRequests);
        }
      });

      // Load monthly prices
      this.metalsService.getMonthlyPrices(metal).subscribe({
        next: (prices) => {
          this.monthlyPrices[metal] = prices;
          completedRequests++;
          this.checkAllDataLoaded(completedRequests, totalRequests);
        },
        error: (error) => {
          console.error(`Error loading monthly prices for ${metal}:`, error);
          completedRequests++;
          this.checkAllDataLoaded(completedRequests, totalRequests);
        }
      });
    });
  }

  /**
   * Check if all historical data has been loaded
   */
  private checkAllDataLoaded(completed: number, total: number): void {
    if (completed === total) {
      this.loading = false;
    }
  }

  /**
   * Manual refresh button handler
   */
  refreshData(): void {
    this.loadAllData();
  }

  /**
   * Start auto-refresh timer
   */
  private startAutoRefresh(): void {
    this.refreshInterval = setInterval(() => {
      this.loadAllData();
    }, this.REFRESH_INTERVAL_MS);
  }

  /**
   * Get price change class for styling
   */
  getPriceChangeClass(change: number | undefined): string {
    if (change === undefined) return 'price-neutral';
    return change > 0 ? 'price-increase' : change < 0 ? 'price-decrease' : 'price-neutral';
  }

  /**
   * Helper used by template; avoids using global Object in template expressions
   */
  hasAnyDailyPrices(): boolean {
    return Object.keys(this.dailyPrices).length > 0;
  }

  /**
   * Calculate trend for a price array
   */
  calculateTrend(prices: HistoricalPrice[]): { change: number; changePercent: number } {
    if (prices.length < 2) return { change: 0, changePercent: 0 };
    
    const firstPrice = prices[0].price;
    const lastPrice = prices[prices.length - 1].price;
    
    return this.metalsService.calculatePriceChange(lastPrice, firstPrice);
  }

  /**
   * Get latest price from historical data
   */
  getLatestPrice(prices: HistoricalPrice[]): number {
    return prices.length > 0 ? prices[prices.length - 1].price : 0;
  }

  /**
   * Get earliest price from historical data
   */
  getEarliestPrice(prices: HistoricalPrice[]): number {
    return prices.length > 0 ? prices[0].price : 0;
  }

  /**
   * Handle errors
   */
  private handleError(message: string, error: any): void {
    this.loading = false;
    this.errorMessage = message;
    console.error(message, error);
  }

  /**
   * Clear error message
   */
  clearError(): void {
    this.errorMessage = null;
  }
}
