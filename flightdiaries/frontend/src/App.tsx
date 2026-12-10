import React, { useState, useEffect } from "react";
import type {
  NonSensitiveDiaryEntry,
  Notification,
  ValidationError,
} from "./types";
import { Visibility, Weather } from "./types";
import diaryService from "./services/diaries";
import axios from "axios";

const App = () => {
  const [diaries, setDiaries] = useState<NonSensitiveDiaryEntry[]>([]);
  const [date, setDate] = useState<string>("");
  const [visibility, setVisibility] = useState<Visibility | "">("");
  const [weather, setWeather] = useState<Weather | "">("");
  const [comment, setComment] = useState<string>("");
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    diaryService.getAll().then((initialEntries) => {
      setDiaries(initialEntries);
    });
  }, []);

  const notify = (msg: Notification) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  const newDiaryEntry = async (event: React.SyntheticEvent) => {
    event.preventDefault();
    if (!visibility || !weather) {
      notify("Please select both visibility and weather");
      return;
    }
    const newEntryObject = {
      date,
      visibility,
      weather,
      comment,
    };
    try {
      const response = await diaryService.create(newEntryObject);
      setDiaries((prev) => [...prev, response]);
      notify("new entry added");
      setDate("");
      setVisibility("");
      setWeather("");
      setComment("");
    } catch (error: unknown) {
      if (axios.isAxiosError<ValidationError>(error)) {
        if (Array.isArray(error.response?.data?.error)) {
          const messages = error.response.data.error
            .map((issue) => issue.message)
            .join(" | ");
          notify(messages);
        } else {
          notify(error.message);
        }
      } else {
        notify("Unknown error occurred");
      }
    }
  };

  return (
    <div>
      <div>
        {notification && <p style={{ color: "red" }}>{notification}</p>}
      </div>
      <h2>Add new Entry</h2>
      <form onSubmit={newDiaryEntry}>
        <div>
          <label>
            date
            <input
              type="date"
              value={date}
              onChange={({ target }) => setDate(target.value)}
            />
          </label>
        </div>

        <div>
          visibility{"  "}
          {Object.values(Visibility).map((v) => (
            <label key={v}>
              <input
                type="radio"
                name="visibility"
                value={v}
                checked={visibility === v}
                onChange={() => setVisibility(v)}
              />
              {v}
            </label>
          ))}
        </div>

        <div>
          weather{" "}
          {Object.values(Weather).map((w) => (
            <label key={w}>
              <input
                type="radio"
                name="weather"
                value={w}
                checked={weather === w}
                onChange={() => setWeather(w)}
              />
              {w}
            </label>
          ))}
        </div>
        <div>
          <label>
            comment
            <input
              type="text"
              value={comment}
              onChange={({ target }) => setComment(target.value)}
            />
          </label>
        </div>

        <button type="submit">add</button>
      </form>

      <h2>Diary Entries</h2>
      <div>
        {diaries.map((entry) => (
          <div key={entry.id}>
            <h3>{entry.date}</h3>
            <div>visibility : {entry.visibility}</div>
            <div>weather : {entry.weather}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
