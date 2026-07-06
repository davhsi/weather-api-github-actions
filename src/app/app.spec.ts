import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { App } from './app';

describe('App', () => {
  const weatherApiUrl =
    'https://sampleapi20260706g3-bvdacte9b0dvhudv.canadacentral-01.azurewebsites.net/Weatherforecast';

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
    const request = http.expectOne(weatherApiUrl);

    request.flush([
      {
        date: '2026-07-07',
        temperatureC: 31,
        temperatureF: 87,
        summary: 'Hot',
      },
    ]);

    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Weather Forecast');
    expect(compiled.textContent).toContain('2026-07-07');
    expect(compiled.textContent).toContain('31');
    expect(compiled.textContent).toContain('87');
    expect(compiled.textContent).toContain('Hot');
    expect(compiled.querySelectorAll('table tbody tr').length).toBe(1);
    expect(compiled.querySelector('tbody tr')?.classList.contains('hot-row')).toBe(true);
  });
});
