import express, { type Response } from "express";
import patientService from "../services/patientService.ts";
import type { NonSensitivePatient } from "../types.ts";
import parseNewPatientEntry from "../utils.ts";

const router = express.Router();

router.get("/", (_req, res: Response<NonSensitivePatient[]>) => {
  const patients = patientService.getNonSensitiveEntries();
  res.send(patients);
});

router.post("/", (req, res) => {
  try {
    const newPatientEntry = parseNewPatientEntry(req.body);
    const newPatient = patientService.addPatient(newPatientEntry);
    res.json(newPatient);
  } catch (error: unknown) {
    let errorMessage = "Something went wrong : ";
    if (error instanceof Error) {
      errorMessage += "Error : " + error.message;
    }
    res.status(400).send(errorMessage);
  }
});

export default router;
