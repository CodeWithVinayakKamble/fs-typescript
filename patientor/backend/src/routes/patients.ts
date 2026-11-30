import express, { type Response } from "express";
import patientService from "../services/patientService.ts";
import type { NonSensitivePatient, Patient } from "../types.ts";

const router = express.Router();

router.get("/", (_req, res: Response<NonSensitivePatient[]>) => {
  const patients = patientService.getNonSensitiveEntries();
  res.send(patients);
});

router.post("/", (req, res: Response<Patient>) => {
  const { name, dateOfBirth, ssn, gender, occupation } = req.body;
  const newPatientData = { name, dateOfBirth, ssn, gender, occupation };

  const newPatient = patientService.addPatient(newPatientData);
  res.json(newPatient);
});

export default router;
