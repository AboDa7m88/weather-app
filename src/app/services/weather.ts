import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  private weatherApiUrl = 'https://api.open-meteo.com/v1/forecast';
  private geocodingApiUrl = 'https://geocoding-api.open-meteo.com/v1/search';
  private reverseGeocodingUrl = 'https://nominatim.openstreetmap.org/reverse';

  constructor(private http: HttpClient) {}

  getCurrentWeather(latitude: number, longitude: number): Observable<any> {
    const url =
      `${this.weatherApiUrl}?latitude=${latitude}` +
      `&longitude=${longitude}` +
      `&current=temperature_2m,weather_code` +
      `&timezone=auto`;

    return this.http.get<any>(url);
  }

  searchCity(city: string): Observable<any> {
    const url =
      `${this.geocodingApiUrl}?name=${encodeURIComponent(city)}` +
      `&count=1&language=en&format=json`;

    return this.http.get<any>(url);
  }

  getCityName(latitude: number, longitude: number): Observable<any> {
    const url =
      `${this.reverseGeocodingUrl}?lat=${latitude}` +
      `&lon=${longitude}&format=json`;

    return this.http.get<any>(url);
  }
}
