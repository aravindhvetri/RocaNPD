# ROCA NPD — Task List

> **Purpose:** Track every implementation task required to complete the project.  
> **How to use:** Check off `- [ ]` → `- [x]` as each task is completed. Update the progress summary after each session.  
> **References:** `TechnicalArchitecture.md`, `ProjectStandards.md`, `NPD_TRD.md`, `ROCA_NPD_Project_Master.md`, Wireframe ([roca-npd.ai.studio](https://roca-npd.ai.studio/))

---

## Progress Summary

| Phase | Total Tasks | Completed | Status |
|---|---:|---:|---|
| Phase 0 — Project Preparation | 13 | 1 | In Progress |
| Phase 1 — Application Foundation | 61 | 52 | In Progress |
| Phase 2 — SharePoint Data Structure | 22 | 15 | In Progress |
| Phase 3 — Security & Role Management | 18 | 17 | In Progress |
| Phase 4 — Admin Module | 89 | 84 | In Progress |
| Phase 5 — NPD Initiator Module | 62 | 61 | In Progress |
| Phase 6 — NPD VH-Marketing Manager Module | 23 | 23 | Complete |
| Phase 7 — NPD MIS Coordinator Module | 37 | 37 | Complete |
| Phase 8 — Material Group Initiator Module | 22 | 22 | Complete |
| Phase 9 — Material Group Consultant Module | 22 | 22 | Complete |
| Phase 10 — Workflow Automation | 19 | 17 | In Progress |
| Phase 11 — SAP Integration | 14 | 10 | In Progress |
| Phase 12 — Material Master Integration | 9 | 6 | In Progress |
| Phase 13 — Analytics & Reports | 10 | 0 | Not Started |
| Phase 14 — Email Notifications | 8 | 3 | In Progress |
| Phase 15 — Testing | 16 | 0 | Not Started |
| Phase 16 — UAT | 12 | 0 | Not Started |
| Phase 17 — Deployment | 13 | 0 | Not Started |
| **TOTAL** | **465** | **365** | **In Progress** |

**Last Updated:** 26 November 2026

---

## Phase 0 — Project Preparation

- [ ] **T-0001** Read and confirm Functional Requirement Document (`ROCA_NPD_Project_Master.md`)
- [ ] **T-0002** Confirm project scope and all modules (NPD, Material Group, Admin, Reports)
- [ ] **T-0003** Confirm five user roles (Initiator, VH-Marketing Manager, MIS Coordinator, Consultant, Admin)
- [ ] **T-0004** Confirm NPD workflow (Initiator → VH → MIS → SAP → Completed)
- [ ] **T-0005** Confirm New Material Group workflow (Initiator → Consultant → Completed)
- [ ] **T-0006** Confirm rework and rejection rules (permanent close on reject)
- [ ] **T-0007** Confirm status values (Draft, Pending, Approved, Rework, Rejected, Completed)
- [ ] **T-0008** Confirm dependencies (SAP, master data, approver configuration)
- [ ] **T-0009** Identify and document open requirements (SAP spec, field names, email content)
- [ ] **T-0010** Finalize SharePoint site / list / library provisioning approach
- [ ] **T-0011** Confirm SAP integration approach with ROCA team
- [ ] **T-0012** Finalize development, UAT, and production environments
- [x] **T-0013** Create and publish `ProjectStandards.md` (component strategy, PrimeReact wrappers, Redux rules)

---

## Phase 1 — Application Foundation

### 1.1 Project Setup

- [x] **T-0101** Create SPFx project (Node 22, SPFx 1.23.2)
- [x] **T-0102** Configure TypeScript (~5.8)
- [x] **T-0103** Configure React 17
- [x] **T-0104** Install and configure PrimeReact, PrimeIcons, PrimeFlex
- [x] **T-0105** Install and configure PnPjs v4 (`@pnp/sp`)
- [x] **T-0106** Install Redux Toolkit and react-redux
- [x] **T-0107** Install react-router-dom, moment, xlsx libraries
- [ ] **T-0108** Configure environment-specific settings (dev / UAT / prod URLs in Config)
- [ ] **T-0109** Verify `npm start` and `npm run build` succeed without errors

### 1.2 SPFx & SharePoint Connectivity

- [x] **T-0110** Implement `RocaNpdWebPart.ts` with context prop passing
- [x] **T-0111** Implement `RocaNpd.tsx` as root component with `spfi().using(SPFx(context))`
- [x] **T-0112** Implement `setupSP()` in `SPServices.ts` (PnP v4 migration)
- [x] **T-0113** Pass `spfxContext` and `sp` props to child components
- [x] **T-0114** Add Redux `<Provider>` in `RocaNpd.tsx`
- [x] **T-0115** Configure `store/index.ts` with all feature slices (app, ui, admin, npdForm, npdRequest, materialGroup, materialMaster)
- [x] **T-0116** Create typed hooks (`useAppDispatch`, `useAppSelector`)

### 1.3 Styling & Theme

- [x] **T-0120** Load PrimeReact theme, PrimeIcons, PrimeFlex in WebPart
- [x] **T-0121** Create common theme file `External/CommonServices/theme.scss`
- [x] **T-0122** Define all theme color CSS variables on `.roca-npd-app`
- [x] **T-0123** Verify PrimeReact components inherit ROCA theme inside app wrapper (`injectRocaPrimeOverrides` + `.roca-npd-app`)
- [x] **T-0124** Document theme usage rules for all future components (see `ProjectStandards.md` Section 9)
- [x] **T-0125** Overlay/nav UI consistency — filter left padding, Poppins on overlays, `$roca-color-option-selected-bg`, white selected nav item (R-UI06 / R-UI09–R-UI11)

### 1.4 Routing & App Shell

- [x] **T-0130** Implement `AppRoutes.tsx` with module routes (placeholder screens; Plant/Role/Approver Config routes omitted — ROCA data)
- [x] **T-0131** Implement route guards by role (`ProtectedRoute` + `permissionService.canAccessRoute`)
- [x] **T-0132** Implement `AppShell.tsx` layout wrapper
- [x] **T-0133** Implement `Header.tsx` (static `headerSample` wireframe + ROCA logo)
- [x] **T-0134** Implement `SideNavigation.tsx` — Plant Master, Role, and Approver Configuration removed (ROCA-sourced; no local modules)
- [x] **T-0134a** Role-grouped side navigation — separate NPD / MG / Admin sections per assigned role with `?as=` view context; brand-scoped Initiator data vs unscoped Admin All Requests
- [x] **T-0134b** Preserve `?as=` on Pending toast-state clear and related navigations so multi-role VH/Initiator keep the correct nav section
- [x] **T-0134c** Expanded side-nav labels stay on one line with ellipsis; sidebar width eases open/closed (arrow toggle only)
- [ ] **T-0135** Implement `PageHeader.tsx` (screen title, breadcrumbs, actions)
- [x] **T-0136** `RoleIndicator.tsx` implemented (removed from side navigation / AppShell per design requirement)
- [x] **T-0137** Wire navigation to react-router-dom routes (HashRouter)
- [x] **T-0138** Implement unauthorized / access-denied page

### 1.5 Common Components — Composites

- [ ] **T-0140** Implement `StatusBadge.tsx` (Draft, Pending, Rework, Approved, Rejected, Completed)
- [ ] **T-0141** Implement `ConfirmActionDialog.tsx` (Approve, Rework, Reject, Delete)
- [ ] **T-0142** Implement `SearchFilterBar.tsx` (search + filter dropdowns)
- [ ] **T-0143** Implement `EmptyState.tsx`
- [x] **T-0144** Implement `LoaderOverlay.tsx` (full-page and inline)
- [ ] **T-0145** Implement `ExportButton.tsx` (CSV / Excel trigger) — `exportService.ts` + screen-level export done for Lookup Type

### 1.5.1 Common Controls — PrimeReact Wrappers (`common/controls/`)

Per **`ProjectStandards.md` Section 5** — one folder per control; feature modules must not import `primereact/*` directly.

- [x] **T-0149** Create `IBaseControlProps.ts` and `common/controls/` folder structure
- [x] **T-0157** Implement `InputText`, `InputNumber`, `InputTextarea` wrappers
- [x] **T-0158** Implement `Dropdown`, `MultiSelect`, `ComboBox` wrappers
- [x] **T-0159** Implement `DatePicker`, `Button`, `Dialog`, `ConfirmDialog` wrappers
- [x] **T-0165** Implement `DataTable` wrapper (pagination, sorting, loading, empty state)
- [x] **T-0166** Implement `Toast`, `FileUpload`, `Checkbox`, `Tag` wrappers
- [x] **T-0167** Create `common/controls/index.ts` barrel export
- [x] **T-0168** Wire `Toast` to Redux flash queue (`uiSlice.flashMessage` + MainComponent toast helpers)

### 1.6 Common Services & Config

- [x] **T-0150** Populate `Config.ts` with list names, lookup type keys, status constants, roles, routes, SAP API, FieldNames
- [x] **T-0150a** Centralize reusable UI action labels in `Config.ActionLabels` / `Config.Add`, `Config.Edit`, `Config.Update`, `Config.Cancel`, `Config.Delete`, `Config.View`, `Config.Close`, `Config.Yes`, `Config.No`, `Config.Submit`, `Config.Save`, `Config.SaveAsDraft`, `Config.Import`, `Config.Export`, `Config.Rework`, `Config.Reject`, `Config.Approve`, `Config.Complete`, `Config.AddNew`, `Config.ConfirmDelete` — replace hardcoded button/dialog labels
- [x] **T-0151** Populate `Interface.ts` with all domain TypeScript interfaces
- [x] **T-0152** Create `roleService.ts` (multi-role resolution from Admins group + ROCA `ApproversMaster`, brand mapping)
- [x] **T-0153** Create `lookupService.ts` (lookup queries with cache helpers)
- [x] **T-0154** Create `exportService.ts`, `importService.ts`, `templateService.ts` (reusable Import/Export)
- [x] **T-0155** Implement global error handling pattern (toast + slice error state)
- [x] **T-0156** Implement global loading state pattern (`uiProcessing` + `LoaderOverlay`)

### 1.7 Redux Foundation

- [x] **T-0160** Create `appSlice.ts` (user, assignedRoles, per-role brands, roleStatus) — toast/loader pending
- [ ] **T-0161** Create `lookupSlice.ts` (lookup cache by type)
- [x] **T-0162** Create `uiSlice.ts` (sidebar, dialogs, nav state) — nav state done; confirm dialog pending
- [x] **T-0163** Create `appThunks.ts` — `initializeApp` on mount
- [x] **T-0164** Dispatch `initializeApp` from `MainComponent` on load

---

## Phase 2 — SharePoint Data Structure

### 2.1 List Provisioning

- [x] **T-0201** Create / confirm Lookup Type Master list and fields
- [x] **T-0202** Create / confirm Lookup Master list and fields
- [x] **T-0203** Create / confirm Brand Material Extension Master list and fields
- [x] **T-0204** No local Plant Master list — consume ROCA `PlantMaster` (`Config.RocaMasterListNames`)
- [x] **T-0205** No local Role Master list — consume ROCA `RoleMaster`
- [x] **T-0206** No local Approver Configuration list — consume ROCA `ApproversMaster`
- [x] **T-0207** Create / confirm Workflow Configuration Master list and fields
- [x] **T-0208** Create / confirm Material Master list and fields (`NPD_MaterialMaster`)
- [x] **T-0209** Create / confirm NPD Request (header) list and fields
- [x] **T-0210** Create / confirm NPD Item (child) list and fields (`NPD_ItemDetails`)
- [x] **T-0211** Create / confirm Material Group Request (header) list and fields
- [ ] **T-0212** Create / confirm Material Group Request Item (child) list and fields — N/A: MG masters stored as JSON on request header

### 2.2 Seed Data & Relationships

- [ ] **T-0215** Seed Lookup Type Master (Brand, Material Type, Plant/Source, MG2–MG5, etc.)
- [ ] **T-0216** Seed initial Lookup Master values (brands, material types, plant codes)
- [ ] **T-0217** Configure Lookup Type → Lookup Master relationship
- [x] **T-0218** Brand Material Extension plants sourced from ROCA `PlantMaster` (no NPD-site Plant Master relationship)
- [x] **T-0219** Role/approver routing from ROCA `RoleMaster` + `ApproversMaster` (no local Role → Approver lists)
- [x] **T-0220** Configure NPD Request → NPD Item (1:N) relationship (`RequestGeneralInfoId` lookup)
- [ ] **T-0221** Configure Material Group Request → Item (1:N) relationship — N/A: JSON on header (see T-0212)
- [ ] **T-0222** Set SharePoint list permissions per role group
- [x] **T-0223** Document final internal field names in `Config.ts`
- [ ] **T-0224** Validate list schemas against `NPD_TRD.md` and wireframe

---

## Phase 3 — Security & Role Management

- [x] **T-0301** Implement logged-in user identification (`currentUser` / SPFx page context)
- [ ] **T-0302** Implement Employee ID retrieval (profile / list) — role match uses ApproversMaster `Users` Person field, not Employee ID
- [x] **T-0303** Implement Admin group membership check (`SharePointGroups.Admins`)
- [x] **T-0304** Implement role resolution from ROCA `ApproversMaster` (expand `Role/Title`, match `Users`)
- [x] **T-0304a** ApproversMaster Select includes `IsDelete`; exclude deleted rows via `isDeletedApproverRow`
- [x] **T-0305** Implement brand mapping for Initiator and VH-Marketing Manager (and other mapped roles)
- [x] **T-0306** Store assigned roles + brands in Redux `appSlice` (multi-role union, no override)
- [x] **T-0307** Implement role-based navigation filtering (`filterNavigationByRoles`)
- [x] **T-0307a** Multi-role nav sections + list scoping via `?as=` (`getNpdViewScope` / `getMgViewScope` / `canViewRequest`)
- [x] **T-0308** Implement role-based route guards (`ProtectedRoute`)
- [x] **T-0309** Implement role-based action helpers (`hasPermission`, `canActOnNpdBrand`)
- [x] **T-0310** Block unauthorized URL / page access (`/unauthorized`)
- [x] **T-0311** Initiator access rules encoded (`includeOwn` + initiator brands; cannot approve/reject)
- [x] **T-0312** VH-Marketing Manager brand-scoped access encoded (`npdVhMarketingManagerBrands`)
- [x] **T-0313** MIS Coordinator assigned-request access encoded (brand filter when mapped; otherwise module-wide)
- [x] **T-0314** Consultant Material Group access only (NPD nav/routes hidden; MG actions only)
- [x] **T-0315** On login, sync ApproversMaster (System = New Product Development) into Pending/Rework `NPD_Request.WorkFlowJSON` — VH-Marketing Manager by Brand; MIS Coordinator and Consultant without Brand; other statuses untouched
- [x] **T-0316** New NPD Request / New Material Group always reset create form state (clear prior View/Edit data without requiring Cancel)

---

## Phase 4 — Admin Module

### 4.1 Lookup Type Master

- [x] **T-0401** Implement Lookup Type Master list screen
- [x] **T-0402** Implement Create Lookup Type form / dialog
- [x] **T-0403** Implement Edit Lookup Type
- [x] **T-0404** Implement search / list functionality
- [x] **T-0405** Implement required-field validation
- [x] **T-0406** Implement soft delete via `IsDeleted` (common `softDelete.ts` pattern)
- [x] **T-0407** Redesign Lookup Type Master UI (toolbar, table, pagination, Import/Export buttons)
- [x] **T-0407a** Implement reusable `ImportDialog` (wireframe Import popup + template download panel)
- [x] **T-0407b** Implement Lookup Type Import (NPD_Templates, duplicate warnings, batch insert)
- [x] **T-0407c** Implement Lookup Type Export (Excel of filtered grid data)
- [x] **T-0408** Redesign Add/Edit popup and common `DeleteConfirmDialog` per latest wireframes
- [x] **T-0409** Validation via common Toast (no inline field errors)
- [x] **T-0409a** Lookup Type “Is This Field Mandatory?” saves `NPD_LookupType.Required` as boolean; Excel import accepts Yes/No and true/false

### 4.2 Lookup Master

- [x] **T-0410** Implement Lookup Master list screen (toolbar, table, pagination — same pattern as LookupType)
- [x] **T-0411** Implement Add/Edit Lookup popup (Lookup Type dropdown + Lookup Name — wireframe)
- [x] **T-0411a** Lookup Code field + validation order Type → Code → Name; Import/Export includes Lookup Code
- [x] **T-0411b** Lookup / Lookup Type: block special characters on Add/Edit (letters, numbers, spaces only)
- [x] **T-0411c** Shared DataTable: hide paginator when records ≤ page size (all list screens)
- [x] **T-0411d** Shared list search: space-insensitive + lowercase matching via `searchTextUtils` + DataTable filter
- [x] **T-0411e** DataTable Status column: disable sorting / sort icon (NPD + MG request lists only); other columns unchanged
- [x] **T-0411f** DataTable empty cells: shared centered `EmptyDash` wrapper for dash / blank values
- [x] **T-0412** Implement Edit Lookup
- [x] **T-0413** Implement soft delete Lookup with dependency validation
- [x] **T-0414** Implement Lookup → Lookup Type mapping (`NPD_Lookup.LookupType` → `NPD_LookupType`)
- [x] **T-0415** Implement validation (required fields, duplicate Toast, import duplicates)
- [x] **T-0415a** Implement Lookup Import/Export (template `TemplateType = "Lookup"`)
- [x] **T-0415b** Implement reusable delete dependency validation (`dependencyValidationService.ts`)
- [x] **T-0415c** Block LookupType delete when referenced by Lookup records
- [x] **T-0415d** Compact `DeleteBlockedDialog` spacing to match wireframe
### 4.3 Plant / Role / Approver — ROCA site (no local admin modules)

Plant Master, Role, and Approver Configuration are maintained on the **ROCA site**. This app reads them via cross-site services. Do not add nav items, routes, or NPD-site lists.

- [x] **T-0419** Remove Plant Master, Role, and Approver Configuration from side navigation and `ROUTE_DEFINITIONS`

### 4.6 Brand Material Extension Master

- [x] **T-0450** Implement Brand Material Extension list screen
- [x] **T-0451** Implement Add/Edit popup (Brand ComboBox, Plant MultiSelect)
- [x] **T-0452** Source Brand from ROCA `Brandmaster`; Plant from ROCA `PlantMaster` (`IsDeleted = false`)
- [x] **T-0453** Implement Edit / Delete (soft delete)
- [x] **T-0453a** Brand Material Extension Export (Excel only; no Import); Export disabled when empty
- [x] **T-0454** Store/read Plant as comma-separated values; populate MultiSelect on edit
- [x] **T-0455** Add reusable `resolveRocaMasterSiteUrl()` + `rocaMasterDataService.ts`
- [x] **T-0456** Duplicate Brand validation + required-field Toast validation

### 4.7 Workflow Configuration Master

- [x] **T-0460** Implement Workflow Configuration screen (grouped Approval Chain, search, Add/Edit/Delete)
- [x] **T-0461** Implement Configure Workflow modal (step builder, NPD multi-step, MG single-step Consultant)
- [x] **T-0462** Persist and load active workflow stages in `NPD_WorkflowConfig` (one record per step)
- [x] **T-0463** NPD role filtering: exclude Consultant via `WorkflowNpdExcludedNextRoles`; dynamic Add Step visibility
- [x] **T-0463a** Block save until all available Next Role options are selected (Toast when chain incomplete)
- [x] **T-0464** Lock earlier step Next Role when chain grows; only latest step editable/removable
- [x] **T-0465** Workflow form dialog consistent font size (`0.8125rem`) and standard Add Step icon sizing
- [x] **T-0466** Multi-tab duplicate guard: service re-fetches SharePoint before Workflow / BME / Lookup Type import / Lookup import persist; Workflow Add re-fetches before offering Request Types

### 4.8 Global UI Standards (All Masters)

- [x] **T-0490** Poppins font family app-wide via CDN + `theme.module.scss`
- [x] **T-0491** Shared DataTable styling — no grid lines, subtle sort icons, plain pagination report text
- [x] **T-0492** Reusable `MasterTablePanel` with reset-filters icon above every master DataTable
- [x] **T-0493** Shared form dialog SCSS (`_form-dialog-standard.scss`) — title/label hierarchy + footer buttons
- [x] **T-0494** Consistent **Lookup Type** spelling in nav, headings, routes, and dialog titles
- [x] **T-0495** Apply global standards to Lookup Type, Lookup, Brand Material Extension, Workflow Configuration masters
- [x] **T-0496** Master reset button visible styling + compact toolbar control heights (`_master-toolbar.scss`)
- [x] **T-0496a** Matched Search & Reset button heights (`2rem`) with dashboard buttons; Reset button theme-color background with white icon, permanent style (`_master-toolbar.scss`, `MasterToolbarSearch.tsx`)
- [x] **T-0496b** DataTables Actions column alignment: compact column width (`5.5rem`), left-aligned under "Action" header, eliminated excess whitespace on right across all master tables
- [x] **T-0496c** Form popup buttons alignment: eliminated PrimeReact default button right margins, aligned dialog content/footer padding to ensure buttons are flush with input fields
- [x] **T-0496d** Side navigation: removed separator line below Reports at the very bottom while preserving all other section separators (`NavSection.module.scss`, `SideNavigation.module.scss`)
- [x] **T-0497** Export `{Name}_Export_{DD-MM-YYYY}` + themed Excel header via `xlsx-js-style` (`exportService.ts`)
- [x] **T-0498** Import duplicate validation table in `ImportDialog` (preview/commit thunks; Proceed imports valid rows)
- [x] **T-0498a** Centralize required Excel header validation (`validateRequiredImportHeaders`); `ImportDialog` rejects on browse/drop when FieldLabels columns missing; Lookup / Lookup Type / NPD Item Details wired
- [x] **T-0498b** Short shared missing-columns Import Toast; earlier plain-template rewrite removed — see T-0498d
- [x] **T-0498c** Shared Excel import value validation (`importService`): digits/numeric fields reject non-numeric cells (e.g. `ab09`); alphanumeric fields reject special characters with row + field message; no silent strip/extract — Lookup, Lookup Type, NPD Item Details
- [x] **T-0498d** `downloadTemplateFile` downloads the `NPD_Templates` Library file as-is (preserves header formatting/background); no local workbook rebuild
- [x] **T-0498e** `ImportValidationDialog` columns are S.NO + Validation Error only (remove record-name column) for all Import modules
- [x] **T-0499** Taller form dialog footer buttons (`_form-dialog-standard.scss`)
- [x] **T-0500** Workflow: editable Next Role on all steps except Initiator on edit; Current Role derived from prior Next Role
- [x] **T-0500a** RoleMaster filter uses `System/Title eq "New Product Development"` for NPD workflow roles
- [x] **T-0500b** RoleMaster Select includes `IsDelete`; exclude deleted roles from Workflow Next Role options
- [x] **T-0496e** Shared `MultiValueCell` — first 8 delimited values + `...` + `title` tooltip (Brand Material Plant, Approval Chain, reusable)
### 4.9 Material Master

> **Scope gate (01 Oct 2026):** Requirements reviewed from MD docs + screenshots. **Do not implement until this review is acknowledged.**  
> **Phase A (next build):** Admin read-only catalog list only — no template/import/add/edit, no auto-populate write.  
> **Data source:** SharePoint `NPD_MaterialGroupRequests` (catalog columns per list screenshot: MaterialCode…MinQty, `ItemType` Old/New, `NPDRequest` lookup). Map Initiator via `NPDRequest` → `NPD_Request`.  
> **UI:** Match NPD All Requests table/toolbar patterns; Existing / New tabs; global search (`Search here`); Created From / To; Initiator filter; Export; Created Date + Created By + Initiator columns; UI page size 50; fetch **all** rows via PnP `getPaged()` / `getNext()` in batches of 50 (no 200/5000 cap).  
> **Existing tab:** `ItemType = Old`; hide columns that are empty across all Old rows. **New tab:** `ItemType = New`; show all catalog columns.  
> **Out of scope for Phase A:** Download Template, Import, Add Record, Edit, NPD Completed auto-populate (Phase 12 / later tasks). Future Item Details submit must land in this catalog — design fetch/filter to allow that later.

- [x] **T-0469** Review Material Master BRD/TRD/architecture/standards + list/Figma screenshots; confirm Phase A scope (read-only list) before coding
- [x] **T-0470** Implement Material Master list screen (`/admin/material-master`) — DataTable aligned to All Requests styling; Existing / New tabs
- [x] **T-0470a** Paged SharePoint fetch (`items.top(50).getPaged()` + `getNext()` until complete) for >25k rows; UI pagination 50 rows/page
- [x] **T-0470b** Existing tab: `ItemType=Old` + hide all-empty columns; New tab: `ItemType=New` + show all columns
- [x] **T-0470c** Resolve Initiator from `NPDRequest` → `NPD_Request` (unique Initiator filter options from loaded data only)
- [x] **T-0471** Global search across all visible table fields (placeholder `Search here`)
- [x] **T-0472** Creation Date From / To filters
- [x] **T-0473** Filter by Initiator (no duplicate options)
- [x] **T-0473a** Table columns include Created Date and Created By (Author) plus Initiator
- [x] **T-0473b** Export Excel for currently filtered Material Master rows
- [ ] **T-0474** Implement Download Template *(deferred — not Phase A)*
- [ ] **T-0475** Implement Import bulk records *(deferred — not Phase A)*
- [x] **T-0476** Export catalog for filtered Material Master rows (Phase A)
- [ ] **T-0477** Implement Add Record manually *(deferred — not Phase A)*
- [ ] **T-0478** Implement Edit where applicable *(deferred — not Phase A)*
- [ ] **T-0479** Validate catalog data *(deferred until write paths exist)*
- [x] **T-0479a** Material Master catalog select uses dedicated columns on `NPD_MaterialGroupRequests` without changing MG RequestsJSON workflow paths

### 4.9 Admin — Request Visibility

- [x] **T-0480** Implement Admin NPD All Requests view (all requests, search, filter, export)
- [x] **T-0480a** Admin All Requests excludes Draft; summary card shows "In Rework" (Initiator All unchanged)
- [x] **T-0481** Implement Admin Material Group All Requests view (excludes Draft when `?as=Admin`)

### 4.10 Admin Redux & Services

- [x] **T-0485** Create `adminSlice.ts` and lookup type thunks (`lookupTypeThunks.ts`)
- [x] **T-0486** Create domain services for all master CRUD (`lookupTypeService`, `lookupService`, `brandMaterialExtensionService`, `workflowConfigurationService`, `materialMasterService`)

---

## Phase 5 — NPD Initiator Module

### 5.1 List Views

- [x] **T-0501** Implement NPD All Requests table (own requests, summary cards)
- [x] **T-0501d** NPD list global search includes Current Approver (shared `buildNpdListSearchHaystack` for All / Draft / Pending)
- [x] **T-0501b** Initiator lists are own Initiator person + configured brands on every NPD tab; VH is brand-only; MIS/Admin see all; MG Initiator matches `Initiator` person only
- [x] **T-0502** Implement NPD Pending Approval table (view-only, own requests)
- [x] **T-0503** Implement NPD Approved Requests table (view-only, own requests)
- [x] **T-0504** Implement NPD Draft / ReWork table (edit; resubmit pending Submit phase)
- [x] **T-0505** Implement search, status filter, brand filter on All Requests
- [x] **T-0506** Implement Export (Excel .xlsx) on All Requests and Approved Requests
- [x] **T-0507** Standardize search field placeholders across NPD: 'Search here' for Pending/Draft-Rework, and 'Search by Request ID, Plant, Brand, Code, or Material...' for All/Approved dashboard
- [x] **T-0508** Unify DataTable layout and cell alignment: synchronized column headers, widths, vertical-align middle, white-space nowrap, and left-aligned Products and Actions across All, Approved, Pending, and Draft/Rework
- [x] **T-0509** Add read-only Workflow Status in a dedicated Workflow column (hidden for Draft); highlight only the current pending workflow role
- [x] **T-0535** BroadcastChannel lock: View/Edit/Save Draft/Submit/workflow actions in one tab lock the other with Editing Restricted; popup on the other tab's next navigation/interaction

### 5.2 New NPD Request Form

- [x] **T-0510** Implement General Information section (Brand, Material Type, Plant/Source) — Brand from ROCA `ApproversMaster` (client-filter: System, Role, Users email); Material Type from `Config.NpdMaterialTypes`; Plant/Source per material type
- [x] **T-0510a** Seed Brand options on `initializeApp` so NPD Form Brand dropdown is ready on first open
- [x] **T-0510b** Armani or Laufen on a new/draft request sets Material Type to Traded Products and Plant/Source to Imported, then disables those two fields; other brands stay editable
- [x] **T-0511** Implement cascading Plant/Source — disabled until Material Type selected; Own Manufacture Products → ROCA `PlantMaster` (Factory + active); Traded Products → `Config.NpdTradedPlantSources` (Imported, Domestic)
- [ ] **T-0512** Filter Plant/Source by Brand Material Extension
- [x] **T-0513** Implement conditional Roca Global Code column (Roca, Laufen, Armani brands) — UI only; options/validation wiring pending
- [x] **T-0514** Implement Item Details grid (all BRD columns; MultiSelect options from `NPD_Lookup` by Lookup Type matching field name); paginate at 7 rows when there are more than 7 items
- [x] **T-0514a** Prefetch Item Details lookup options on app init; selection fields single-select only (`selectionLimit={1}`); no checkboxes — searchable dropdown look
- [x] **T-0514b** MultiSelect overlay panel matches each Item Details input width/position; long option labels ellipsize with full-text tooltip
- [x] **T-0514c** Frozen Item Details columns are Material Code and Material Description only
- [x] **T-0514d** Item Details import highlights only mandatory fields; mandatory set is Lookup Type Required=Yes plus always-required Material Code, Material Description, CMA/Global Code, Weight, and HSN Code
- [x] **T-0515** Implement row actions: Add (latest row only, new empty line), Delete (any row) — Clear row pending
- [x] **T-0515a** Item Details header bulk Delete (Add/Import style, red icon) shows only when row count &gt; 2; clears all rows to one empty line
- [x] **T-0515b** Min. Qty/Box Qty InputText digits-only (SP text column unchanged; shared `sanitizeDigitsOnlyTextInput`)
- [x] **T-0515c** Strip leading spaces on shared InputText/InputTextarea/search/MultiSelect filter/ComboBox
- [x] **T-0519a** After Rework, Save Draft sets Status=Draft; Resubmit (not Save Draft) routes to next approver; RESUBMIT label when Request ID already exists
- [x] **T-0705c** MIS Profit Center label shows required asterisk
- [x] **T-0705d** Other Details after MIS action load from `NPD_Request` only; do not re-auto-fill cleared Material Extension from Brand master
- [x] **T-0516** Implement + Add Another Item Line with small inline plus icon next to label
- [x] **T-0517** Implement Import items (Excel) — required FieldLabels validated on select/drop; header mapping is trim + lowercase + whitespace-insensitive so template columns match Item Details fields; up to 200 rows
- [x] **T-0517a** Item Details Excel import: Weight / Min. Qty reject invalid numeric cells; text fields reject special characters (shared `importService` validators; validation popup with row + field)
- [x] **T-0518** Implement Total Item Lines counter in section footer
- [x] **T-0519** Implement Cancel / Back, Save Draft + Submit Request buttons — Save Draft persists header + items (`Status=Draft`); Submit generates Request ID and routes to VH-Marketing Manager; Cancel/Back returns to the source list via `from`
- [x] **T-0519b** MIS-added Item Details rows stay opaque yellow on scroll; normal row hover is light; after any SAP post, Import and Bulk Delete hide and a posted row’s Actions cell shows “-”

### 5.3 NPD Form Validation

- [x] **T-0520** Validate required General Information fields — Toast on Submit (no inline field errors)
- [x] **T-0521** Validate Material Code max 18 characters — Toast on Submit
- [x] **T-0522** Validate Material Description max 40 characters — Toast on Submit
- [x] **T-0523** Validate all mandatory item fields — Toast on Submit
- [x] **T-0523a** Submit / Approve validates every Item Details grid row (do not skip blank added lines); required fields must be filled on each line
- [x] **T-0523d** MIS Coordinator Post to SAP / Approve validates Item Details via `validateNpdItemDetailsRows` (same required-field rule as Initiator Submit)
- [x] **T-0523e** MIS Rework / Reject do not validate empty Item Details; Post to SAP validates Item Details (and Profit Center) before workflow
- [x] **T-0523f** MIS Post to SAP validation order: Item Details empty/completeness → Profit Center → Approver Comments
- [x] **T-0523b** Block Save Draft / Submit when Material Code is duplicated in Item Details; Excel import shows “Already exists” for Material Code only. Roca Global Code and Material Description duplicates are allowed
- [x] **T-0523c** Item Details S.No uses absolute Prime `rowIndex + 1` across pages
- [x] **T-0526** Block Initiator Submit when Item Details Material Code / Description already exist in `NPD_MaterialMaster` (trim + lowercase); MIS Post to SAP uses the same check (`excludeRequestId` for retries)
- [x] **T-0526a** Show Processing loader during Material Master duplicate validation; after pass, restore Submit line-item progress bar (`showItemProgress`) — Pending/Draft destination must not mount a second LoaderOverlay that hides progress
- [x] **T-0526b** Draft / Rework open shows rows already in `NPD_ItemDetails` plus JSON backup rows that were not inserted. Opening the form does not insert them. Resubmit inserts only the missing rows and does not create duplicates. Save Draft does not insert those backup-only rows
- [x] **T-0526c** Submit writes the full Item Details grid to the `NPD_Request` attachment first. Network drop moves the request to Draft, stops further `NPD_ItemDetails` inserts, and does not resume when the network returns. The next Send Request inserts only rows not already in `NPD_ItemDetails`. Draft Products count is the saved list count (not the attachment). Progress bar shows remaining rows only
- [x] **T-0526d** List Products uses `NPD_Request.ItemDetailsCount` (no Item Details list fetch). Draft / Submit reuses prior Item Details work (promote-only when already saved; skip redundant backup/count sync). Hydrate loads Request + Item Details without re-inserting attachment backup when count matches
- [x] **T-0526e** Cache ROCA `ApproversMaster` (`rocaApproversMasterCache`) so role/brand/approver assignment reads share one fetch; skip Initiator BrandMaster / PlantMaster loads for VH/MIS-only form opens
- [x] **T-0526f** After offline Attachments JSON recovery, Send Request rewrites `NpdItemDetailsBackup.json` with the current form grid before remaining Item Details inserts so field edits are not lost on the next Draft open / merge
- [x] **T-0501c** NPD/MG Drafts visible only in Initiator module lists — not Admin / VH / MIS / Consultant All Requests
- [x] **T-0524** Validate Roca Global Code when applicable — Toast on Submit
- [x] **T-0525** Validate at least one item row on submit — Toast on Submit

### 5.4 NPD Initiator Services & Redux

- [x] **T-0530** Create `npdFormSlice.ts` and `npdFormThunks.ts` (General Info form state + ROCA dropdown fetches)
- [x] **T-0531** Create `npdFormDataService.ts` (initiator brand + factory plant/source fetch) + `npdRequestGeneralInfoService.ts` (General Info Save Draft / load by id / Draft-Rework list)
- [x] **T-0532** Implement batch save for header + items on Save Draft / Submit
- [x] **T-0533** Implement view-only detail screen for Pending / Approved requests — Pending Edit opens the same form read-only (Approved list still pending)
- [x] **T-0534** Implement edit + resubmit flow for Draft / Rework requests — Edit from Draft/Rework loads `/npd/new?id=`; Submit generates/keeps Request ID

---

## Phase 6 — NPD VH-Marketing Manager Module

- [x] **T-0601** Implement VH All Requests table (brand-scoped)
- [x] **T-0602** Implement VH Pending Approval table (counter + search)
- [x] **T-0603** Implement VH Approved Requests table (search, brand filter, Export CSV)
- [x] **T-0603a** VH Approved Requests includes VH-approved Pending (Pending with MIS); fully Approved after Post to SAP
- [x] **T-0604** Implement VH Request Detail screen (read-only header + items)
- [x] **T-0605** Implement Approve action with confirmation dialog
- [x] **T-0606** Implement Rework action with comments and confirmation
- [x] **T-0607** Implement Reject action with comments and confirmation
- [x] **T-0608** Update request status and route to MIS on Approve
- [x] **T-0609** Route Rework back to Initiator with comments
- [x] **T-0610** Set Rejected status (permanently closed) on Reject
- [x] **T-0611** Implement `applyNpdWorkflowAction` thunk in npdSlice
- [x] **T-0612** Verify VH cannot access Material Group module (route/nav gated to NPD system)
- [x] **T-0613** Verify VH cannot perform MIS Coordinator actions (permission + Other Details/`?as=` gates)
- [x] **T-0614** Verify brand-scoped data filtering
- [x] **T-0615** NPDApproverMail web part: VH email Approve/Reject/Rework via `RequestID` + `Action` URL; updates `NPD_Request` + `NPD_ApproverComments`
- [x] **T-0616** NPDApproverMail condition-based single-line messages with no icon/title: exact messages from WorkFlowJSON and isSubmittedRef
- [x] **T-0616a** NPDApproverMail: not-in-WorkFlowJSON checked first → "You are not part of this request workflow." (before already-submitted)
- [x] **T-0619** Export shows page loader while download runs (Lookup, Lookup Type, Brand Material Extension, NPD All Requests)
- [x] **T-0620** Lookup / Lookup Type / BME: close form dialog immediately on Add/Update; show page loader until save completes
- [x] **T-0621** Case-insensitive duplicate validation for Lookup Name/Code and Lookup Type Title (UI + service)
- [x] **T-0622** Remove Initiator Remarks box on NPD and Material Group (approver remarks only)
- [x] **T-0623** Last-approver completion email to Initiator (NPD Post to SAP / Approve with no next pending; MG Complete via WorkflowConfiguration last role)

---

## Phase 7 — NPD MIS Coordinator Module

- [x] **T-0701** Implement MIS All Requests table (pending + self-posted)
- [x] **T-0702** Implement MIS Pending Approval table
- [x] **T-0703** Implement MIS Approved Requests table (posted to SAP by self)
- [x] **T-0704** Implement MIS Request Detail — General Information editable while MIS is pending and no line is posted (see T-0725, T-0731)
- [x] **T-0705** Implement editable Item Details grid
- [x] **T-0705a** MIS Post to SAP / Approve requires every Item Details row’s mandatory fields (parity with Initiator Submit)
- [x] **T-0705b** MIS Profit Center mandatory on Rework / Reject / Post to SAP (UI toast + workflow thunk)
- [x] **T-0706** Implement Add Line Item
- [x] **T-0707** Implement Other Details section (SAP fields)
- [x] **T-0708** Auto-populate Storage Location, MRP Group, MRP Controller from ROCA `PlantMaster`
- [x] **T-0709** Auto-populate Material Extension from Brand Material Extension Master
- [x] **T-0710** Implement conditional Plant Code / Valuation Class logic
- [x] **T-0711** Set Class Type = 001 always
- [x] **T-0712** Implement Post to SAP action with confirmation (`applyNpdWorkflowAction` + `createZMatMast` per line)
- [x] **T-0713** Implement Rework action with comments
- [x] **T-0714** Implement Reject action with comments
- [x] **T-0715** Implement `misCoordinatorAction` thunk (via `applyNpdWorkflowAction` + Other Details payload)
- [x] **T-0716** Verify MIS cannot access Material Group module (route/nav gated to NPD system)
- [x] **T-0717** Inline Approver Remarks (no popup) + Audit Log from `NPD_ApproverComments` (MG pattern)
- [x] **T-0717a** NPD Audit Log chronological order + UI-only Pending approvers from WorkflowJSON (replaced by ApproverComments when actioned)
- [x] **T-0718** Fix MIS Rework/Reject: update `NPD_Request` Status/WorkFlowJSON + write Approver Comments; no Item-added overlay
- [x] **T-0719** Highlight only MIS Coordinator-added rows in NPD Item Details (yellow background `#fefce8` + amber accent `#eab308`); persist across views for Initiator and VH-Marketing Manager; Initiator-added rows are never highlighted
- [x] **T-0720** Other Details: show only in MIS Coordinator module (`?as=`) until Approved; after Post to SAP / Approved show in all modules; dual-role VH+MIS must not see Other Details in VH module
- [x] **T-0721** NPD Item Details: MIS Coordinator-added rows display first in the DataTable; remaining Initiator rows keep Id ascending order
- [x] **T-0721a** NPD Item Details soft-delete via `IsDeleted=true` (no recycle); all Item Details fetches filter `IsDeleted=false` so deleted lines never reappear for VH / Initiator / MIS
- [x] **T-0722** Profit Center auto-fills on MIS Other Details from the Excel rules in code (`profitCenterDerivation`); existing lookup options only; empty when no rule or no matching option
- [x] **T-0723** A manual Profit Center choice does not block the next auto-fill when Brand, Material Type, Plant/Source, or any Item Details MG3 changes
- [x] **T-0724** MG3 rules match the full category text only (case-insensitive). “Faucets” does not satisfy “Faucets & Faucets Others”
- [x] **T-0725** MIS can edit General Info; Brand, Material Type, and Plant/Source are written to `NPD_Request` only on Post to SAP (not Rework or Reject)
- [x] **T-0726** MIS Brand dropdown uses the same ApproversMaster Initiator brand list as the Initiator, from the login cache when it is already loaded
- [x] **T-0727** Changing Plant/Source or Material Type refreshes Other Details Plant Master fields and Valuation Class for the new selection
- [x] **T-0728** A failed or overlapping Plant Master load does not leave Storage Location / MRP blank after a later successful load, and does not treat plant code alone as “already saved”
- [x] **T-0729** Other Details Exp/Imp Group (`NPD_Request.ImpGroup`) is disabled; shows IMP only for PW/JP + Traded Products + Imported; saved on Post to SAP; SAP payload key `exp_imp`
- [x] **T-0730** Class Type sits on the third Other Details row, wider and first, with Exp/Imp Group beside it
- [x] **T-0731** After any one Item Details row is posted to SAP, MIS cannot edit General Info, Profit Center, or Material Extension

---

## Phase 8 — Material Group Initiator Module

- [x] **T-0801** Implement MG All Requests table
- [x] **T-0802** Implement MG Pending Request table (view-only)
- [x] **T-0803** Implement MG Completed Request table (view-only)
- [x] **T-0804** Implement MG Draft / ReWork table (edit + resubmit)
- [x] **T-0805** Implement New Material Group Request form — Select Masters (multi-select)
- [x] **T-0806** Implement Select All / Clear All for masters
- [x] **T-0807** Implement Master Details section (Code optional, Description required)
- [x] **T-0808** Implement Add Row / Delete Row per master group
- [x] **T-0809** Implement Cancel, Save as Draft, Submit to Consultant
- [x] **T-0810** Validate at least one master selected
- [x] **T-0811** Validate Description mandatory per row
- [x] **T-0811a** Block MG Submit / Complete when Description duplicates within the request or matches existing `NPD_Lookup` Title (LookupName)
- [x] **T-0811b** Block MG Submit when Code duplicates within the request or matches existing Lookup Code; empty Code still allowed for Initiator
- [x] **T-0811c** Consultant Complete / Rework / Reject require Code on every row; **duplicate Code vs Lookup is Complete-only** (Rework / Reject skip uniqueness APIs; no local duplicate Code check on Submit / Rework)
- [x] **T-0811d** MG Submit Code + Description Lookup check is one SP call (`assertMaterialGroupCodesAndDescriptionsAvailable`); combined toast when both duplicate
- [x] **T-0812** Show success toast after Submit/Draft/Consultant via setFlashMessage (survives route change)
- [x] **T-0817** Consultant MG email deep links use Outlook SafeLinks-safe `npdRoute` (parity with NPD VH/MIS Login URLs)
- [x] **T-0812** Create `materialGroupSlice.ts` and `materialGroupThunks.ts`
- [x] **T-0813** Create `materialGroupService.ts`
- [x] **T-0814** Implement batch save for header + items
- [x] **T-0815** Implement view-only detail for Pending / Completed
- [x] **T-0816** Implement edit + resubmit for Draft / Rework

---

## Phase 9 — Material Group Consultant Module

- [x] **T-0901** Implement Consultant All Requests table (dynamic total count)
- [x] **T-0902** Implement Consultant Pending Request table (Edit only)
- [x] **T-0903** Implement Consultant Completed Request table (View only)
- [x] **T-0904** Implement Consultant Review & Edit screen
- [x] **T-0905** Display read-only configured master badges (hover/cursor suppressed in view mode)
- [x] **T-0906** Implement editable Code (mandatory) and Description per master
- [x] **T-0907** Implement Consultant Remarks / SAP Configuration Note
- [x] **T-0908** Implement Complete Request action
- [x] **T-0909** Implement Send Back for ReWork action
- [x] **T-0910** Implement Reject action
- [x] **T-0911** Implement Cancel (discard changes)
- [x] **T-0912** Implement `consultantAction` thunk
- [x] **T-0917** Fix Consultant Access Denied on `/mg/new` route — allow Consultant in `ROUTE_ALLOWED_ROLES` for form route while keeping nav item Initiator-only
- [x] **T-0918** Role-based DataTable column: Initiator sees Current Approver; Consultant sees Initiator column
- [x] **T-0919** Fix default navigation / initial landing page — `NavRouteSync` redirects to correct default route after roles resolve; remove hardcoded `activeNavItemId` from `uiSlice`
- [x] **T-0913** On Complete — update Lookup Master with new codes
- [x] **T-0915** Last MG approver Complete sends completion email to Initiator (role from WorkflowConfiguration)
- [x] **T-0920** Fix duplicate MG error toasts — show once via `mgState.error` effect (Consultant Complete / Save Draft / Submit)
- [x] **T-0921** Consultant Complete: validate + batch-sync Lookup Master before Status; failed validation keeps Pending (Cancel does not complete)
- [x] **T-0922** Material Group Audit Log: chronological Action On / Id order (Initiated → Rework → Resubmit), matching NPD; Pending Consultant row at bottom
- [x] **T-0923** Fix DataTable flicker on side-nav — shared `useListPageFetch` gate so stale Redux rows do not paint before list refetch
- [x] **T-0914** Verify Consultant cannot access NPD module (route/nav gated to MG system)

---

## Phase 10 — Workflow Automation

- [x] **T-1001** Implement NPD request creation trigger (in-app Save Draft / Submit)
- [x] **T-1002** Implement NPD Request ID generation (`NPD-YYYY-###`)
- [x] **T-1003** Implement NPD Draft save handling — General Information → `NPD_Request` with `WorkFlowJSON`
- [x] **T-1003a** Empty Title on spAddItem for NPD_Request (Drafts), NPD_ApproverComments, NPD_MaterialGroupAuditLogs; existing Request ID generation logic preserved on submit
- [x] **T-1004** Implement NPD Submit → route to VH-Marketing Manager
- [x] **T-1005** Implement VH Approve → route to MIS Coordinator
- [x] **T-1006** Implement VH / MIS Rework → route to Initiator
- [x] **T-1007** Implement VH / MIS Reject → permanently closed
- [x] **T-1008** Implement MIS Post to SAP → Completed (after SAP + Material Master success)
- [x] **T-1009** Implement NPD resubmission after Rework
- [x] **T-1010** Implement MG request creation trigger (in-app Save Draft / Submit)
- [x] **T-1011** Implement MG Request ID generation (`MG-YYYY-###`)
- [x] **T-1012** Implement MG Submit → route to Consultant
- [x] **T-1013** Implement Consultant Complete → Completed
- [x] **T-1014** Implement MG Rework → route to Initiator
- [x] **T-1015** Implement MG Reject → permanently closed
- [x] **T-1016** Implement MG resubmission after Rework
- [ ] **T-1017** Configure Power Automate flows (or in-app routing — confirm OPEN-006)
- [ ] **T-1018** Test all workflow paths end-to-end

---

## Phase 11 — SAP Integration

- [x] **T-1101** Confirm SAP interface / API specification with ROCA (Material Master Creation REST API technical document)
- [x] **T-1102** Create SAP Material Master payload builder (`sapMaterialMasterFieldConfig` + `sapMaterialMasterPayload`)
- [x] **T-1103** Map NPD Item Details, General Information, and Other Details to TY_DATA fields and documented lengths
- [x] **T-1104** Post to SAP: one `createZMatMast` call per Item Details line (`SAP=false` only); set `NPD_ItemDetails.SAP=true` only after success
- [x] **T-1104a** Post to SAP sends new MIS lines in on-screen grid order (top to bottom), not reverse Id order
- [x] **T-1105** Treat documented `status=True/False` as the result; surface the SAP message on failure (success is the item `SAP` flag, not a second request column)
- [x] **T-1106** Approve the NPD request only after every line is accepted by SAP and written to `NPD_MaterialMaster`
- [x] **T-1107** On SAP or Material Master failure, keep status unchanged; successful lines stay `SAP=true` and are not sent again
- [x] **T-1107a** Post to SAP stops when the network drops, clears the loader, and stays on the form. Restoring the network does not post the remaining lines. The next Post to SAP sends only `SAP=false` lines; `SAP=true` lines are not posted again
- [ ] **T-1108** Validate Plant Code, Storage Location, Profit Center, MRP fields before post
- [ ] **T-1109** Validate Valuation Class and Class Type before post
- [ ] **T-1110** Validate Material Extension before post
- [ ] **T-1111** Test SAP posting end-to-end in UAT
- [x] **T-1112** Configure Development / Production SAP API URLs in `Config.SapMaterialMasterApi` (Production URL left blank until the client provides it)

---

## Phase 12 — Material Master Integration

- [x] **T-1201** Define NPD Completed → Material Master field mapping (Item Details → `NPD_MaterialMaster` via `buildMaterialMasterInsertPayload`)
- [x] **T-1202** Implement automatic Material Master population on final MIS Post to SAP (`insertMaterialMasterFromNpdItems`, ItemType=New + NPDRequest lookup)
- [x] **T-1203** Map all required Material Master fields from NPD Item Details + request Brand / Material Type
- [x] **T-1203a** Populate Material Master *Code columns from `NPD_Lookup.LookupCode` for every lookup-based Item Details field (same resolver as SAP payload)
- [x] **T-1204** Implement duplicate detection / handling (Initiator Submit + MIS Post to SAP; short TTL index cache)
- [x] **T-1205** Handle Material Master creation failures (status unchanged; error surfaced; partial SAP lines retained)
- [ ] **T-1206** Test with completed NPD sample record
- [ ] **T-1207** Verify Material Master data accuracy
- [ ] **T-1208** Verify Admin Material Master list reflects auto-populated records

---

## Phase 13 — Analytics & Reports

- [ ] **T-1301** Implement Reports navigation (all roles)
- [ ] **T-1302** Implement role-based report visibility
- [ ] **T-1303** Implement NPD request count reports
- [ ] **T-1304** Implement Material Group request count reports
- [ ] **T-1305** Implement status-based reporting
- [ ] **T-1306** Implement search / filter on reports
- [ ] **T-1307** Implement Export on reports where applicable
- [ ] **T-1308** Validate report data accuracy per role scope
- [ ] **T-1309** Validate Initiator sees own data only in reports
- [ ] **T-1310** Validate Admin sees all data in reports

---

## Phase 14 — Email Notifications (Blocked)

> **Blocker BLK-001:** Email content pending from ROCA team.

- [ ] **T-1401** Receive final email content from ROCA
- [ ] **T-1402** Identify all notification scenarios and recipients
- [x] **T-1403** Create email templates
- [x] **T-1404** Implement notification triggers (in-app `npdNotificationService` / `materialGroupNotificationService`)
- [x] **T-1405** Include Request ID, details, status, rework info in emails
- [ ] **T-1406** Test each notification scenario
- [ ] **T-1407** UAT notification flow
- [ ] **T-1408** Enable notifications in production

---

## Phase 15 — Testing

- [ ] **T-1501** Unit test — SPServices core CRUD functions
- [ ] **T-1502** Unit test — Redux reducers and selectors
- [ ] **T-1503** Unit test — validation helpers (NPD, Material Group)
- [ ] **T-1504** Unit test — role resolution service
- [ ] **T-1505** Unit test — SAP payload builder and conditional logic
- [ ] **T-1506** Integration test — NPD create → submit → approve → SAP flow
- [ ] **T-1507** Integration test — Material Group create → consultant complete flow
- [ ] **T-1508** Workflow test — all NPD paths (happy, rework, reject)
- [ ] **T-1509** Workflow test — all Material Group paths (happy, rework, reject)
- [ ] **T-1510** Negative test — missing mandatory fields, invalid lengths
- [ ] **T-1511** Negative test — unauthorized role actions blocked
- [ ] **T-1512** Negative test — rejected request resubmission blocked
- [ ] **T-1513** Security test — role bypass / URL access attempts
- [ ] **T-1514** Regression test — master data, existing requests, permissions
- [ ] **T-1515** UI test — wireframe match for all screens per role
- [ ] **T-1516** Performance test — large item grids and list pagination

---

## Phase 16 — UAT

- [ ] **T-1601** UAT — Admin master data management
- [ ] **T-1602** UAT — Initiator NPD creation, draft, submit, rework, resubmit
- [ ] **T-1603** UAT — VH-Marketing Manager approve, rework, reject
- [ ] **T-1604** UAT — MIS Coordinator SAP configuration and Post to SAP
- [ ] **T-1605** UAT — Material Master auto-population after NPD completion
- [ ] **T-1606** UAT — Initiator Material Group creation and submission
- [ ] **T-1607** UAT — Consultant complete, rework, reject
- [ ] **T-1608** UAT — Reports and export per role
- [ ] **T-1609** UAT — Search, filter, and status badges
- [ ] **T-1610** UAT defect logging and resolution
- [ ] **T-1611** UAT sign-off from business stakeholders
- [ ] **T-1612** UAT sign-off documented in project records

---

## Phase 17 — Deployment

- [ ] **T-1701** Complete all development phases
- [ ] **T-1702** Complete all testing phases
- [ ] **T-1703** Complete UAT with business sign-off
- [ ] **T-1704** Prepare production SharePoint lists and permissions
- [ ] **T-1705** Load production master data
- [ ] **T-1706** Deploy SPFx package to App Catalog
- [ ] **T-1707** Enable Power Automate flows in production
- [ ] **T-1708** Configure SAP connectivity in production
- [ ] **T-1709** Run production smoke tests (login, role, create, approve, SAP, MG)
- [ ] **T-1710** Run post-deployment regression
- [ ] **T-1711** Obtain business sign-off
- [ ] **T-1712** Hand over support documentation
- [ ] **T-1713** Archive project documents and final TaskList / Checklist

---

## Blockers & Open Items

| ID | Description | Impacts Tasks | Status |
|---|---|---|---|
| BLK-001 | Email notification content pending from ROCA | T-1401–T-1408 | Open |
| OPEN-001 | Exact SharePoint internal field names TBD | T-0210–T-0223 | Mostly documented in `Config.ts` — residual TBD |
| OPEN-002 | SAP interface specification | T-1101–T-1112 | Resolved — Material Master Creation REST API technical document |
| OPEN-003 | Workflow Configuration scope (global vs per-brand) | T-0460–T-0462, T-1017 | To Confirm |
| OPEN-004 | Material Group Request ID format | T-1011 | Resolved — `MG-YYYY-###` |
| OPEN-005 | Material Master catalog: list `NPD_MaterialMaster` (ItemType Old/New, NPDRequest lookup); Phase A list + Post to SAP New inserts done; manual Add/Import still later | T-0470–T-0479a, T-1201–T-1205 | Phase A + auto-populate done — manual writes TBD |
| OPEN-006 | Power Automate vs in-app routing | T-1017 | Accepted — in-app routing/notifications; PA optional |

---

## Change Log

| Date | Change | Tasks Affected |
|---|---|---|
| 10 Sep 2026 | Initial TaskList created from TechnicalArchitecture + TRD + Master doc | All |
| 10 Sep 2026 | Marked Phase 1 setup tasks complete (SPFx, PnP v4, PrimeReact, theme) | T-0101–T-0107, T-0110–T-0113, T-0120–T-0122 |
| 17 Sep 2026 | Standardized search placeholders ('Search here' / Plant) and unified common DataTable layout across all NPD views | T-0501–T-0508 |
| 18 Sep 2026 | Fixed NPD Item Details Excel import header matching (trim + lowercase + whitespace-insensitive) so template columns are not marked missing | T-0517 |
| 18 Sep 2026 | Role-based View/Edit/approval actions: View is read-only, Edit first when the user can act, no Delete on request tables, VH/MIS nav limited to permitted modules | T-0311–T-0313, T-0502, T-0533, T-0602 |
| 18 Sep 2026 | Added read-only Workflow Status dialog on request list Actions; current Pending step highlighted from WorkFlowJSON | T-0509 |
| 18 Sep 2026 | Workflow Status highlights logged-in user roles; empty approver status shows Pending; BroadcastChannel Editing Restricted lock across tabs | T-0509, T-0535 |
| 18 Sep 2026 | Save Draft uses the Submit line-item progress bar; BroadcastChannel notifies View/Edit/any action; Item Details paginate at 7 rows; Workflow is its own column (hidden on Draft); highlight only the current pending workflow role | T-0509, T-0514, T-0519, T-0535 |
| 18 Sep 2026 | Centered DataTable empty states; Pending status shows current workflow role; Current Approver column; Item Details render memoization | T-0501, T-0508, T-0514 |
| 21 Sep 2026 | Compact Cannot Delete; Lookup Code validation order; ApproversMaster IsDelete; Workflow full-chain save; success toast format; Brand + Item Details options on app init | T-0304a, T-0411a, T-0415d, T-0463a, T-0510a, T-0514a |
| 21 Sep 2026 | Cannot Delete compact overrides; BME Export; Export disabled when empty; Modified order; data-driven Status filters | T-0415d, T-0453a |
| 21 Sep 2026 | RoleMaster IsDelete; MultiValueCell for multi-value DataTable columns | T-0500b, T-0496e |
| 22 Sep 2026 | MIS Other Details section (Plant Code / Storage / MRP / Profit Center / Valuation / Class Type / Material Extension); save on MIS Rework/Reject/Post; form scroll + Brand display for non-Initiator roles | T-0705–T-0711, T-0715 |
| 22 Sep 2026 | MIS Rework/Reject persist Status + NPD_ApproverComments; inline Approver Remarks + Audit Log; Profit Center label-only dropdown; remove Item-added overlay on workflow | T-0713–T-0715, T-0717, T-0718 |
| 23 Sep 2026 | VH email Approve/Reject/Rework open NPDApproverMail page (`RequestID` + `Action`); confirm UI writes NPD_Request + Approver Comments | T-0615 |
| 24 Sep 2026 | NPD Item Details: highlight only rows added by MIS Coordinator (yellow + amber border); persist for Initiator & VH views; Initiator rows unhighlighted; fix MG Initiator row highlight | T-0719 |
| 24 Sep 2026 | NPDApproverMail: condition-based single-line messages with no icon/title; exact success, already submitted, not required, and not part of workflow messages | T-0616 |
| 24 Sep 2026 | Empty Title on spAddItem for NPD_Request (Drafts), NPD_ApproverComments, NPD_MaterialGroupAuditLogs; existing Request ID generation logic preserved on submit | T-1003a |
| 24 Sep 2026 | Keep SharePoint default suite bar visible; add Action Via column to audit log tables (System/Mail); format Action On as DD/MM/YYYY hh:mm A; remove CC on emails (To only); email header background #774dec | T-0617 |
| 25 Sep 2026 | Auto-refresh lookup options on component navigation; Sprint 2 unit test cases (.txt + .xls) covering VH, MIS, NPDApproverMail, MG Consultant flow, and navigation refresh; End-to-End Code Review document updated | T-0618, T-0915, T-1004 |
| 25 Sep 2026 | Export loader; Lookup/Lookup Type/BME dialog closes before save; case-insensitive duplicates; remove Initiator Remarks; last-approver completion email to Initiator (NPD + MG) | T-0619–T-0623 |
| 25 Sep 2026 | Role-grouped side navigation: separate Initiator / VH / MIS / Consultant / Admin sections with `?as=` scoped list data (brand-filtered Initiator vs unscoped Admin) | T-0134a, T-0307a |
| 26 Sep 2026 | ApproversMaster System scoping — only NPD/MG systems grant app roles; ignore blank and unrelated systems (e.g. Transit Breakage Initiator) | T-0304, T-0307, R-SEC03a |
| 26 Sep 2026 | Fix duplicate MG error toasts on Consultant Complete / Save Draft / Submit | T-0920 |
| 27 Sep 2026 | Other Details MIS-module-only until Approved; NPD Item Details chronological order | T-0720, T-0721 |
| 27 Sep 2026 | Item Details MultiSelect overlay aligned to trigger; option labels ellipsize | T-0514b |
| 28 Sep 2026 | Material Group Audit Log chronological order matching NPD | T-0922 |
| 28 Sep 2026 | Import Excel headers must match module FieldLabels; early reject on browse/drop via shared `validateRequiredImportHeaders` + `ImportDialog.expectedHeaders` | T-0498a, T-0517 |
| 28 Sep 2026 | Short Import missing-columns message; plain template download without Excel validations | T-0498b |
| 28 Sep 2026 | Lookup/Lookup Type no special characters; DataTable paginator only when needed | T-0411b, T-0411c |
| 28 Sep 2026 | Space-insensitive lowercase list search across all modules | T-0411d |
| 28 Sep 2026 | Multi-tab duplicate guards — fresh SharePoint assert before Workflow / BME / Lookup Type import / Lookup import persist | T-0466 |
| 28 Sep 2026 | Submit / Approve validates every Item Details grid row (blank lines not skipped) | T-0523a |
| 28 Sep 2026 | Item Details single-select MultiSelect: no checkboxes, searchable dropdown look | T-0514a |
| 28 Sep 2026 | NPD/MG Initiator visibility is the stored Initiator person (NPD also brand-scoped); VH brand-only; MIS/Admin all | T-0501b |
| 29 Sep 2026 | Item Details unique fields + import Already exists; Drafts Initiator-only; S.No pagination fix | T-0523b, T-0523c, T-0501c |
| 29 Sep 2026 | Item Details header bulk Delete next to Add/Import | T-0515a |
| 29 Sep 2026 | MIS Item Details validation on Post/Approve; Status not sortable; Current Approver search; centered EmptyDash | T-0523d, T-0705a, T-0411e, T-0411f, T-0501d |
| 29 Sep 2026 | MIS Rework/Reject/Post require Item Details + Profit Center; MG Description unique vs Lookup Title | T-0523e, T-0705b, T-0811a |
| 01 Oct 2026 | Min. Qty/Box Qty digits-only while keeping SP text column / InputText | T-0515b |
| 01 Oct 2026 | No leading spaces on text entry; Rework→Draft→Resubmit; Profit Center * | T-0515c, T-0519a, T-0705c |
| 01 Oct 2026 | Other Details post-MIS load from NPD_Request; cleared Material Extension stays empty | T-0705d |
| 01 Oct 2026 | Consultant MG email Login uses SafeLinks-safe npdRoute like NPD approvers | T-0817 |
| 01 Oct 2026 | MG Submit blocks duplicate Code/Description across masters; empty Code allowed | T-0811b |
| 01 Oct 2026 | Consultant Complete/Rework/Reject require Code; duplicate Code check Complete-only (clarified 14 Oct) | T-0811c |
| 01 Oct 2026 | Success toast after Submit uses app flashMessage (not form Toast) | T-0812 |
| 01 Oct 2026 | Login syncs current VH (by brand) / MIS / Consultant from ApproversMaster onto Pending and Rework NPD WorkFlowJSON only | T-0315 |
| 01 Oct 2026 | New NPD / New MG sidebar (and MG New Request) always open a blank create form | T-0316 |
| 01 Oct 2026 | Material Master Phase A scope reviewed (read-only list from `NPD_MaterialGroupRequests`; Existing/New tabs; paged fetch; no implement yet) | T-0469, T-0470–T-0479a |
| 01 Oct 2026 | Material Master Phase A implemented: Existing/New tabs, paged fetch, search/date/initiator filters, export | T-0470–T-0473b, T-0476, T-0479a |
| 02 Oct 2026 | Material Master duplicate check on Submit / Post to SAP; insert New rows on final Post to SAP | T-0526, T-1201–T-1204 |
| 02 Oct 2026 | Processing loader during MM validation; restore Submit item progress bar (Pending overlay no longer hides it) | T-0526a |
| 03 Oct 2026 | MIS Post to SAP calls createZMatMast per Item Details line; Material Master insert and approval only after SAP success; retries skip `SAP=true` | T-1101–T-1107, T-1112 |
| 05 Oct 2026 | Material Master insert fills *Code columns from NPD_Lookup.LookupCode for all lookup-based fields | T-1203a |
| 06 Oct 2026 | Sync TaskList to implemented work: foundation slices/services, SP list confirmations, VH/MIS/Consultant gates, Post to SAP → Completed, MG workflow triggers, MM failure handling, in-app notification triggers; resolve OPEN-002/004/006 notes | T-0115, T-0123, T-0144, T-0150–T-0156, T-0168, T-0207–T-0211, T-0219–T-0223, T-0486, T-0612–T-0613, T-0712, T-0716, T-0914, T-1001, T-1008, T-1010–T-1012, T-1205, T-1404 |
| 07 Oct 2026 | Excel import: no silent numeric extract; reject special chars with row/field messages; Lookup template download preserves Library formatting | T-0498c, T-0498d, T-0517a |
| 07 Oct 2026 | Item Details Bulk Delete when &gt;2 rows; MG Code+Description single Lookup check; Import validation columns S.NO + Error only | T-0515a, T-0811d, T-0498e |
| 09 Oct 2026 | Draft / Rework shows unsaved JSON backup rows without inserting them; Resubmit inserts only the missing rows. Post to SAP stops on network loss, stays on the form, and retries only `SAP=false` lines | T-0526b, T-1107a |
| 11 Oct 2026 | Submit network drop: stop Item Details inserts immediately, do not auto-resume, retry only remaining list rows; Draft Products = saved `NPD_ItemDetails` count; progress bar = remaining only | T-0526c |
| 12 Oct 2026 | MIS Item Details rows display first; Item Details soft-delete via IsDeleted + filter active rows on fetch/resubmit | T-0721, T-0721a |
| 14 Oct 2026 | ApproversMaster cache + skip VH/MIS brand/plant prefetch; ItemDetailsCount list Products; Draft/Submit promote-only / hydrate skip backup; MG duplicate Code check Complete-only | T-0526d, T-0526e, T-0811c |
| 14 Oct 2026 | Reusable UI action labels centralized in `Config.ActionLabels` / `Config.Add` / `Config.Edit` / … | T-0150a |
| 15 Oct 2026 | MIS Rework/Reject skip Item Details empty validation; Post to SAP validates Item Details → Profit Center → Comments; offline recovery resubmit rewrites Attachments JSON with latest form edits | T-0523e, T-0523f, T-0526f |
| 26 Nov 2026 | Document MIS/Initiator enhancements: Profit Center rules and exact MG3 match, recalc after manual change, Armani/Laufen lock, MIS Brand options, General Info save on Post to SAP only, Other Details refresh and Plant Master race fix, Exp/Imp Group + `exp_imp`, Class Type layout, lock GI/PC/Material Extension after any SAP post, Lookup Type Required, Item Details mandatory/import/freeze/yellow row, SAP post order | T-0134c, T-0409a, T-0510b, T-0514c, T-0514d, T-0519b, T-0704, T-0722–T-0731, T-1104a |

---

## Working Rules

1. Check off tasks immediately when completed — do not batch updates.
2. If a task is blocked, note the blocker ID in the task row comment or Blockers table.
3. If scope changes, add new tasks and reference a Change Request in `ROCA_NPD_Project_Master.md`.
4. Update the Progress Summary table after each work session.
5. Cross-verify completed tasks against `Checklist.md` before marking phase complete.

---

*End of TaskList.*
