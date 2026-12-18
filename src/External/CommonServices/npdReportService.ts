import { Config, FieldLabels, MaterialMasterUi } from "./Config";
import { isDeletedYesFlag } from "./lookupFieldUtils";
import { hasRole } from "./permissionService";
import { SOFT_DELETE_FIELD } from "./softDelete";
import {
  getFirstPendingApproverRole,
  getFirstPendingApproverStep,
  getRejectedApproverRole,
  isMisCoordinatorWorkflowRole,
  isVhMarketingManagerWorkflowRole,
  parseWorkflowJson,
} from "./npdWorkflowJsonService";
import {
  extractPersonEmails,
  flattenPersonField,
  normalizeEmail,
} from "./personFieldUtils";
import { ensureApproversMasterRows } from "./roleService";
import SPServices from "./SPServices";

const REQUEST_LIST = (): string => Config.ListNames.NpdRequest;
const ITEM_LIST = (): string => Config.ListNames.NpdItemDetails;
const REQUEST_FIELDS = Config.FieldNames.NpdRequest;
const ITEM_FIELDS = Config.FieldNames.NpdItemDetails;
const ROW_LIMIT = MaterialMasterUi.CatalogFetchRowLimit;

const REQUEST_SELECT = [
  "Id",
  "Title",
  REQUEST_FIELDS.Brand,
  REQUEST_FIELDS.MaterialType,
  REQUEST_FIELDS.Plant,
  REQUEST_FIELDS.Status,
  SOFT_DELETE_FIELD,
  REQUEST_FIELDS.WorkFlowJSON,
  "Created",
  "Author/Id",
  "Author/Title",
  "Author/EMail",
  "Initiator/Id",
  "Initiator/Title",
  "Initiator/EMail",
].join(",");

const ITEM_SELECT = [
  "Id",
  "Modified",
  ITEM_FIELDS.MaterialCode,
  ITEM_FIELDS.MaterialDescription,
  ITEM_FIELDS.RocaGlobalCode,
  ITEM_FIELDS.ProductGroupMG2,
  ITEM_FIELDS.ProductCategoryMG3,
  ITEM_FIELDS.ProductTypeMG4,
  ITEM_FIELDS.ProductSourceMG5,
  ITEM_FIELDS.ColorMGP1A,
  ITEM_FIELDS.ProductRangeMGP2A,
  ITEM_FIELDS.ProductSubCategoryMGP3A,
  ITEM_FIELDS.MaterialGroup,
  ITEM_FIELDS.ExtMaterialGroup,
  ITEM_FIELDS.ProductSegment,
  ITEM_FIELDS.TaxClassification,
  ITEM_FIELDS.ClassNumberPcsName,
  ITEM_FIELDS.HSNCode,
  ITEM_FIELDS.Weight,
  ITEM_FIELDS.UOM,
  ITEM_FIELDS.SAP,
  ITEM_FIELDS.IsDeleted,
  ITEM_FIELDS.RequestGeneralInfoId,
].join(",");

const REQUEST_EXPAND = "Author,Initiator";

export interface INpdReportRow extends Record<string, unknown> {
  id: string;
  reportNumber: string;
  createdBy: string;
  createdByEmail: string;
  /** Initiator email when stored, otherwise Author. Used only for access. */
  ownerEmail: string;
  /** Rework status or a rework step with nothing still pending. */
  isRework: boolean;
  isDraft: boolean;
  /** Pending with MIS, approved after VH, or rejected by MIS. Hidden while still with VH. */
  visibleToMis: boolean;
  createdDate: string;
  createdAt: number;
  brand: string;
  materialType: string;
  plantSource: string;
  materialCode: string;
  materialDescription: string;
  rocaGlobalCode: string;
  productGroupMg2: string;
  productCategoryMg3: string;
  productTypeMg4: string;
  productSourceMg5: string;
  colorMgp1a: string;
  productRangeMgp2a: string;
  productSubCategoryMgp3a: string;
  materialGroup: string;
  extMaterialGroup: string;
  productSegment: string;
  taxClassification: string;
  classNumberPcsName: string;
  hsnCode: string;
  weightKg: string;
  uom: string;
  status: string;
  pendingWith: string;
  pendingWithEmail: string;
  posted: string;
  postedDate: string;
}

