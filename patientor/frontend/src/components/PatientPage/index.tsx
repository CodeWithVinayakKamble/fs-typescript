import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import {
  Patient,
  Diagnosis,
  EntryWithoutId,
  ValidationError,
  Notification,
} from "../../types";
import patientService from "../../services/patients";
import EntryDetails from "./EntryDetails";
import { Alert, Button } from "@mui/material";
import AddEntryForm from "./AddEntryForm";

interface Props {
  diagnoses: Diagnosis[];
}

const PatientPage = ({ diagnoses }: Props) => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const fetchPatient = async () => {
      const patient = await patientService.patientById(id);
      setPatient(patient);
    };
    void fetchPatient();
  }, [id]);

  const notify = (msg: Notification) => {
    setError(msg);
    setTimeout(() => {
      setError(null);
    }, 5000);
  };

  const submitNewEntry = async (values: EntryWithoutId) => {
    if (!patient) return;
    try {
      const addedEntry = await patientService.addEntry(patient?.id, values);
      setPatient({
        ...patient,
        entries: (patient?.entries ?? []).concat(addedEntry),
      });
      setError(null);
      setShowForm(false);
    } catch (error: unknown) {
      if (axios.isAxiosError<ValidationError>(error)) {
        if (Array.isArray(error.response?.data?.error)) {
          const messages = error.response.data.error
            .map((issue) =>
              issue.path?.length
                ? `${issue.path.join(".")} : ${issue.message}`
                : issue.message,
            )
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

  if (!patient) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h2>{patient.name}</h2>
      <div>ssn: {patient.ssn}</div>
      <div>occupation: {patient.occupation}</div>
      <div>date of birth: {patient.dateOfBirth}</div>
      <div>gender: {patient.gender}</div>
      <h3>entries</h3>
      <div>
        {patient.entries?.map((entry) => (
          <div
            key={entry.id}
            style={{
              border: "1px solid #000000",
              borderRadius: "6px",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <div>
              <div>{entry.date}</div>
              <div>{entry.description}</div>
            </div>
            <EntryDetails entry={entry} />
            {entry.diagnosisCodes && (
              <ul>
                {entry.diagnosisCodes?.map((code) => {
                  const diagnosis = diagnoses.find((d) => d.code === code);
                  return (
                    <li key={code}>
                      {code} {diagnosis?.name}
                    </li>
                  );
                })}
              </ul>
            )}
            <div>diagnose by {entry.specialist}</div>
          </div>
        ))}
      </div>
      {error && (
        <Alert severity="error" sx={{ marginY: 2 }}>
          {error}
        </Alert>
      )}
      {showForm ? (
        <AddEntryForm
          onSubmit={submitNewEntry}
          onCancel={() => {
            setShowForm(false);
            setError(null);
          }}
          diagnoses={diagnoses}
        />
      ) : (
        <Button variant="contained" onClick={() => setShowForm(true)}>
          Add New Entry
        </Button>
      )}
    </div>
  );
};

export default PatientPage;
