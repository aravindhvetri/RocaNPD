import { NAV_SECTIONS } from "./navigationConfig";

export const ListNames = {
  LookupType: "NPD_LookupType",
  Lookup: "NPD_Lookup",
  BrandMaterialExtension: "NPD_BrandMaterialExtensionMaster",
  WorkflowConfig: "NPD_WorkflowConfig",
  NpdRequest: "NPD_Request",
  NpdItemDetails: "NPD_ItemDetails",
  NpdApproverComments: "NPD_ApproverComments",
  MaterialGroupConfig: "NPD_MaterialGroupConfig",
  MaterialGroupRequests: "NPD_MaterialGroupRequests",
  MaterialGroupAuditLogs: "NPD_MaterialGroupAuditLogs",
  MaterialMaster: "NPD_MaterialMaster",
} as const;

export const RocaMasterListNames = {
  BrandMaster: "BrandMaster",
  PlantMaster: "PlantMaster",
  RoleMaster: "RoleMaster",
  ApproversMaster: "ApproversMaster",
} as const;

/** System lookup Title values on ROCA ApproversMaster. */
export const ApproverSystems = {
  NewProductDevelopment: "New Product Development",
  NewMaterialGroup: "New Material Group",
} as const;

/** System lookup Title on ROCA ApproversMaster for NPD initiator brand scope. */
export const NpdApproverSystems = {
  NewProductDevelopment: ApproverSystems.NewProductDevelopment,
} as const;

/** SharePoint groups on the NPD site used for permission resolution. */
export const SharePointGroups = {
  Admins: "Admins",
} as const;

/** NPD Request Material Type choices (General Information). */
export const NpdMaterialTypes = {
  OwnManufactureProducts: "Own Manufacture Products",
  TradedProducts: "Traded Products",
} as const;

/**
 * True for Own Manufacture Products, including the singular label and older
 * NPD_Request material-type values that mean the same thing.
 */
export function isOwnManufactureProductsMaterialType(
  materialType: string | null | undefined,
): boolean {
  const normalized = (materialType || "").trim().toLowerCase();
  if (!normalized) {
    return false;
  }
  return (
    normalized === NpdMaterialTypes.OwnManufactureProducts.toLowerCase() ||
    normalized === "own manufacture product" ||
    normalized === "own manufactured products" ||
    normalized === "own manufactured product"
  );
}

/**
 * Maps older own-manufacture labels to Own Manufacture Products for UI
 * and subsequent saves.
 */
export function normalizeNpdMaterialTypeLabel(
  materialType: string | null | undefined,
): string {
  const raw = (materialType || "").trim();
  if (!raw) {
    return "";
  }
  if (isOwnManufactureProductsMaterialType(raw)) {
    return NpdMaterialTypes.OwnManufactureProducts;
  }
  return raw;
}

/** PlantMaster filters for Own Manufacture Products Plant / Source dropdown. */
export const NpdPlantSourceFilters = {
  FactoryPlantType: "Factory",
  ActiveYes: "Yes",
} as const;

/** Traded Products Plant / Source choices (from lookup master / BRD). */
export const NpdTradedPlantSources = {
  Imported: "Imported",
  Domestic: "Domestic",
} as const;

/** MIS Other Details — Plant Code for all Traded Products. */
export const NpdMisPlantCodes = {
  TradedWarehouse: "CCWH",
} as const;

/** MIS Other Details — Valuation Class display values (saved to NPD_Request). */
export const NpdValuationClasses = {
  OwnManufactureProducts: "6000",
  TradedDomestic: "5000",
  TradedImported: "5100",
} as const;

/** MIS Other Details — Class Type is always this value. */
export const NpdMisClassTypeDefault = "001";

/**
 * Material Master creation API (`createZMatMast`).
 * Development: RINNPDDEV / QAS. Production: RINNPD / PRD.
 */
export const SapMaterialMasterApi = {
  DevelopmentUrl:
    "https://qasqr.parrywarevendorportal.com/vendorcreation/zMatMast/createZMatMast",
  ProductionUrl:
    "https://prdqr.parrywarevendorportal.com/vendorcreation/zMatMast/createZMatMast",
} as const;

