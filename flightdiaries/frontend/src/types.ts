export type Weather = "sunny" | "windy" | "cloudy" | "rainy" | "stormy";
export type Visibility = "good" | "poor" | "ok" | "great";

export interface DiaryEntry {
  id: number;
  date: string;
  weather: Weather;
  visibility: Visibility;
  comment?: string;
}

export type NewDiaryEntry = Omit<DiaryEntry, "id">;
export type NonSensitiveDiaryEntry = Omit<DiaryEntry, "comment">;
export type Notification = string | null;

export interface ValidationError {
  error: Array<{ message: string }>;
}
