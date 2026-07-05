import type { Dispatch, SetStateAction } from "react";
import type { ReportType } from "../../types/report";

interface Props {
  type: ReportType;
  setType: Dispatch<SetStateAction<ReportType>>;
}

export default function ReportFilters({
  type,
  setType,
}: Props) {
  return (
    <div className="flex gap-4 mb-6">
      <select
        value={type}
        onChange={(e) =>
          setType(e.target.value as ReportType)
        }
        className="border rounded-lg px-3 py-2"
      >
        <option value="completed">Completed Tasks</option>
        <option value="pending">Pending Tasks</option>
        <option value="employee">Employee Wise</option>
      </select>
    </div>
  );
}