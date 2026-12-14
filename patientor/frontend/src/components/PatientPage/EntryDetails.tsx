import { Entry } from "../../types";
import { assertNever } from "../../utils";
import HealthRatingBar from "../HealthRatingBar";

const EntryDetails = ({ entry }: { entry: Entry }) => {
  switch (entry.type) {
    case "Hospital":
      return (
        <div>
          <div>discharge date: {entry.discharge.date}</div>
          <div>discharge criteria: {entry.discharge.criteria}</div>
        </div>
      );
    case "HealthCheck":
      return (
        <HealthRatingBar showText={false} rating={entry.healthCheckRating} />
      );
    case "OccupationalHealthcare":
      return (
        <div>
          <div>employerName: {entry.employerName}</div>
          {entry.sickLeave && (
            <div>
              <div>start date: {entry.sickLeave?.startDate}</div>
              <div>end date: {entry.sickLeave?.endDate}</div>
            </div>
          )}
        </div>
      );
    default:
      return assertNever(entry);
  }
};

export default EntryDetails;