/** Lookup Type Title used for Profit Center dropdown options. */
export const NpdMisLookupTypes = {
  ProfitCenter: "Profit Center",
} as const;

/**
 * Legacy brand list (Roca Global Code used to be brand-gated).
 * Item Details now shows CMA / Global code for every brand.
 */
export const NpdRocaGlobalCodeBrands = ["Roca", "Laufen", "Armani"] as const;

export const WorkflowRequestTypes = {
  NpdRequest: "NPD Request",
  MgRequest: "MG Request",
} as const;

export const WorkflowSystems = {
  Npd: "NPD",
  Mg: "MG",
} as const;

export const WorkflowDefaults = {
  NpdStartRole: "Initiator",
  MgStartRole: "Initiator",
  MgNextRole: "Consultant",
} as const;

/** Roles excluded from NPD Request Next Role dropdown (e.g. MG-only roles). */
export const WorkflowNpdExcludedNextRoles = [
  WorkflowDefaults.MgNextRole,
] as const;

/** Shared request and material-group status values. */
export const Status = {
  Draft: "Draft",
  Pending: "Pending",
  Approved: "Approved",
  Rework: "Rework",
  Rejected: "Rejected",
  Completed: "Completed",
} as const;

export const WorkflowStepStatus = {
  Pending: Status.Pending,
  Approved: Status.Approved,
  Rework: Status.Rework,
  Rejected: Status.Rejected,
} as const;

/** Audit-log action values stored on Material Group requests. */
export const AuditActions = {
  Initiated: "Initiated",
  Resubmit: "Resubmit",
} as const;

export const LibraryNames = {
  NPDTemplates: "NPD_Templates",
} as const;

export const TemplateTypes = {
  LookupType: "Lookup Type",
  Lookup: "Lookup",
  NpdItemDetails: "NPDItemDetails",
  NpdApprovalEmail: "NPD Approval Email",
} as const;

export const NpdRequestIdFormat = {
  /**
   * New format: `{BrandCode}-YYYY-MM-DD-#####` (BrandCode from ROCA BrandMaster).
   * Legacy `NPD-YYYY-###` titles remain recognized for existing requests.
   */
  Prefix: "NPD-",
  PadLength: 5,
  BrandCodeField: "BrandCode",
} as const;

export const MgRequestIdFormat = {
  Prefix: "MG-",
  PadLength: 3,
} as const;

export const NpdItemImport = {
  MultiValueSeparator: "; ",
} as const;

/**
 * Attachment on NPD_Request used to recover Item Details after a mid-save
 * network failure. Cleared after a successful Save Draft / Submit.
 */
export const NpdItemDetailsBackup = {
  FileName: "NpdItemDetailsBackup.json",
} as const;

export const MaterialMasterItemTypes = {
  Existing: "Old",
  New: "New",
} as const;

export const MaterialMasterUi = {
  /** DataTable page size (client-side only). */
  PageSize: 50,
  /**
   * Max rows per SharePoint CAML catalog request (list view threshold).
   * UI still pages at {@link PageSize}; filters run on the fetched set.
   */
  CatalogFetchRowLimit: 5000,
} as const;

/**
 * Max items per SharePoint `$batch` mutate (add/update/delete).
 * Used by Lookup import, Item Details submit/resubmit, and Material Master inserts.
 */
export const SharePointMutateBatchSize = 100;

export const ThemeColors = {
  Primary: "#1d4e56",
} as const;

export const NpdEmail = {
  HeaderBackground: "#3F51B5",
  HeaderColor: "#ffffff",
  LogoContentId: "rocaLogo",
  LabelBackground: "#f7f3c8",
  BorderColor: "#d0d0d0",
  ApproveBackground: "#1e7a32",
  ReworkBackground: "#d97706",
  RejectBackground: "#c0392b",
  ButtonColor: "#ffffff",
  QueryAction: "action",
} as const;

/** Standalone NPDApproverMail page (email Approve / Rework / Reject). */
export const NpdApproverMail = {
  /** Page file under the current web's Site Pages library (tenant/site come from SPFx context). */
  PageFileName: "NPDApproverMail.aspx",
  /** Relative library folder under the current web. */
  SitePagesFolder: "SitePages",
  QueryRequestId: "RequestID",
  QueryAction: "Action",
} as const;

