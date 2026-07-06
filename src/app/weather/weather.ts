import { Component, OnInit, inject, signal } from '@angular/core';
import { WeatherForecast, WeatherService } from './weather.service';

@Component({
  selector: 'app-weather',
  imports: [],
  templateUrl: './weather.html',
  styleUrl: './weather.css',
})
export class Weather implements OnInit {
  private readonly weatherService = inject(WeatherService);

  protected readonly forecasts = signal<WeatherForecast[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal('');

  ngOnInit(): void {
    this.loadWeather();
  }

  protected refresh(): void {
    this.loadWeather();
  }

  protected isHot(forecast: WeatherForecast): boolean {
    return forecast.temperatureC > 30;
  }

  private loadWeather(): void {
    this.loading.set(true);
    this.error.set('');

    this.weatherService.getForecasts().subscribe({
      next: (forecasts) => {
        this.forecasts.set(forecasts);
        this.loading.set(false);
      },
      error: () => {
        this.forecasts.set([]);
        this.error.set('Unable to load weather forecast. Please try again later.');
        this.loading.set(false);
      },
    });
  }
}
