import {
  Config,
  FieldLabels,
  Status,
} from "../../../../../External/CommonServices/Config";
import type { INpdWorkflowStepJson } from "../../../../../External/CommonServices/Interface";
import {
  getFirstPendingApproverRole,
  getFirstPendingApproverStep,
  isMisCoordinatorWorkflowRole,
  isVhMarketingManagerWorkflowRole,
} from "../../../../../External/CommonServices/npdWorkflowJsonService";
import { resolveNpdWorkflowDisplayName } from "../../../../../External/CommonServices/npdWorkflowStatusView";
import { normalizeEmail } from "../../../../../External/CommonServices/personFieldUtils";
import { matchesAnySearchField } from "../../../../../External/CommonServices/searchTextUtils";
import type { IDropdownOption } from "../../common/controls";

export type NpdRequestDashboardVariant = "all" | "approved";

export const ALL_STATUS_VALUE = "all";
export const ALL_BRAND_VALUE = "all";

export function formatNpdCreatedDate(value: string): string {
  if (!value) {
    return "";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${date.getFullYear()}`;
}

/**
 * Formats Audit Log Action On date and time: `DD/MM/YYYY hh:mm A` (e.g. `23/09/2026 01:05 PM`).
 */
export function formatAuditActionDateTime(value?: string): string {
  if (!value) {
    return "—";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  hours = hours ? hours : 12;
  const formattedHours = String(hours).padStart(2, "0");

  return `${day}/${month}/${year} ${formattedHours}:${minutes} ${ampm}`;
}

export function formatNpdStatusLabel(status: string): string {
  const normalized = status.trim().toLowerCase();
  if (
    normalized === Status.Rework.toLowerCase() ||
    normalized === "in rework"
  ) {
    return FieldLabels.InRework;
  }

  return status.trim();
}

export function formatNpdPendingWithRole(role: string): string {
  const title = role.trim();
  if (!title) {
    return Status.Pending;
  }

  if (isVhMarketingManagerWorkflowRole(title)) {
    return FieldLabels.PendingWithVh;
  }

  if (isMisCoordinatorWorkflowRole(title)) {
    return FieldLabels.PendingWithMisCoordinator;
  }

  return `${FieldLabels.PendingWithPrefix} ${title}`;
}

export function formatNpdRequestListStatus(
  status: string,
  steps: readonly INpdWorkflowStepJson[] = [],
): string {
  if (!isPendingNpdStatus(status)) {
    return formatNpdStatusLabel(status);
  }

  return formatNpdPendingWithRole(getFirstPendingApproverRole(steps));
}

export function getNpdCurrentApprover(row: {
  Status: string;
  AuthorEmail: string;
  AuthorTitle: string;
  WorkflowSteps?: INpdWorkflowStepJson[];
}): { name: string; email: string } {
  if (!isPendingNpdStatus(row.Status)) {
    return { name: "—", email: "" };
  }

  const step = getFirstPendingApproverStep(row.WorkflowSteps ?? []);
  if (!step) {
    return { name: "—", email: "" };
  }

  const name = resolveNpdWorkflowDisplayName(
    normalizeEmail(step.UserEmail),
    normalizeEmail(row.AuthorEmail),
    row.AuthorTitle,
  );
  return {
    name: name.trim() || "—",
    email: step.UserEmail.trim(),
  };
}

export function getNpdCurrentApproverName(row: {
  Status: string;
  AuthorEmail: string;
  AuthorTitle: string;
  WorkflowSteps?: INpdWorkflowStepJson[];
}): string {
  return getNpdCurrentApprover(row).name;
}

/** Fields included in NPD list global search (All / Draft / Pending). */
export function buildNpdListSearchHaystack(item: {
  Title: string;
  ProjectName?: string;
  Brand: string;
  MaterialType: string;
  Plant: string;
  Status: string;
  AuthorEmail: string;
  AuthorTitle: string;
  WorkflowSteps?: INpdWorkflowStepJson[];
}): string[] {
  const currentApprover = getNpdCurrentApproverName(item);
  return [
    item.Title,
    item.ProjectName ?? "",
    item.Brand,
    item.MaterialType,
    item.Plant,
    item.Status,
    formatNpdRequestListStatus(item.Status, item.WorkflowSteps),
    currentApprover === "—" ? "" : currentApprover,
  ];
}

export function getNpdStatusFilterKey(status: string): string {
  const normalized = status.trim().toLowerCase();
  if (normalized === "in rework") {
    return Status.Rework;
  }

  return status.trim();
}

export function uniqueBrandOptions(
  brands: string[],
): IDropdownOption[] {
  const unique: string[] = [];
  brands.forEach((brand) => {
    const title = brand.trim();
    if (title && unique.indexOf(title) === -1) {
      unique.push(title);
    }
  });

  unique.sort((left, right) => left.localeCompare(right));
  return [
    { label: FieldLabels.AllBrands, value: ALL_BRAND_VALUE },
    ...unique.map((brand) => ({ label: brand, value: brand })),
  ];
}

export function matchesNpdListSearch(
  haystack: string[],
  searchValue: string,
): boolean {
  return matchesAnySearchField(haystack, searchValue);
}

export function matchesNpdStatusFilter(
  status: string,
  selectedStatus: string,
): boolean {
  if (!selectedStatus || selectedStatus === ALL_STATUS_VALUE) {
    return true;
  }

  return (
    getNpdStatusFilterKey(status).toLowerCase() === selectedStatus.toLowerCase()
  );
}

export function matchesNpdBrandFilter(
  brand: string,
  selectedBrand: string,
): boolean {
  if (!selectedBrand || selectedBrand === ALL_BRAND_VALUE) {
    return true;
  }

  return brand.trim().toLowerCase() === selectedBrand.trim().toLowerCase();
}

export function isApprovedNpdStatus(status: string): boolean {
  const normalized = status.trim().toLowerCase();
  return (
    normalized === Status.Approved.toLowerCase() ||
    normalized === Status.Completed.toLowerCase()
  );
}

/** True when WorkFlowJSON VH-Marketing Manager step Status is Approved. */
export function hasVhMarketingManagerApprovedStep(
  steps: readonly INpdWorkflowStepJson[] | undefined,
): boolean {
  if (!steps?.length) {
    return false;
  }

  const approved = "approved";
  return steps.some(
    (step) =>
      isVhMarketingManagerWorkflowRole(step.Role || "") &&
      (step.Status || "").trim().toLowerCase() === approved,
  );
}

/**
 * Approved Requests list membership.
 * - Initiator / MIS: header Status Approved / Completed.
 * - VH-Marketing Manager: also Pending requests VH already approved
 *   (status label stays Pending with MIS Coordinator).
 */
export function isNpdApprovedListItem(
  item: {
    Status: string;
    WorkflowSteps?: INpdWorkflowStepJson[];
  },
  viewRole?: string | null,
): boolean {
  if (isApprovedNpdStatus(item.Status)) {
    return true;
  }

  if (!isVhMarketingManagerWorkflowRole(viewRole || "")) {
    return false;
  }

  return (
    isPendingNpdStatus(item.Status) &&
    hasVhMarketingManagerApprovedStep(item.WorkflowSteps)
  );
}

export function isPendingNpdStatus(status: string): boolean {
  return status.trim().toLowerCase() === Status.Pending.toLowerCase();
}

export function isDraftNpdStatus(status: string): boolean {
  return status.trim().toLowerCase() === Status.Draft.toLowerCase();
}

export function isReworkNpdStatus(status: string): boolean {
  const normalized = status.trim().toLowerCase();
  return (
    normalized === Status.Rework.toLowerCase() ||
    normalized === "in rework"
  );
}

export function isDraftOrReworkNpdStatus(status: string): boolean {
  return isDraftNpdStatus(status) || isReworkNpdStatus(status);
}

export function getDashboardStatusOptions(): IDropdownOption[] {
  return [
    { label: FieldLabels.AllStatuses, value: ALL_STATUS_VALUE },
    { label: Status.Draft, value: Status.Draft },
    { label: Status.Pending, value: Status.Pending },
    { label: Status.Rework, value: Status.Rework },
    { label: Status.Approved, value: Status.Approved },
    { label: Status.Rejected, value: Status.Rejected },
  ];
}

export function getDraftStatusOptions(): IDropdownOption[] {
  return [
    { label: FieldLabels.AllStatuses, value: ALL_STATUS_VALUE },
    { label: Status.Draft, value: Status.Draft },
    { label: Status.Rework, value: Status.Rework },
  ];
}

/**
 * Status filter options from rows currently in the DataTable.
 * - Empty table → All Statuses only (no Draft/Rework placeholders).
 * - "In ReWork" / Rework → label **Rework**.
 * - When `choiceCatalog` is provided (NPD_Request Status choices), use that order
 *   and only include choices that appear in the table data.
 */
export function buildStatusFilterOptionsFromData(
  statuses: string[],
  choiceCatalog: string[] = [],
): IDropdownOption[] {
  const presentByKey = new Map<string, string>();

  statuses.forEach((raw) => {
    const trimmed = raw.trim();
    if (!trimmed) {
      return;
    }

    const value = getNpdStatusFilterKey(trimmed);
    const key = value.toLowerCase();
    if (!key || presentByKey.has(key)) {
      return;
    }

    const label =
      key === Status.Rework.toLowerCase()
        ? Status.Rework
        : value;
    presentByKey.set(key, label);
  });

  const allOption: IDropdownOption = {
    label: FieldLabels.AllStatuses,
    value: ALL_STATUS_VALUE,
  };

  if (!presentByKey.size) {
    return [allOption];
  }

  const buildOption = (rawChoice: string): IDropdownOption | null => {
    const value = getNpdStatusFilterKey(rawChoice);
    const key = value.toLowerCase();
    if (!presentByKey.has(key)) {
      return null;
    }

    const label =
      key === Status.Rework.toLowerCase()
        ? Status.Rework
        : presentByKey.get(key) ?? value;

    return { label, value };
  };

  if (choiceCatalog.length) {
    const fromChoices: IDropdownOption[] = [];
    const used = new Set<string>();

    choiceCatalog.forEach((choice) => {
      const option = buildOption(choice);
      if (!option) {
        return;
      }
      const key = String(option.value).toLowerCase();
      if (used.has(key)) {
        return;
      }
      used.add(key);
      fromChoices.push(option);
    });

    presentByKey.forEach((label, key) => {
      if (used.has(key)) {
        return;
      }
      fromChoices.push({ label, value: label });
    });

    return [allOption, ...fromChoices];
  }

  return [
    allOption,
    ...Array.from(presentByKey.values())
      .sort((left, right) => left.localeCompare(right))
      .map((label) => ({ label, value: label })),
  ];
}
