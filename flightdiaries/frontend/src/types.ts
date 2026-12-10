export const Weather = {
  Sunny: "sunny",
  Windy: "windy",
  Cloudy: "cloudy",
  Rainy: "rainy",
  Stormy: "stormy",
} as const;

export type Weather = (typeof Weather)[keyof typeof Weather];

export const Visibility = {
  Good: "good",
  Poor: "poor",
  Ok: "ok",
  Great: "great",
} as const;

export type Visibility = (typeof Visibility)[keyof typeof Visibility];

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
