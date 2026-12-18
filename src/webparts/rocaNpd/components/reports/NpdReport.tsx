import * as React from "react";
import { Toast as PrimeToast } from "primereact/toast";
import {
  buildExportFileName,
  exportToExcel,
} from "../../../../External/CommonServices/exportService";
import {
  distinctReportOptions,
  EMPTY_NPD_REPORT_FILTERS,
  fetchNpdReportRows,
  filterNpdReportRows,
  filterNpdReportRowsByAccess,
  NPD_REPORT_COLUMNS,
  reportYearOptions,
  type INpdReportFilters,
  type INpdReportRow,
} from "../../../../External/CommonServices/npdReportService";
import { renderSharePointUserPersona } from "../../../../External/CommonServices/personFieldUtils";
import { useAppSelector } from "../../../../store/hooks";
import { selectResolvedAccess } from "../../../../store/slices/appSlice";
import {
  Button,
  DataTable,
  DatePicker,
  Dropdown,
  LoaderOverlay,
  showErrorToast,
  Toast,
  type IDataTableColumn,
} from "../common/controls";
import { useListPageFetch } from "../common/hooks/useListPageFetch";
import styles from "./NpdReport.module.scss";

const ALL_OPTION = { label: "All", value: "" };

function renderReportUserCell(name: string, email: string): React.ReactNode {
  const displayName = name.trim();
  if (!displayName || displayName === "-") {
    return displayName || "-";
  }
  if (!email.trim()) {
    return displayName;
  }

  return (
    <span className={styles.userCell}>
      {renderSharePointUserPersona(email.trim(), displayName)}
      <span className={styles.userName} title={displayName}>
        {displayName}
      </span>
    </span>
  );
}

