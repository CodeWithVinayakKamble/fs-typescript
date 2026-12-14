import express from "express";
import type { Response, Request, NextFunction } from "express";
import { z } from "zod";
import type { Entry, EntryWithoutId } from "../types.ts";

import patientService from "../services/patientService.ts";
import type { NewPatient, NonSensitivePatient, Patient } from "../types.ts";
import { NewPatientSchema, NewEntrySchema } from "../types.ts";

const router = express.Router();

router.get("/", (_req, res: Response<NonSensitivePatient[]>) => {
  const patients = patientService.getNonSensitiveEntries();
  res.send(patients);
});

router.get("/:id", (req, res) => {
  const id = req.params.id;
  const patient = patientService.getPatientById(id);
  if (patient) {
    return res.json(patient);
  } else {
    return res.sendStatus(404);
  }
});

const newPatientParser = (req: Request, _res: Response, next: NextFunction) => {
  try {
    NewPatientSchema.parse(req.body);
    next();
  } catch (error: unknown) {
    next(error);
  }
};

const errorMiddleware = (
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (error instanceof z.ZodError) {
    res.status(400).send({ error: error.issues });
  } else {
    next(error);
  }
};

router.post(
  "/",
  newPatientParser,
  (req: Request<unknown, unknown, NewPatient>, res: Response<Patient>) => {
    const newPatient = patientService.addPatient(req.body);
    res.json(newPatient);
  },
);

const newEntryParser = (req: Request, _res: Response, next: NextFunction) => {
  try {
    NewEntrySchema.parse(req.body);
    next();
  } catch (error: unknown) {
    next(error);
  }
};

router.post(
  "/:id/entries",
  newEntryParser,
  (
    req: Request<{ id: string }, unknown, EntryWithoutId>,
    res: Response<Entry>,
  ) => {
    const patient = patientService.getPatientById(req.params.id);
    if (patient) {
      const addEntry = patientService.addEntry(patient, req.body);
      res.json(addEntry);
    } else {
      res.sendStatus(404);
    }
  },
);

router.use(errorMiddleware);

export default router;
