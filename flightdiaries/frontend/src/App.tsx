import { useState, useEffect } from "react";
import type { DiaryEntry } from "./types";
import diaryService from "./services/diaries";

const App = () => {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  useEffect(() => {
    diaryService.getAll().then((initialEntries) => {
      setDiaries(initialEntries);
    });
  }, []);

  return (
    <div>
      {diaries.map((entry) => (
        <p key={entry.id}>
          {entry.date} {entry.weather} {entry.visibility}
        </p>
      ))}
    </div>
  );
};

export default App;
