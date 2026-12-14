import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Patient, Diagnosis } from "../../types";
import patientService from "../../services/patients";
import EntryDetails from "./EntryDetails";

interface Props {
  diagnoses: Diagnosis[];
}

const PatientPage = ({ diagnoses }: Props) => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);

  useEffect(() => {
    if (!id) return;
    const fetchPatient = async () => {
      const patient = await patientService.patientById(id);
      setPatient(patient);
    };
    void fetchPatient();
  }, [id]);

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
    </div>
  );
};

export default PatientPage;
