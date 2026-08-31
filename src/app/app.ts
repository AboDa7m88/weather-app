import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { WeatherService } from './services/weather';
import { Weather } from './models/weather.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  weather: Weather | null = null;
  searchCityName = '';
  loading = false;
  error = '';
  isDarkMode = false;

  constructor(
    private weatherService: WeatherService,
    private cdr: ChangeDetectorRef
  ) {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      this.isDarkMode = true;
    }
  }

  ngOnInit(): void {
    this.getUserLocation();
  }

  getUserLocation(): void {
    this.loading = true;
    this.error = '';
    this.cdr.detectChanges();

    if (!navigator.geolocation) {
      this.error = 'Geolocation is not supported by your browser.';
      this.loading = false;
      this.cdr.detectChanges();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      position => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        this.getWeatherByLocation(latitude, longitude);
      },
      () => {
        this.error = 'Unable to get your location. Please search for a city.';
        this.loading = false;
        this.cdr.detectChanges();
      },
      {
        enableHighAccuracy: false,
        timeout: 5000,
        maximumAge: 300000
      }
    );
  }

  getWeatherByLocation(latitude: number, longitude: number): void {
    this.weatherService.getCurrentWeather(latitude, longitude)
      .subscribe({
        next: weatherData => {
          this.weather = {
            city: 'Your Location',
            temperature: weatherData.current.temperature_2m,
            weatherCode: weatherData.current.weather_code,
            icon: this.getWeatherIcon(weatherData.current.weather_code)
          };
          this.loading = false;
          this.cdr.detectChanges();

          this.weatherService.getCityName(latitude, longitude)
            .subscribe({
              next: locationData => {
                const city =
                  locationData.address?.city ||
                  locationData.address?.town ||
                  locationData.address?.village ||
                  'Your Location';

                if (this.weather) {
                  this.weather = {
                    ...this.weather,
                    city
                  };
                }
                this.cdr.detectChanges();
              }
            });
        },
        error: () => {
          this.error = 'Could not load weather data.';
          this.loading = false;
          this.cdr.detectChanges();
        }
      });
  }

  searchWeather(): void {
    if (!this.searchCityName.trim()) {
      return;
    }

    this.loading = true;
    this.error = '';
    this.cdr.detectChanges();

    this.weatherService.searchCity(this.searchCityName.trim())
      .subscribe({
        next: result => {
          if (!result.results || result.results.length === 0) {
            this.error = 'City not found.';
            this.loading = false;
            this.cdr.detectChanges();
            return;
          }

          const location = result.results[0];
          this.getWeatherBySearchedCity(
            location.latitude,
            location.longitude,
            location.name
          );
        },
        error: () => {
          this.error = 'Could not search for the city.';
          this.loading = false;
          this.cdr.detectChanges();
        }
      });
  }

  getWeatherBySearchedCity(
    latitude: number,
    longitude: number,
    city: string
  ): void {
    this.weatherService.getCurrentWeather(latitude, longitude)
      .subscribe({
        next: weatherData => {
          this.weather = {
            city,
            temperature: weatherData.current.temperature_2m,
            weatherCode: weatherData.current.weather_code,
            icon: this.getWeatherIcon(weatherData.current.weather_code)
          };
          this.loading = false;
          this.cdr.detectChanges();
        },
        error: () => {
          this.error = 'Could not load weather data.';
          this.loading = false;
          this.cdr.detectChanges();
        }
      });
  }

  getWeatherIcon(code: number): string {
    if (code === 0) return '☀️';
    if ([1, 2].includes(code)) return '🌤️';
    if (code === 3) return '☁️';
    if ([45, 48].includes(code)) return '🌫️';
    if ([51, 53, 55, 56, 57].includes(code)) return '🌦️';
    if ([61, 63, 65, 66, 67].includes(code)) return '🌧️';
    if ([71, 73, 75, 77].includes(code)) return '🌨️';
    if ([80, 81, 82].includes(code)) return '🌦️';
    if ([85, 86].includes(code)) return '🌨️';
    if ([95, 96, 99].includes(code)) return '⛈️';
    return '🌤️';
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem(
      'theme',
      this.isDarkMode ? 'dark' : 'light'
    );
  }
}