export const NpdFormQuery = {
  Mode: "mode",
  View: "view",
  Edit: "edit",
  From: "from",
  /** Active side-nav role context (`?as=Initiator`). */
  ViewAs: "as",
} as const;

export const NpdFormFrom = {
  All: "all",
  Pending: "pending",
  Approved: "approved",
  DraftRework: "draft-rework",
} as const;

/** Item Details DataTable page size. Pagination shows only when there are more rows. */
export const NpdItemDetailsPageSize = 15;

export const FieldNames = {
  LookupType: {
    Title: "Title",
    /** Yes/No — drives Item Details mandatory validation. */
    Required: "Required",
  },
  Lookup: {
    /** Lookup Name in the UI — there is no LookupName column. */
    Title: "Title",
    LookupTypeId: "LookupTypeId",
    /** Lookup to NPD_LookupType; read Title via Expand. */
    LookupType: "LookupType",
    LookupCode: "LookupCode",
  },
  BrandMaterialExtension: {
    Title: "Title",
    Plant: "Plant",
  },
  WorkflowConfig: {
    Title: "Title",
    CurrentRole: "CurrentRole",
    NextRole: "NextRole",
  },
  NpdRequest: {
    Title: "Title",
    Brand: "Brand",
    MaterialType: "MaterialType",
    Plant: "Plant",
    Status: "Status",
    WorkFlowJSON: "WorkFlowJSON",
    /** Active Item Details line count — drives Products column on list pages. */
    ItemDetailsCount: "ItemDetailsCount",
    PlantCode: "PlantCode",
    StorageLocation: "StorageLocation",
    ProfitCenter: "ProfitCenter",
    MRPGroup: "MRPGroup",
    MRPController: "MRPController",
    ValuationClass: "ValuationClass",
    ClassType: "ClassType",
    MaterialExtension: "MaterialExtension",
    ImpGroup: "ImpGroup",
    /** Person field. REST write uses `InitiatorId`. */
    Initiator: "Initiator",
    InitiatorId: "InitiatorId",
  },
  NpdItemDetails: {
    Title: "Title",
    RocaGlobalCode: "RocaGlobalCode",
    MaterialCode: "MaterialCode",
    MaterialDescription: "MaterialDescription",
    ProductGroupMG2: "ProductGroupMG2",
    ProductCategoryMG3: "ProductCategoryMG3",
    ProductTypeMG4: "ProductTypeMG4",
    ProductSourceMG5: "ProductSourceMG5",
    ColorMGP1A: "ColorMGP1A",
    ProductRangeMGP2A: "ProductRangeMGP2A",
    ProductSubCategoryMGP3A: "ProductSubCategoryMGP3A",
    MaterialGroup: "MaterialGroup",
    ExtMaterialGroup: "ExtMaterialGroup",
    ProductSegment: "ProductSegment",
    TaxClassification: "TaxClassification",
    ClassNumberPcsName: "ClassNumberPCS_x0020_Name",
    HSNCode: "HSNCode",
    Weight: "Weight",
    UOM: "UOM",
    /** Yes/No. True after this line has been accepted by the SAP Material Master API. */
    SAP: "SAP",
    /** Yes/No soft-delete. Active Item Details queries use IsDeleted = false. */
    IsDeleted: "IsDeleted",
    RequestGeneralInfo: "RequestGeneralInfo",
    RequestGeneralInfoId: "RequestGeneralInfoId",
  },
  NpdApproverComments: {
    Title: "Title",
    Comments: "Comments",
    /** Person field display/internal name is `User`; REST write uses `UserId`. */
    User: "User",
    UserId: "UserId",
    Role: "Role",
    NPDRequest: "NPDRequest",
    NPDRequestId: "NPDRequestId",
    ActionVia: "ActionVia",
    Action: "Action",
  },
  MaterialGroupConfig: {
    Title: "Title",
    RelatedFields: "RelatedFields",
  },
  MaterialGroupRequests: {
    Title: "Title",
    Code: "Code",
    Description: "Description",
    MaterialGroupConfig: "MaterialGroupConfig",
    MaterialGroupConfigId: "MaterialGroupConfigId",
    RequestsJSON: "RequestsJSON",
    Status: "Status",
    Initiator: "Initiator",
    InitiatorId: "InitiatorId",
    /** Material Master catalog columns on the same list. */
    MaterialCode: "MaterialCode",
    MaterialType: "MaterialType",
    MaterialDescription: "MaterialDescription",
    BrandCode: "BrandCode",
    Brand: "Brand",
    ProductGroupMG2Code: "ProductGroupMG2Code",
    ProductGroupMG2: "ProductGroupMG2",
    ProductCategoryMG3Code: "ProductCategoryMG3Code",
    ProductCategoryMG3: "ProductCategoryMG3",
    ProductTypeMG4Code: "ProductTypeMG4Code",
    ProductTypeMG4: "ProductTypeMG4",
    ProductSourceMG5Code: "ProductSourceMG5Code",
    ProductSourceMG5: "ProductSourceMG5",
    ColorMG1ACode: "ColorMG1ACode",
    ColorMG1A: "ColorMG1A",
    ProductRangeMGP2ACode: "ProductRangeMGP2ACode",
    ProductRangeMGP2A: "ProductRangeMGP2A",
    ProductSubCategoryMGP3ACode: "ProductSubCategoryMGP3ACode",
    ProductSubCategoryMGP3A: "ProductSubCategoryMGP3A",
    MaterialGroupCode: "MaterialGroupCode",
    MaterialGroup: "Material / Business group",
    ExtMaterialGroupCode: "ExtMaterialGroupCode",
    ExtMaterialGroup: "ExtMaterialGroup",
    ProductSegmentCode: "ProductSegmentCode",
    ProductSegment: "ProductSegment",
    TaxClassificationCode: "TaxClassificationCode",
    TaxClassification: "TaxClassification",
    ClassPCSCode: "ClassPCSCode",
    ClassPCS: "ClassPCS",
    HSNCode: "HSNCode",
    Weight: "Weight",
    UOMCode: "UOMCode",
    UOM: "UOM",
    ItemType: "ItemType",
    NPDRequest: "NPDRequest",
    NPDRequestId: "NPDRequestId",
  },
  MaterialGroupAuditLogs: {
    Title: "Title",
    Comments: "Comments",
    MaterialGroupRequests: "MaterialGroupRequests",
    MaterialGroupRequestsId: "MaterialGroupRequestsId",
    Consultant: "Consultant",
    ConsultantId: "ConsultantId",
    Role: "Role",
    ActionVia: "ActionVia",
    Action: "Action",
  },
} as const;

