import patientData from "../../data/patients.ts";
import type { NonSensitivePatient, NewPatient, Patient } from "../types.ts";
import { v1 as uuid } from "uuid";

const getNonSensitiveEntries = (): NonSensitivePatient[] => {
  return patientData.map(({ id, name, dateOfBirth, gender, occupation }) => ({
    id,
    name,
    dateOfBirth,
    gender,
    occupation,
  }));
};

const addPatient = (entry: NewPatient): Patient => {
  const newPatient = {
    id: uuid(),
    ...entry,
  };

  patientData.push(newPatient);
  return newPatient;
};

export default { getNonSensitiveEntries , addPatient};
