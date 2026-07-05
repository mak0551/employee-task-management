import { useEffect, useState } from "react";
import {
  exportCSV,
  exportExcel,
  getCompletedReport,
  getPendingReport,
  getEmployeeWiseReport,
} from "../../api/report";

import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import type { Report, ReportType } from "../../types/report";

import ReportFilters from "../../components/reports/ReportFilters";
import ReportTable from "../../components/reports/ReportTable";

export default function Reports() {
  const [reports, setReports] = useState<Report[]>([]);
  const [type, setType] = useState<ReportType>("completed");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReports();
  }, [type]);

  const loadReports = async () => {
  try {
    setLoading(true);

    let res;

    switch (type) {
      case "completed":
        res = await getCompletedReport();
        break;

      case "pending":
        res = await getPendingReport();
        break;

      case "employee":
        res = await getEmployeeWiseReport();
        break;

      default:
        return;
    }

    setReports(res.data.data ?? []);
    console.log(res.data.data );
  } catch (error) {
    console.error(error);
    setReports([]);
  } finally {
    setLoading(false);
  }
};

  const download = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };
  const handleCSV = async () => {
    const res = await exportCSV();

    download(res.data, `${type}-report.csv`);
  };

  const handleExcel = async () => {
    const res = await exportExcel();

    download(res.data, `${type}-report.xlsx`);
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Reports</h1>

        <div className="flex gap-3">
          <Button onClick={handleCSV}>Export CSV</Button>

          <Button onClick={handleExcel}>Export Excel</Button>
        </div>
      </div>

      <ReportFilters type={type} setType={setType} />

      {reports.length === 0 ? (
        <EmptyState title="No Report Available" />
      ) : (
        <ReportTable reports={reports} type={type} />
      )}
    </div>
  );
}
