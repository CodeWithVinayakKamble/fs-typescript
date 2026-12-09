export interface DiaryEntry {
  id: number;
  date: string;
  weather: Weather;
  visibility: Visibility;
}

type Weather = "sunny" | "windy" | "cloudy" | "rainy" | "stormy";
type Visibility = "good" | "poor" | "ok" | "great";