/**
 * Shared action / button labels. Prefer `Config.Add`, `Config.Edit`, etc.
 * (or `Config.ActionLabels.*`) over hardcoded UI strings.
 */
export const ActionLabels = {
  Add: "Add",
  AddNew: "Add New",
  Edit: "Edit",
  Update: "Update",
  Cancel: "Cancel",
  Delete: "Delete",
  ConfirmDelete: "Confirm Delete",
  View: "View",
  Close: "Close",
  Yes: "Yes",
  No: "No",
  Submit: "Submit",
  Save: "Save",
  SaveAsDraft: "Save as Draft",
  Import: "Import",
  Export: "Export",
  Rework: "Rework",
  Reject: "Reject",
  Approve: "Approve",
  Complete: "Complete",
} as const;

export const FieldLabels = {
  LookupTypeName: "Lookup Type Name",
  LookupTypeRequired: "Is This Field Mandatory ?",
  /** Excel / list column header for NPD_LookupType.Required. */
  Required: "Required",
  LookupType: "Lookup Type",
  LookupName: "Lookup Name",
  LookupCode: "Lookup Code",
  Brand: "Brand",
  BrandMg1: "Brand (MG1)",
  MaterialType: "Material Type",
  Plant: "Plant",
  PlantSource: "Plant / Source",
  PlantCode: "Plant Code",
  StorageLocation: "Storage Location",
  ProfitCenter: "Profit Center",
  MRPGroup: "MRP Group",
  MRPController: "MRP Controller",
  ValuationClass: "Valuation Class",
  ClassType: "Class Type",
  MaterialExtension: "Material Extension",
  ExpImpGroup: "Exp/Imp Group",
  RequestType: "Request Type",
  CurrentRole: "Current Role",
  NextRole: "Next Role",
  ApprovalChain: "Approval Chain",
  WorkflowSteps: "Workflow Steps",
  Workflow: "Workflow",
  WorkflowStatus: "Workflow Status",
  WorkflowRole: "Workflow Role",
  WorkflowNotCreated: "Workflow has not been created for this request.",
  EditingRestricted: "Editing Restricted",
  DraftSaved: "Draft Saved",
  Editing: "Editing",
  Submitted: "Submitted",
  GoToDashboard: "Go to Dashboard",
  ReloadPage: "Reload Page",
  EditingRestrictedHelp:
    "To prevent data corruption, duplicate submissions, or stale overwrites, further actions on this tab have been locked.",
  Name: "Name",
  Role: "Role",
  Initiated: "Initiated",
  Approver: "Approver",
  CurrentApprover: "Current Approver",
  PendingWithVh: "Pending with VH-Marketing Manager",
  PendingWithMisCoordinator: "Pending with MIS Coordinator",
  PendingWithPrefix: "Pending with",
  NoRecordsFound: "No Records Found",
  NoRequestsFound: "No Requests Found",
  NoItemsFound: "No Items Found",
  Status: "Status",
  CreatedDate: "Submitted Date",
  RequestId: "Request ID",
  TitleProjectName: "Title / Project Name",
  Products: "Products",
  Actions: "Actions",
  AllStatuses: "All Statuses",
  AllBrands: "All Brands",
  InRework: "Rework",
  InReworkCard: "In Rework",
  InReworkOrDrafts: "In Rework / Drafts",
  Export: "Export",
  RocaGlobalCode: "CMA / Global code",
  MaterialCode: "Material Code",
  ConfiguredMasters: "Configured Masters",
  EntriesCount: "Entries Count",
  Initiator: "Initiator",
  LineItemsAdded: "Line Items Added",
  MaterialDescription: "Material Description",
  ProductGroupMg2: "Product Group (MG2)",
  ProductCategoryMg3: "Product Category (MG3)",
  ProductTypeMg4: "Product Type (MG4)",
  ProductSourceMg5: "Product Source (MG5)",
  ColorMgp1a: "Color (MGP1A)",
  ProductRangeMgp2a: "Product Range (MGP2A)",
  ProductSubCategoryMgp3a: "Product Sub Category (MGP3A)",
  MaterialGroup: "Business / Material Group",
  ExtMaterialGroup: "Ext. Material Group",
  ProductSegment: "Product Segment",
  TaxClassification: "Tax Classification",
  ClassNumberPcsName: "Class number (PCS Name)",
  HsnCode: "HSN Code",
  WeightKg: "Weight (Kg)",
  Uom: "UOM",
  Comments: "Comments",
  CreateNewMaterialGroupRequest: "Create New Material Group Request",
  SelectMastersToConfigure: "SELECT MASTERS TO CONFIGURE (MULTI-SELECT)",
  MasterCodeAndDescriptionDetails: "MASTER CODE & DESCRIPTION DETAILS",
  DraftInitiatorWorkflow: "Draft Initiator Workflow",
  SubmitToConsultant: "Submit to Consultant",
} as const;

