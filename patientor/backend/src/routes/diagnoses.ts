import express, { type Response } from "express";
import diagnoseService from "../services/diagnoseService.ts";
import type { Diagnosis } from "../types.ts";

const router = express.Router();

router.get("/", (_req, res: Response<Diagnosis[]>) => {
  const diagnosisData = diagnoseService.getDiagnosis();
  res.send(diagnosisData);
});

export default router;
