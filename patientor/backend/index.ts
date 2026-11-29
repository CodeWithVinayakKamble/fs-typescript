import express from "express";
import cors from "cors";
import diagnosisRouter from "./src/routes/diagnoses.ts";
import patientRouter from "./src/routes/patients.ts";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/api/ping", (_req, res) => {
  res.send("pong");
});

app.use("/api/diagnoses", diagnosisRouter);
app.use("/api/patients", patientRouter);

app.listen(PORT, () => {
  console.log(`Server is live on port : http://localhost:${PORT}`);
});