const NpdReport: React.FC = () => {
  const toastRef = React.useRef<PrimeToast>(null);
  const initialized = useAppSelector((state) => state.app.initialized);
  const access = useAppSelector(selectResolvedAccess);
  const userEmail = useAppSelector(
    (state) => state.app.userEmail || state.app.userLoginName,
  );
  const [rows, setRows] = React.useState<INpdReportRow[]>([]);
  const [error, setError] = React.useState("");
  const [filters, setFilters] = React.useState<INpdReportFilters>(
    EMPTY_NPD_REPORT_FILTERS,
  );
  const [isExporting, setIsExporting] = React.useState(false);
  const [reloadKey, setReloadKey] = React.useState(0);

  const listFetchPending = useListPageFetch(
    () => {
      setError("");
      return fetchNpdReportRows()
        .then((loaded) => {
          setRows(loaded);
        })
        .catch(() => {
          setRows([]);
          setError("Failed to load the NPD report.");
        });
    },
    [reloadKey],
    initialized,
  );

  React.useEffect(() => {
    if (error) {
      showErrorToast(toastRef, error);
    }
  }, [error]);

  const visibleRows = React.useMemo(
    () =>
      filterNpdReportRowsByAccess(rows, {
        assignedRoles: access.assignedRoles,
        npdInitiatorBrands: access.npdInitiatorBrands,
        npdVhMarketingManagerBrands: access.npdVhMarketingManagerBrands,
        userEmail,
      }),
    [access, rows, userEmail],
  );
  const filteredRows = React.useMemo(
    () => filterNpdReportRows(visibleRows, filters),
    [filters, visibleRows],
  );

  const yearOptions = React.useMemo(
    () => [ALL_OPTION, ...reportYearOptions(visibleRows)],
    [visibleRows],
  );
  const brandOptions = React.useMemo(
    () => [ALL_OPTION, ...distinctReportOptions(visibleRows, "brand")],
    [visibleRows],
  );
  const materialTypeOptions = React.useMemo(
    () => [ALL_OPTION, ...distinctReportOptions(visibleRows, "materialType")],
    [visibleRows],
  );
  const requestOptions = React.useMemo(
    () => [ALL_OPTION, ...distinctReportOptions(visibleRows, "reportNumber")],
    [visibleRows],
  );

  const columns = React.useMemo<IDataTableColumn<INpdReportRow>[]>(
    () =>
      NPD_REPORT_COLUMNS.map((column) => ({
        field: column.field,
        header: column.header,
        sortable: true,
        style: { minWidth: column.minWidth, width: column.minWidth },
        headerStyle: { minWidth: column.minWidth, width: column.minWidth },
        body:
          column.field === "createdBy"
            ? (row) => renderReportUserCell(row.createdBy, row.createdByEmail)
            : column.field === "pendingWith"
              ? (row) =>
                  renderReportUserCell(row.pendingWith, row.pendingWithEmail)
              : undefined,
      })),
    [],
  );

  const updateFilter = (patch: Partial<INpdReportFilters>): void => {
    setFilters((current) => ({ ...current, ...patch }));
  };

  const handleExport = (): void => {
    if (!filteredRows.length) {
      return;
    }
    setIsExporting(true);
    window.setTimeout(() => {
      try {
        exportToExcel({
          fileName: buildExportFileName("ROCA_NPD_Report"),
          sheetName: "Report",
          columns: NPD_REPORT_COLUMNS.map((column) => ({
            header: column.header,
            value: (row: INpdReportRow) => String(row[column.field] ?? ""),
          })),
          rows: filteredRows,
        });
      } catch {
        showErrorToast(toastRef, "Failed to export the NPD report.");
      } finally {
        setIsExporting(false);
      }
    }, 0);
  };

  return (
    <section className={styles.page}>
      <Toast ref={toastRef} />
      <LoaderOverlay
        visible={listFetchPending || isExporting}
        label="Processing"
      />
      <div className={styles.header}>
        <h1 className={styles.title}>Reports</h1>
        <Button
          variant="primary"
          icon="pi pi-refresh"
          iconOnly
          className={`${styles.resetButton} roca-master-reset-button`}
          title="Reload report"
          aria-label="Reload report"
          disabled={listFetchPending}
          onClick={() => {
            setFilters(EMPTY_NPD_REPORT_FILTERS);
            setReloadKey((current) => current + 1);
            if (document.activeElement instanceof HTMLElement) {
              document.activeElement.blur();
            }
          }}
        />
      </div>
      <div className={styles.filters}>
        <Dropdown
          id="npdReportYear"
          label="Year"
          className={styles.field}
          value={filters.year}
          options={yearOptions}
          onChange={(value) => updateFilter({ year: String(value ?? "") })}
        />
        <Dropdown
          id="npdReportBrand"
          label="Brand"
          className={styles.field}
          value={filters.brand}
          options={brandOptions}
          filter
          onChange={(value) => updateFilter({ brand: String(value ?? "") })}
        />
        <Dropdown
          id="npdReportMaterialType"
          label="Material Type"
          className={styles.field}
          value={filters.materialType}
          options={materialTypeOptions}
          onChange={(value) =>
            updateFilter({ materialType: String(value ?? "") })
          }
        />
        <Dropdown
          id="npdReportRequestId"
          label="Request ID"
          className={styles.field}
          value={filters.requestId}
          options={requestOptions}
          filter
          onChange={(value) => updateFilter({ requestId: String(value ?? "") })}
        />
        <DatePicker
          id="npdReportFromDate"
          label="From date"
          className={styles.dateField}
          value={filters.fromDate}
          placeholder="dd/mm/yyyy"
          dateFormat="dd/mm/yy"
          panelClassName="roca-mm-datepicker"
          onChange={(value) => updateFilter({ fromDate: value })}
        />
        <DatePicker
          id="npdReportToDate"
          label="To date"
          className={styles.dateField}
          value={filters.toDate}
          placeholder="dd/mm/yyyy"
          dateFormat="dd/mm/yy"
          panelClassName="roca-mm-datepicker"
          onChange={(value) => updateFilter({ toDate: value })}
        />
      </div>
      <div className={styles.downloadBar}>
        <span className={styles.downloadLabel}>Download Report</span>
        <Button
          label="Download"
          size="xs"
          disabled={!filteredRows.length || listFetchPending || isExporting}
          onClick={handleExport}
        />
      </div>
      {/* <div className={styles.tablePanel}>
        <DataTable
          value={filteredRows}
          columns={columns}
          dataKey="id"
          rows={50}
          rowsPerPageOptions={[50]}
          emptyMessage="No Records Found"
        />
      </div> */}
    </section>
  );
};

export default NpdReport;