export interface INpdReportFilters {
  year: string;
  brand: string;
  materialType: string;
  fromDate: Date | null;
  toDate: Date | null;
  requestId: string;
}

export const EMPTY_NPD_REPORT_FILTERS: INpdReportFilters = {
  year: "",
  brand: "",
  materialType: "",
  fromDate: null,
  toDate: null,
  requestId: "",
};

export const NPD_REPORT_COLUMNS: ReadonlyArray<{
  field: keyof INpdReportRow & string;
  header: string;
  minWidth: string;
}> = [
  { field: "reportNumber", header: "Report Number", minWidth: "11rem" },
  { field: "createdBy", header: "Created By", minWidth: "10rem" },
  { field: "createdDate", header: "Created Date", minWidth: "8rem" },
  { field: "brand", header: "Brand(MG1)", minWidth: "9rem" },
  { field: "materialType", header: "Material Type", minWidth: "11rem" },
  { field: "plantSource", header: "Plant/Source", minWidth: "8rem" },
  { field: "materialCode", header: "Material Code", minWidth: "10rem" },
  {
    field: "materialDescription",
    header: "Material Description",
    minWidth: "14rem",
  },
  { field: "rocaGlobalCode", header: "CMA / Global code", minWidth: "10rem" },
  {
    field: "productGroupMg2",
    header: "Product Group (MG2)",
    minWidth: "12rem",
  },
  {
    field: "productCategoryMg3",
    header: "Product Category (MG3)",
    minWidth: "12rem",
  },
  { field: "productTypeMg4", header: "Product Type (MG4)", minWidth: "12rem" },
  {
    field: "productSourceMg5",
    header: "Product Source (MG5)",
    minWidth: "12rem",
  },
  { field: "colorMgp1a", header: "Color (MGP1A)", minWidth: "9rem" },
  {
    field: "productRangeMgp2a",
    header: "Product Range (MGP2A)",
    minWidth: "12rem",
  },
  {
    field: "productSubCategoryMgp3a",
    header: "Product Sub Category (MGP3A)",
    minWidth: "14rem",
  },
  {
    field: "materialGroup",
    header: "Business / Material Group",
    minWidth: "13rem",
  },
  {
    field: "extMaterialGroup",
    header: "Ext. Material Group",
    minWidth: "12rem",
  },
  { field: "productSegment", header: "Product Segment", minWidth: "10rem" },
  {
    field: "taxClassification",
    header: "Tax Classification",
    minWidth: "11rem",
  },
  {
    field: "classNumberPcsName",
    header: "Class number (PCS Name)",
    minWidth: "13rem",
  },
  { field: "hsnCode", header: "HSN Code", minWidth: "8rem" },
  { field: "weightKg", header: "Weight (Kg)", minWidth: "7rem" },
  { field: "uom", header: "UOM", minWidth: "6rem" },
  { field: "status", header: "Status", minWidth: "14rem" },
  { field: "pendingWith", header: "Current Approver", minWidth: "11rem" },
  { field: "posted", header: "SAP Status", minWidth: "7rem" },
  { field: "postedDate", header: "SAP Posted Date", minWidth: "8rem" },
];

/**
 * One catalog read per list, same shape as the working NPD request and
 * Item Details queries. SPReadItems already continues by Id when a list
 * exceeds the 5000-row page. Do not $expand a lookup unless its child
 * fields are selected — that is what rejected the previous item query.
 */
async function readCatalog(params: {
  listName: string;
  select: string;
  expand?: string;
}): Promise<Record<string, unknown>[]> {
  return (await SPServices.SPReadItems({
    Listname: params.listName,
    Select: params.select,
    Expand: params.expand,
    Orderby: "Id",
    Orderbydecorasc: true,
    Topcount: ROW_LIMIT,
  })) as Record<string, unknown>[];
}

