import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';

interface AppConfig {
  weatherApiUrl: string;
}

interface WeatherForecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private readonly http = inject(HttpClient);
  protected readonly forecasts = signal<WeatherForecast[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal('');

  ngOnInit(): void {
    this.http.get<AppConfig>('/app-config.json').subscribe({
      next: (config) => this.loadForecast(config.weatherApiUrl),
      error: () => {
        this.error.set('Could not load app configuration.');
        this.loading.set(false);
      },
    });
  }

  private loadForecast(weatherApiUrl: string): void {
    this.http.get<WeatherForecast[]>(weatherApiUrl).subscribe({
      next: (forecasts) => {
        this.forecasts.set(forecasts);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load weather forecast.');
        this.loading.set(false);
      },
    });
  }
}