export const DeleteDependencies = {
  Lookup: [
    {
      listName: ListNames.BrandMaterialExtension,
      filterKey: FieldNames.BrandMaterialExtension.Title,
      matchLookupName: true,
      blockedByLabel: "Brand Material Extension",
    },
  ],
} as const;

export const ImportExport = {
  MaxFileSizeBytes: 10 * 1024 * 1024,
  AcceptedSpreadsheetExtensions: [".xlsx", ".xls"] as const,
  AcceptedSpreadsheetAccept:
    ".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel",
  AcceptedFormatsLabel: "Accepted formats: xlsx, xls",
  MaxSizeLabel: "Max size: 10 MB",
  MissingRequiredColumnsMessage:
    "The required columns are missing in this template, so the file cannot be imported. Please download the template and use it.",
} as const;

/** Shared text-entry rules (Lookup, Item Details, MG Code/Description, etc.). */
export const TextInputRules = {
  /** Test without /g — safe for repeated .test() calls. */
  DisallowedCharacters: /[^a-zA-Z0-9\s]/,
  /** Strip helper — /g required for String.replace. */
  DisallowedCharactersGlobal: /[^a-zA-Z0-9\s]/g,
  /** Digits only (shared text sanitize helper). */
  NonDigitsGlobal: /[^0-9]/g,
  SpecialCharactersNotAllowedSuffix: "cannot contain special characters.",
} as const;

