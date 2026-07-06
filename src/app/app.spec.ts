import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render weather forecasts from the api', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const http = TestBed.inject(HttpTestingController);
    const configRequest = http.expectOne('/app-config.json');
    configRequest.flush({
      weatherApiUrl: '/weatherforecast',
    });

    const request = http.expectOne('/weatherforecast');

    request.flush([
      {
        date: '2026-07-07',
        temperatureC: -14,
        temperatureF: 7,
        summary: 'Hot',
      },
    ]);

    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Forecast');
    expect(compiled.textContent).toContain('2026-07-07');
    expect(compiled.textContent).toContain('-14°C');
    expect(compiled.textContent).toContain('Hot');
  });
});