function textOf(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }
  if (Array.isArray(value)) {
    return value
      .map((entry) => textOf(entry))
      .filter(Boolean)
      .join(", ");
  }
  if (typeof value === "object") {
    const record = value as Record<string, unknown>;
    if (Array.isArray(record.results)) {
      return textOf(record.results);
    }
    return String(
      record.Title ?? record.LookupValue ?? record.Value ?? "",
    ).trim();
  }
  const text = String(value).trim();
  if (
    !text ||
    text.toLowerCase() === "null" ||
    text.toLowerCase() === "undefined"
  ) {
    return "";
  }
  return text;
}

function personTitle(value: unknown): string {
  const people = flattenPersonField(value);
  const titles = people
    .map((person) => String(person.Title ?? person.title ?? "").trim())
    .filter(Boolean);
  return titles.join(", ");
}

function personEmail(value: unknown): string {
  return extractPersonEmails(value)[0] || "";
}

function formatReportDate(value: unknown): string {
  const raw = String(value ?? "").trim();
  if (!raw) {
    return "";
  }
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${date.getFullYear()}`;
}

function timeOf(value: unknown): number {
  const date = new Date(String(value ?? ""));
  const time = date.getTime();
  return Number.isFinite(time) ? time : 0;
}

function isSapPosted(value: unknown): boolean {
  if (value === true || value === 1) {
    return true;
  }
  const normalized = String(value ?? "")
    .trim()
    .toLowerCase();
  return normalized === "yes" || normalized === "true" || normalized === "1";
}

function requestIdOf(item: Record<string, unknown>): number {
  const direct = Number(item[ITEM_FIELDS.RequestGeneralInfoId]);
  if (Number.isFinite(direct) && direct > 0) {
    return direct;
  }
  const lookup = item[ITEM_FIELDS.RequestGeneralInfo];
  if (lookup && typeof lookup === "object") {
    const id = Number((lookup as Record<string, unknown>).Id);
    if (Number.isFinite(id) && id > 0) {
      return id;
    }
  }
  return 0;
}

function splitEmails(value: string): string[] {
  return value
    .split(/[;,]/)
    .map((email) => normalizeEmail(email))
    .filter(Boolean);
}

async function loadPendingNameByEmail(): Promise<Map<string, string>> {
  const names = new Map<string, string>();
  try {
    const rows = await ensureApproversMasterRows();
    rows.forEach((row) => {
      if (isDeletedYesFlag(row.IsDelete ?? row.IsDeleted)) {
        return;
      }
      const people = flattenPersonField(row.Users ?? row.User);
      people.forEach((person) => {
        const title = String(person.Title ?? person.title ?? "").trim();
        extractPersonEmails(person).forEach((email) => {
          const key = normalizeEmail(email);
          if (key && title && !names.has(key)) {
            names.set(key, title);
          }
        });
      });
    });
  } catch {
    return names;
  }
  return names;
}

function isReportRework(status: string, workflowJson: unknown): boolean {
  const normalized = status.trim().toLowerCase();
  if (
    normalized === Config.Status.Rework.toLowerCase() ||
    normalized === "in rework"
  ) {
    return true;
  }

  const steps = parseWorkflowJson(workflowJson);
  const rework = Config.WorkflowStepStatus.Rework.toLowerCase();
  const pending = Config.WorkflowStepStatus.Pending.toLowerCase();
  const hasReworkStep = steps.some(
    (step) => (step.Status || "").trim().toLowerCase() === rework,
  );
  const hasPending = steps.some(
    (step) => (step.Status || "").trim().toLowerCase() === pending,
  );
  return hasReworkStep && !hasPending;
}

/** Same stage rule as the NPD lists: MIS sees a request only after it leaves VH. */
function isVisibleToMisCoordinator(
  status: string,
  workflowJson: unknown,
): boolean {
  const normalized = status.trim().toLowerCase();
  const steps = parseWorkflowJson(workflowJson);
  const isPending = normalized === Config.Status.Pending.toLowerCase();
  const isRejected = normalized === Config.Status.Rejected.toLowerCase();

  if (
    isPending &&
    isVhMarketingManagerWorkflowRole(getFirstPendingApproverRole(steps))
  ) {
    return false;
  }
  if (isRejected) {
    const rejectedRole = getRejectedApproverRole(steps).trim().toLowerCase();
    return rejectedRole === Config.Roles.MisCoordinator.toLowerCase();
  }
  return true;
}

function formatReportStatus(status: string, workflowJson: unknown): string {
  const normalized = status.trim().toLowerCase();
  const steps = parseWorkflowJson(workflowJson);

  if (normalized === Config.Status.Pending.toLowerCase()) {
    const role = getFirstPendingApproverRole(steps);
    if (isVhMarketingManagerWorkflowRole(role)) {
      return FieldLabels.PendingWithVh;
    }
    if (isMisCoordinatorWorkflowRole(role)) {
      return FieldLabels.PendingWithMisCoordinator;
    }
    return role
      ? `${FieldLabels.PendingWithPrefix} ${role}`
      : Config.Status.Pending;
  }

  if (
    normalized === Config.Status.Rework.toLowerCase() ||
    normalized === "in rework"
  ) {
    return FieldLabels.InRework;
  }

  return status.trim();
}

function pendingWithPerson(
  request: Record<string, unknown>,
  namesByEmail: ReadonlyMap<string, string>,
  createdBy: string,
  createdByEmail: string,
): { name: string; email: string } {
  const steps = parseWorkflowJson(request[REQUEST_FIELDS.WorkFlowJSON]);
  const pending = getFirstPendingApproverStep(steps);
  if (!pending) {
    const status = String(request[REQUEST_FIELDS.Status] ?? "")
      .trim()
      .toLowerCase();
    if (
      status === Config.Status.Draft.toLowerCase() ||
      status === Config.Status.Rework.toLowerCase() ||
      status === "in rework"
    ) {
      return {
        name: createdBy || "-",
        email: createdBy ? createdByEmail : "",
      };
    }
    return { name: "-", email: "" };
  }

  const emails = Array.from(new Set(splitEmails(pending.UserEmail)));
  const names = emails
    .map((email) => namesByEmail.get(email) || email)
    .filter(Boolean);
  return {
    name: names.length ? names.join(", ") : "-",
    email: emails[0] || "",
  };
}

function mapReportRows(
  requests: Record<string, unknown>[],
  items: Record<string, unknown>[],
  namesByEmail: ReadonlyMap<string, string>,
): INpdReportRow[] {
  const requestsById = new Map<number, Record<string, unknown>>();
  requests.forEach((request) => {
    if (isDeletedYesFlag(request[SOFT_DELETE_FIELD])) {
      return;
    }
    const id = Number(request.Id ?? request.ID);
    if (id > 0) {
      requestsById.set(id, request);
    }
  });

  const rows: INpdReportRow[] = [];
  items.forEach((item) => {
    if (isDeletedYesFlag(item[ITEM_FIELDS.IsDeleted])) {
      return;
    }
    const request = requestsById.get(requestIdOf(item));
    if (!request) {
      return;
    }
    const authorTitle = personTitle(request.Author);
    const initiatorTitle = personTitle(request.Initiator);
    const createdBy = authorTitle || initiatorTitle;
    const createdByEmail = authorTitle
      ? personEmail(request.Author)
      : personEmail(request.Initiator);
    const ownerEmail =
      personEmail(request.Initiator) || personEmail(request.Author);
    const pending = pendingWithPerson(
      request,
      namesByEmail,
      createdBy,
      createdByEmail,
    );
    const posted = isSapPosted(item[ITEM_FIELDS.SAP]);
    const requestStatus = String(request[REQUEST_FIELDS.Status] ?? "").trim();
    const itemId = Number(item.Id ?? item.ID) || rows.length + 1;
    rows.push({
      id: String(itemId),
      reportNumber: textOf(request.Title),
      createdBy,
      createdByEmail,
      ownerEmail,
      isRework: isReportRework(
        requestStatus,
        request[REQUEST_FIELDS.WorkFlowJSON],
      ),
      isDraft:
        requestStatus.toLowerCase() === Config.Status.Draft.toLowerCase(),
      visibleToMis: isVisibleToMisCoordinator(
        requestStatus,
        request[REQUEST_FIELDS.WorkFlowJSON],
      ),
      createdDate: formatReportDate(request.Created),
      createdAt: timeOf(request.Created),
      brand: textOf(request[REQUEST_FIELDS.Brand]),
      materialType: textOf(request[REQUEST_FIELDS.MaterialType]),
      plantSource: textOf(request[REQUEST_FIELDS.Plant]),
      materialCode: textOf(item[ITEM_FIELDS.MaterialCode]),
      materialDescription: textOf(item[ITEM_FIELDS.MaterialDescription]),
      rocaGlobalCode: textOf(item[ITEM_FIELDS.RocaGlobalCode]),
      productGroupMg2: textOf(item[ITEM_FIELDS.ProductGroupMG2]),
      productCategoryMg3: textOf(item[ITEM_FIELDS.ProductCategoryMG3]),
      productTypeMg4: textOf(item[ITEM_FIELDS.ProductTypeMG4]),
      productSourceMg5: textOf(item[ITEM_FIELDS.ProductSourceMG5]),
      colorMgp1a: textOf(item[ITEM_FIELDS.ColorMGP1A]),
      productRangeMgp2a: textOf(item[ITEM_FIELDS.ProductRangeMGP2A]),
      productSubCategoryMgp3a: textOf(
        item[ITEM_FIELDS.ProductSubCategoryMGP3A],
      ),
      materialGroup: textOf(item[ITEM_FIELDS.MaterialGroup]),
      extMaterialGroup: textOf(item[ITEM_FIELDS.ExtMaterialGroup]),
      productSegment: textOf(item[ITEM_FIELDS.ProductSegment]),
      taxClassification: textOf(item[ITEM_FIELDS.TaxClassification]),
      classNumberPcsName: textOf(item[ITEM_FIELDS.ClassNumberPcsName]),
      hsnCode: textOf(item[ITEM_FIELDS.HSNCode]),
      weightKg: textOf(item[ITEM_FIELDS.Weight]),
      uom: textOf(item[ITEM_FIELDS.UOM]),
      status: formatReportStatus(
        requestStatus,
        request[REQUEST_FIELDS.WorkFlowJSON],
      ),
      pendingWith: pending.name,
      pendingWithEmail: pending.email,
      posted: posted ? "Posted" : "Pending",
      postedDate: posted ? formatReportDate(item.Modified) || "-" : "-",
    });
  });

  rows.sort((left, right) => {
    const requestCompare = left.reportNumber.localeCompare(right.reportNumber);
    if (requestCompare !== 0) {
      return requestCompare;
    }
    return Number(left.id) - Number(right.id);
  });
  return rows;
}

/** One catalog load of requests and item lines. Filters stay in the browser. */
export async function fetchNpdReportRows(): Promise<INpdReportRow[]> {
  const [requests, items, namesByEmail] = await Promise.all([
    readCatalog({
      listName: REQUEST_LIST(),
      select: REQUEST_SELECT,
      expand: REQUEST_EXPAND,
    }),
    readCatalog({
      listName: ITEM_LIST(),
      select: ITEM_SELECT,
    }),
    loadPendingNameByEmail(),
  ]);
  return mapReportRows(requests, items, namesByEmail);
}

export interface INpdReportAccess {
  assignedRoles: readonly string[];
  npdInitiatorBrands: readonly string[];
  npdVhMarketingManagerBrands: readonly string[];
  userEmail: string;
}

function sameText(left: string, right: string): boolean {
  return left.trim().toLowerCase() === right.trim().toLowerCase();
}

function brandKeys(brands: readonly string[]): Set<string> {
  const keys = new Set<string>();
  brands.forEach((brand) => {
    const key = brand.trim().toLowerCase();
    if (key) {
      keys.add(key);
    }
  });
  return keys;
}

/**
 * Admin sees every non-Draft status, including Rework. MIS sees requests that have reached MIS, except Draft and Rework.
 * Initiator sees only requests they created on their brands. VH-Marketing
 * Manager sees their brand requests except Rework. Combined roles are a union,
 * with Admin and MIS taking the wider scope above.
 */
export function filterNpdReportRowsByAccess(
  rows: readonly INpdReportRow[],
  access: INpdReportAccess,
): INpdReportRow[] {
  const roles = access.assignedRoles;
  if (hasRole(roles, Config.Roles.Admin)) {
    return rows.filter((row) => !row.isDraft);
  }

  if (hasRole(roles, Config.Roles.MisCoordinator)) {
    return rows.filter(
      (row) => !row.isDraft && !row.isRework && row.visibleToMis,
    );
  }

  const login = normalizeEmail(access.userEmail);
  const initiatorBrands = brandKeys(access.npdInitiatorBrands);
  const vhBrands = brandKeys(access.npdVhMarketingManagerBrands);
  const isInitiator = hasRole(roles, Config.Roles.Initiator);
  const isVh = hasRole(roles, Config.Roles.VhMarketingManager);

  return rows.filter((row) => {
    const brand = row.brand.trim().toLowerCase();
    if (
      isInitiator &&
      !row.isDraft &&
      initiatorBrands.has(brand) &&
      login &&
      normalizeEmail(row.ownerEmail) === login
    ) {
      return true;
    }
    if (isVh && vhBrands.has(brand) && !row.isDraft && !row.isRework) {
      return true;
    }
    return false;
  });
}

function startOfDay(date: Date): number {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next.getTime();
}

function endOfDay(date: Date): number {
  const next = new Date(date);
  next.setHours(23, 59, 59, 999);
  return next.getTime();
}

export function filterNpdReportRows(
  rows: readonly INpdReportRow[],
  filters: INpdReportFilters,
): INpdReportRow[] {
  const from = filters.fromDate ? startOfDay(filters.fromDate) : null;
  const to = filters.toDate ? endOfDay(filters.toDate) : null;

  return rows.filter((row) => {
    if (
      filters.year &&
      String(new Date(row.createdAt).getFullYear()) !== filters.year
    ) {
      return false;
    }
    if (filters.brand && !sameText(row.brand, filters.brand)) {
      return false;
    }
    if (
      filters.materialType &&
      !sameText(row.materialType, filters.materialType)
    ) {
      return false;
    }
    if (filters.requestId && !sameText(row.reportNumber, filters.requestId)) {
      return false;
    }
    if (from !== null && row.createdAt < from) {
      return false;
    }
    if (to !== null && row.createdAt > to) {
      return false;
    }
    return true;
  });
}

export function distinctReportOptions(
  rows: readonly INpdReportRow[],
  field: "brand" | "materialType" | "reportNumber",
): { label: string; value: string }[] {
  const values = new Set<string>();
  rows.forEach((row) => {
    const value = row[field].trim();
    if (value) {
      values.add(value);
    }
  });
  return Array.from(values)
    .sort((left, right) => left.localeCompare(right))
    .map((value) => ({ label: value, value }));
}

export function reportYearOptions(
  rows: readonly INpdReportRow[],
): { label: string; value: string }[] {
  const years = new Set<string>();
  rows.forEach((row) => {
    if (!row.createdAt) {
      return;
    }
    years.add(String(new Date(row.createdAt).getFullYear()));
  });
  return Array.from(years)
    .sort((left, right) => Number(right) - Number(left))
    .map((year) => ({ label: year, value: year }));
}