export const Config = {
  AppTitle: "NPD REQUESTS — New Product Development",
  HeaderTitle: "New Product Development",

  ListNames,
  RocaMasterListNames,
  LibraryNames,
  TemplateTypes,
  NpdRequestIdFormat,
  MgRequestIdFormat,
  NpdItemImport,
  NpdItemDetailsBackup,
  MaterialMasterItemTypes,
  MaterialMasterUi,
  ThemeColors,
  NpdEmail,
  NpdApproverMail,
  NpdFormQuery,
  NpdFormFrom,
  NpdItemDetailsPageSize,
  FieldNames,
  FieldLabels,
  ActionLabels,
  /** Common action labels — use instead of hardcoded "Add" / "Edit" / etc. */
  Add: ActionLabels.Add,
  AddNew: ActionLabels.AddNew,
  Edit: ActionLabels.Edit,
  Update: ActionLabels.Update,
  Cancel: ActionLabels.Cancel,
  Delete: ActionLabels.Delete,
  ConfirmDelete: ActionLabels.ConfirmDelete,
  View: ActionLabels.View,
  Close: ActionLabels.Close,
  Yes: ActionLabels.Yes,
  No: ActionLabels.No,
  Submit: ActionLabels.Submit,
  Save: ActionLabels.Save,
  SaveAsDraft: ActionLabels.SaveAsDraft,
  Import: ActionLabels.Import,
  Export: ActionLabels.Export,
  Rework: ActionLabels.Rework,
  Reject: ActionLabels.Reject,
  Approve: ActionLabels.Approve,
  Complete: ActionLabels.Complete,
  DeleteDependencies,
  ImportExport,
  TextInputRules,
  WorkflowRequestTypes,
  WorkflowSystems,
  WorkflowDefaults,
  WorkflowNpdExcludedNextRoles,
  Status,
  WorkflowStepStatus,
  AuditActions,
  ApproverSystems,
  NpdApproverSystems,
  SharePointGroups,
  NpdMaterialTypes,
  isOwnManufactureProductsMaterialType,
  normalizeNpdMaterialTypeLabel,
  NpdPlantSourceFilters,
  NpdTradedPlantSources,
  NpdMisPlantCodes,
  NpdValuationClasses,
  NpdMisClassTypeDefault,
  SapMaterialMasterApi,
  NpdMisLookupTypes,
  NpdRocaGlobalCodeBrands,

  Roles: {
    Initiator: "Initiator",
    VhMarketingManager: "VH-Marketing Manager",
    MisCoordinator: "MIS Coordinator",
    Consultant: "Consultant",
    Admin: "Admin",
  } as const,

  Routes: {
    Home: "/",
    NpdNew: "/npd/new",
    NpdAll: "/npd/all",
    NpdPending: "/npd/pending",
    NpdApproved: "/npd/approved",
    NpdDraftRework: "/npd/draft-rework",
    MgNew: "/mg/new",
    MgAll: "/mg/all",
    MgPending: "/mg/pending",
    MgCompleted: "/mg/completed",
    MgDraftRework: "/mg/draft-rework",
    Reports: "/reports",
    Unauthorized: "/unauthorized",
    AdminMaterialMaster: "/admin/material-master",
    AdminLookupType: "/admin/lookup-type",
    AdminLookup: "/admin/lookup",
    AdminWorkflowConfig: "/admin/workflow-config",
    AdminBrandExtension: "/admin/brand-extension",
  },

  Navigation: NAV_SECTIONS,

  /** Display version shown in the app shell footer. */
  AppVersion: "V1.0",
};

export type UserRole = (typeof Config.Roles)[keyof typeof Config.Roles];
