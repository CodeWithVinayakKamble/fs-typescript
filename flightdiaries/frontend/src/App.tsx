import React, { useState, useEffect } from "react";
import type { NonSensitiveDiaryEntry, Visibility, Weather } from "./types";
import diaryService from "./services/diaries";

const App = () => {
  const [diaries, setDiaries] = useState<NonSensitiveDiaryEntry[]>([]);
  const [date, setDate] = useState<string>("");
  const [visibility, setVisibility] = useState<string>("");
  const [weather, setWeather] = useState<string>("");
  const [comment, setComment] = useState<string>("");

  useEffect(() => {
    diaryService.getAll().then((initialEntries) => {
      setDiaries(initialEntries);
    });
  }, []);

  const newDiaryEntry = async (event: React.SyntheticEvent) => {
    event.preventDefault();
    const newEntryObject = {
      date,
      visibility: visibility as Visibility,
      weather: weather as Weather,
      comment,
    };
    const response = await diaryService.create(newEntryObject);
    setDiaries((prev) => [...prev, response]);
    setDate("");
    setVisibility("");
    setWeather("");
    setComment("");
  };

  return (
    <div>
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
          <p key={entry.id}>
            {entry.date} {entry.weather} {entry.visibility}
          </p>
        ))}
      </div>
    </div>
  );
};

export default App;
