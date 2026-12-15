import { useState, SyntheticEvent } from "react";
import type { Diagnosis, Entry, EntryWithoutId } from "../../types";
import { HealthCheckRating } from "../../types";
import {
  TextField,
  Grid,
  Button,
  Select,
  SelectChangeEvent,
  MenuItem,
  InputLabel,
  FormControl,
  Box,
  Chip,
} from "@mui/material";

import { assertNever } from "../../utils";

interface Props {
  onCancel: () => void;
  onSubmit: (values: EntryWithoutId) => void;
  diagnoses: Diagnosis[];
}

const AddEntryForm = ({ onCancel, onSubmit, diagnoses }: Props) => {
  const [date, setDate] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [specialist, setSpecialist] = useState<string>("");
  const [healthCheckRating, setHealthCheckRating] = useState<HealthCheckRating>(
    HealthCheckRating.Healthy,
  );
  const [diagnosisCodes, setDiagnosisCodes] = useState<
    Array<Diagnosis["code"]>
  >([]);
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
    diagnosisCodes: diagnosisCodes.length > 0 ? diagnosisCodes : undefined,
  };

  const addEntry = (event: SyntheticEvent) => {
    event.preventDefault();

    switch (entryType) {
      case "HealthCheck":
        return onSubmit({
          ...baseEntry,
          type: "HealthCheck",
          healthCheckRating,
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

  const healthCheckOptions: Array<{ value: HealthCheckRating; label: string }> =
    [
      { value: HealthCheckRating.Healthy, label: "0 — Healthy" },
      { value: HealthCheckRating.LowRisk, label: "1 — Low Risk" },
      { value: HealthCheckRating.HighRisk, label: "2 — High Risk" },
      { value: HealthCheckRating.CriticalRisk, label: "3 — Critical Risk" },
    ];

  const onHealthCheckChange = (event: SelectChangeEvent<number>) => {
    const value = Number(event.target.value);
    const selected = healthCheckOptions.find((o) => o.value === value);
    if (selected) setHealthCheckRating(selected.value);
  };

  const onDiagnosisChange = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value;
    setDiagnosisCodes(typeof value === "string" ? value.split(",") : value);
  };

  return (
    <div>
      <h2>New Entry</h2>
      <Box
        component="form"
        onSubmit={addEntry}
        sx={{ display: "flex", flexDirection: "column", gap: 1 }}
      >
        <FormControl fullWidth>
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
          type="date"
          slotProps={{ inputLabel: { shrink: true } }}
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
        <FormControl>
          <InputLabel>Diagnosis codes</InputLabel>
          <Select
            multiple
            label="Diagnosis codes"
            value={diagnosisCodes}
            onChange={onDiagnosisChange}
            renderValue={(selected) => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {selected.map((code) => (
                  <Chip
                    key={code}
                    label={code}
                    size="small"
                    onMouseDown={(e) => e.stopPropagation()}
                    onDelete={() =>
                      setDiagnosisCodes((prev) =>
                        prev.filter((c) => c !== code),
                      )
                    }
                  />
                ))}
              </Box>
            )}
          >
            {diagnoses.map((d) => (
              <MenuItem key={d.code} value={d.code}>
                {d.code} - {d.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        {entryType === "HealthCheck" && (
          <FormControl>
            <InputLabel>Health Check Rating</InputLabel>
            <Select
              label="Health Check Rating"
              value={healthCheckRating}
              onChange={onHealthCheckChange}
            >
              {healthCheckOptions.map((o) => (
                <MenuItem key={o.label} value={o.value}>
                  {o.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
        {entryType === "Hospital" && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <TextField
              type="date"
              slotProps={{ inputLabel: { shrink: true } }}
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
          </Box>
        )}
        {entryType === "OccupationalHealthcare" && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <TextField
              label="Employer name"
              fullWidth
              value={employerName}
              onChange={({ target }) => setEmployerName(target.value)}
            />
            <TextField
              type="date"
              slotProps={{ inputLabel: { shrink: true } }}
              label="Sick leave start"
              fullWidth
              value={sickLeaveStartDate}
              onChange={({ target }) => setSickLeaveStartDate(target.value)}
            />
            <TextField
              type="date"
              slotProps={{ inputLabel: { shrink: true } }}
              label="Sick leave end"
              fullWidth
              value={sickLeaveEndDate}
              onChange={({ target }) => setSickLeaveEndDate(target.value)}
            />
          </Box>
        )}
        <Grid container justifyContent="space-between">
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
      </Box>
    </div>
  );
};

export default AddEntryForm;
