import { useState, SyntheticEvent } from "react";
import type { Entry, EntryWithoutId, HealthCheckRating } from "../../types";
import {
  TextField,
  Grid,
  Button,
  Select,
  SelectChangeEvent,
  MenuItem,
  InputLabel,
  FormControl,
} from "@mui/material";

import { assertNever } from "../../utils";

interface Props {
  onCancel: () => void;
  onSubmit: (values: EntryWithoutId) => void;
}

const AddEntryForm = ({ onCancel, onSubmit }: Props) => {
  const [date, setDate] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [specialist, setSpecialist] = useState<string>("");
  const [healthCheckRating, setHealthCheckRating] = useState<string>("");
  const [diagnosisCodes, setDiagnosisCodes] = useState<string>("");
  const [entryType, setEntryType] = useState<Entry["type"]>("HealthCheck");
  const [dischargeDate, setDischargeDate] = useState<string>("");
  const [dischargeCriteria, setDischargeCriteria] = useState<string>("");
  const [employerName, setEmployerName] = useState<string>("");
  const [sickLeaveStartDate, setSickLeaveStartDate] = useState<string>("");
  const [sickLeaveEndDate, setSickLeaveEndDate] = useState<string>("");

  const baseEntry = {
    date,
    description,
    specialist,
    diagnosisCodes: diagnosisCodes
      ? diagnosisCodes
          .split(",")
          .map((c) => c.trim())
          .filter(Boolean)
      : undefined,
  };

  const addEntry = (event: SyntheticEvent) => {
    event.preventDefault();

    switch (entryType) {
      case "HealthCheck":
        return onSubmit({
          ...baseEntry,
          type: "HealthCheck",
          healthCheckRating: (healthCheckRating === ""
            ? NaN
            : Number(healthCheckRating)) as HealthCheckRating,
        });

      case "Hospital":
        return onSubmit({
          ...baseEntry,
          type: "Hospital",
          discharge: {
            date: dischargeDate,
            criteria: dischargeCriteria,
          },
        });

      case "OccupationalHealthcare":
        return onSubmit({
          ...baseEntry,
          type: "OccupationalHealthcare",
          employerName: employerName,
          sickLeave:
            sickLeaveStartDate || sickLeaveEndDate
              ? { startDate: sickLeaveStartDate, endDate: sickLeaveEndDate }
              : undefined,
        });

      default:
        return assertNever(entryType);
    }
  };

  const entryTypeOptions: Array<{ value: Entry["type"]; label: string }> = [
    { value: "HealthCheck", label: "Health Check" },
    { value: "OccupationalHealthcare", label: "Occupational Healthcare" },
    { value: "Hospital", label: "Hospital" },
  ];

  const onTypeChange = (event: SelectChangeEvent<string>) => {
    const selected = entryTypeOptions.find(
      (o) => o.value === event.target.value,
    );
    if (selected) setEntryType(selected.value);
  };

  return (
    <div>
      <h2>New Entry</h2>
      <form onSubmit={addEntry}>
        <FormControl fullWidth sx={{ marginBottom: 2 }}>
          <InputLabel>Entry type</InputLabel>
          <Select
            label="Entry type"
            fullWidth
            value={entryType}
            onChange={onTypeChange}
          >
            {entryTypeOptions.map((e) => (
              <MenuItem key={e.label} value={e.value}>
                {e.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          label="Date"
          fullWidth
          value={date}
          onChange={({ target }) => setDate(target.value)}
        />
        <TextField
          label="Description"
          fullWidth
          value={description}
          onChange={({ target }) => setDescription(target.value)}
        />
        <TextField
          label="Specialist"
          fullWidth
          value={specialist}
          onChange={({ target }) => setSpecialist(target.value)}
        />
        <TextField
          label="Diagnosis Codes"
          fullWidth
          value={diagnosisCodes}
          onChange={({ target }) => setDiagnosisCodes(target.value)}
        />
        {entryType === "HealthCheck" && (
          <TextField
            label="Health Check Rating (0-3)"
            fullWidth
            value={healthCheckRating}
            onChange={({ target }) => setHealthCheckRating(target.value)}
          />
        )}
        {entryType === "Hospital" && (
          <div>
            <TextField
              label="Discharge date"
              fullWidth
              value={dischargeDate}
              onChange={({ target }) => setDischargeDate(target.value)}
            />
            <TextField
              label="Discharge criteria"
              fullWidth
              value={dischargeCriteria}
              onChange={({ target }) => setDischargeCriteria(target.value)}
            />
          </div>
        )}
        {entryType === "OccupationalHealthcare" && (
          <div>
            <TextField
              label="Employer name"
              fullWidth
              value={employerName}
              onChange={({ target }) => setEmployerName(target.value)}
            />
            <TextField
              label="Sick leave start"
              fullWidth
              value={sickLeaveStartDate}
              onChange={({ target }) => setSickLeaveStartDate(target.value)}
            />
            <TextField
              label="Sick leave end"
              fullWidth
              value={sickLeaveEndDate}
              onChange={({ target }) => setSickLeaveEndDate(target.value)}
            />
          </div>
        )}
        <Grid container justifyContent="space-between" sx={{ marginTop: 2 }}>
          <Grid size="auto">
            <Button
              color="secondary"
              variant="contained"
              type="button"
              onClick={onCancel}
            >
              Cancel
            </Button>
          </Grid>
          <Grid size="auto">
            <Button type="submit" variant="contained">
              Add
            </Button>
          </Grid>
        </Grid>
      </form>
    </div>
  );
};

export default AddEntryForm;
