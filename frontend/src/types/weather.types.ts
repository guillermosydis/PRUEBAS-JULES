export interface WeatherDTO {
  temperature: number;
  windSpeed: number;
  uvIndex: number;
  timestamp: string;
}

export interface HistoryRecordDTO {
  date: string;
  values: WeatherDTO[];
}

export interface UserDTO {
  id: string;
  email: string;
  fullName: string;
  roles: ('USER' | 'ADMIN')[];
  preferences: {
    unit: 'C' | 'F';
    alertThresholds: {
      temperature: number;
      windSpeed: number;
    }
  }
}
