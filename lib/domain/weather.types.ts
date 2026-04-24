export interface Coords {
  lat: number;
  lon: number;
}

export interface Weather {
  city: string;
  country: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  pressure: number;
  windSpeed: number;
  description: string;
  icon: string;
  coords: Coords;
}

export interface ForecastDay {
  date: string;
  tempMin: number;
  tempMax: number;
  description: string;
  icon: string;
}

export interface Forecast {
  city: string;
  country: string;
  days: ForecastDay[];
}

export interface GeoResult {
  name: string;
  country: string;
  state?: string;
  coords: Coords;
}
