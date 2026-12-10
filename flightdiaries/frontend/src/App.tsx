import React, { useState, useEffect } from "react";
import type {
  NonSensitiveDiaryEntry,
  Visibility,
  Weather,
  Notification,
  ValidationError,
} from "./types";
import diaryService from "./services/diaries";
import axios from "axios";

const App = () => {
  const [diaries, setDiaries] = useState<NonSensitiveDiaryEntry[]>([]);
  const [date, setDate] = useState<string>("");
  const [visibility, setVisibility] = useState<string>("");
  const [weather, setWeather] = useState<string>("");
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
    const newEntryObject = {
      date,
      visibility: visibility as Visibility,
      weather: weather as Weather,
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
              type="text"
              value={date}
              onChange={({ target }) => setDate(target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            visibility
            <input
              type="text"
              value={visibility}
              onChange={({ target }) => setVisibility(target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            weather
            <input
              type="text"
              value={weather}
              onChange={({ target }) => setWeather(target.value)}
            />
          </label>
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
            <strong>{entry.date}</strong>
            <p>visibility : {entry.visibility}</p>
            <p>weather : {entry.weather}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
