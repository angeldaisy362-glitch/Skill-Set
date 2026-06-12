const FORM_API_NAME = "skillset_list";
const EMPLOYEE_STATUS_FORM_API_NAME = "P_Employee";
const DEPARTMENT_FORM_API_NAMES = ["department", "Department"];
const EMPLOYEE_STATUS_FIELD_API_NAME = "skill_approval_status";
const EMPLOYEE_FORM_NAMES = ["employee", "Employee"];
const LIST_LIMIT = 200;
const DEFAULT_RANK_FIELD_KEY = "rank";
const CONCURRENT_PROFILE_LOOKUPS = 6;
const PEOPLE_API_CONNECTION_NAME = "people";
const SUPER_ADMIN_EMAIL = "";
const APPROVAL_NOTIFICATION_FN_NAME = "";
const EMPLOYEE_DIRECTORY_FETCH_FN_NAME = "employee_directory_fetch";
const SKILLSET_LIST_FETCH_FN_NAME = "skillset_list_fetch";
const PENDING_MESSAGE_STORAGE_KEY = "skillset.pendingMessage";
const UI_APPROVAL_PREVIEW_STORAGE_KEY = "skillset.uiApprovalPreview";
const ORGANIZATION_CONTACT_EMAIL_CANDIDATES = [
  "ContactMailId",
  "contactMailId",
  "contact_mail_id",
  "AdminMailId",
  "adminMailId",
  "SuperAdminEmail",
  "superAdminEmail",
  "Email",
  "email",
  "response.result.ContactMailId",
  "response.result.contactMailId",
  "response.ContactMailId",
  "data.ContactMailId"
];

const EMPLOYEE_NAME_CANDIDATES = ["Employee1", "Employee", "Employee_Name"];
const EMPLOYEE_ID_CANDIDATES = ["Employee1.ID", "Employee.ID", "EmployeeID", "employeeId"];
const DEPARTMENT_CANDIDATES = ["Department", "Department.Name", "Department_Name", "department", "departmentName", "Department1", "Department1.Name"];
const LINE_OF_SERVICE_CANDIDATES = ["Line_of_Service", "Line of Service", "lineOfService", "LineOfService", "LOS", "line_of_service"];
const DESIGNATION_CANDIDATES = [
  "Designation",
  "Designation.Name",
  "designation",
  "Designation_Name",
  "Role",
  "Role_Name",
  "Title",
  "Job_Title"
];
const REPORTING_MANAGER_CANDIDATES = [
  "Reporting_To.Name",
  "Reporting_To.Employee_Name",
  "ReportingTo.Name",
  "ReportingTo.Employee_Name",
  "Reporting_Manager.Name",
  "Reporting_Manager.Employee_Name",
  "ReportingManager.Name",
  "ReportingManager.Employee_Name",
  "Reports_To.Name",
  "ReportsTo.Name",
  "Manager.Name",
  "manager.name",
  "Reporting_To",
  "ReportingTo",
  "Reporting_Manager",
  "ReportingManager",
  "Reporting Manager",
  "Reports_To",
  "ReportsTo",
  "Manager",
  "manager"
];
const REPORTING_MANAGER_ID_CANDIDATES = [
  "Reporting_To.ID",
  "ReportingTo.ID",
  "Reporting_Manager.ID",
  "ReportingManager.ID",
  "Reports_To.ID",
  "ReportsTo.ID",
  "Manager.ID",
  "manager.ID"
];
const REPORTING_MANAGER_EMAIL_CANDIDATES = [
  "Reporting_To.EmailID",
  "Reporting_To.Email",
  "ReportingTo.EmailID",
  "ReportingTo.Email",
  "Reporting_Manager.EmailID",
  "Reporting_Manager.Email",
  "ReportingManager.EmailID",
  "ReportingManager.Email",
  "Manager.EmailID",
  "Manager.Email",
  "manager.EmailID",
  "manager.Email"
];
const EMAIL_CANDIDATES = ["EmailID", "Email", "email", "mailId", "workEmail"];
const PHOTO_CANDIDATES = [
  "Photo_URL",
  "PhotoUrl",
  "PhotoURL",
  "profilePhoto",
  "Profile_Photo",
  "ProfilePhoto",
  "Employee_Image",
  "Photo",
  "photo"
];

const SKILL_FIELD_CANDIDATES = ["skill", "Skill"];
const SKILL_CATEGORY_CANDIDATES = ["skill_category", "Skill_Category", "Skill Category"];
const SKILL_TYPE_CANDIDATES = ["skill_type", "Skill_Type", "Skill Type"];
const SKILL_RANK_TYPE_CANDIDATES = ["skill_rank_type", "Skill_Rank_Type", "Skill Rank Type"];
const RANK_FIELD_CANDIDATES = ["rank", "Rank"];
const NOTES_FIELD_CANDIDATES = ["notes", "Notes", "note", "Note"];
const FORM_COMPLETION_STATUS_CANDIDATES = [
  "form_completion_status",
  "Form_Completion_Status",
  "FormCompletionStatus",
  "Form Completion Status"
];
const APPROVAL_STATUS_CANDIDATES = [
  "approval_status",
  "Approval_Status",
  "ApprovalStatus",
  "Approval Status"
];
const APPROVED_BY_CANDIDATES = [
  "ModifiedBy",
  "Modified_By",
  "modifiedBy",
  "UpdatedBy",
  "Updated_By",
  "updatedBy",
  "ApprovedBy",
  "Approved_By",
  "approvedBy"
];
const APPROVED_TIME_CANDIDATES = [
  "ModifiedTime",
  "Modified_Time",
  "modifiedTime",
  "UpdatedTime",
  "Updated_Time",
  "updatedTime",
  "ApprovedTime",
  "Approved_Time",
  "approvedTime"
];
const HISTORY_SECTION_CANDIDATES = ["Employee Records", "Employee Record", "Employee Details"];
const HISTORY_EMPLOYEE_FIELD_CANDIDATES = ["employee1", "Employee1", "employee", "Employee"];
const HISTORY_RANK_FIELD_CANDIDATES = ["rank1", "Rank1", "rank", "Rank"];
const HISTORY_TIME_FIELD_CANDIDATES = ["upgrade_time", "Upgrade_Time", "UpgradeTime", "Upgrade Time"];
const HISTORY_UPDATED_BY_FIELD_CANDIDATES = ["updated_by", "Updated_By", "updatedby", "UpdatedBy", "Updated By"];
const HISTORY_NOTES_FIELD_CANDIDATES = ["notes", "Notes", "note", "Note"];
const FORM_COMPLETION_OPTIONS = ["Not Started", "In progress", "Completed"];
const APPROVAL_STATES = {
  draft: "Draft",
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected"
};
const CURRENT_USER_ID_CANDIDATES = [
  "employeeId",
  "EmployeeID",
  "employeeID",
  "employeeid",
  "erecNo",
  "ErecNo",
  "ERECNO",
  "recordId",
  "id",
  "Id",
  "userId",
  "userid",
  "ZUID",
  "zuid"
];
const CURRENT_USER_NAME_CANDIDATES = [
  "name",
  "Name",
  "displayName",
  "DisplayName",
  "userName",
  "UserName",
  "Employee_Name",
  "employeeName",
  "EmployeeName",
  "fullName",
  "FullName",
  "loginUserName",
  "LoginUserName"
];
const CURRENT_USER_EMAIL_CANDIDATES = ["email", "Email", "mailId", "EmailID", "emailId", "workEmail"];
const CURRENT_USER_ROLE_CANDIDATES = ["role", "Role", "roleName", "RoleName", "userType", "UserType", "designation"];
const CURRENT_USER_ADMIN_CANDIDATES = ["isAdmin", "IsAdmin", "admin", "Admin", "is_admin"];
const ZOHO_ROLE_CANDIDATES = [
  "Zoho_Role",
  "zoho_role",
  "ZohoRole",
  "zohoRole",
  "User_Role",
  "user_role",
  "Role",
  "role",
  "Role_Name",
  "roleName"
];
const RANK_PRESET_MAP = {
  boolean: ["Yes", "No"],
  metered: ["1", "2", "3", "4", "5", "None", "NA"],
  fluency: ["Native", "Fluent", "Professional", "Beginner", "None"]
};
const MATRIX_RANK_DEFINITIONS = {
  metered: [
    { title: "NA", rank: "NA", description: "Not Applicable", projects: "NA" },
    { title: "None", rank: "0", description: "No Exposure", projects: "0" },
    { title: "Trained", rank: "1", description: "Training Completed", projects: "0" },
    { title: "Tested", rank: "2", description: "Can Support Configuration", projects: "1-2" },
    { title: "Independent", rank: "3", description: "Can Execute Configuration Independently", projects: "2-5" },
    { title: "Lead", rank: "4", description: "Can Lead Blueprinting and Configuration", projects: "5-10" },
    { title: "Mentor", rank: "5", description: "Can Teach Others", projects: "10+" }
  ],
  boolean: [
    { title: "Yes", rank: "Yes", description: "", projects: "-" },
    { title: "No", rank: "No", description: "", projects: "-" }
  ],
  fluency: [
    { title: "Native", rank: "Native", description: "Complete Mastery", projects: "-" },
    { title: "Fluent", rank: "Fluent", description: "Full Proficiency", projects: "-" },
    { title: "Professional", rank: "Professional", description: "Working Proficiency", projects: "-" },
    { title: "Beginner", rank: "Beginner", description: "Basic Knowledge", projects: "-" },
    { title: "None", rank: "None", description: "No Experience", projects: "-" }
  ]
};

const state = {
  initialized: false,
  records: [],
  allSkillRecords: [],
  employees: [],
  filteredEmployees: [],
  employeeCache: {},
  currentUser: null,
  organizationId: "",
  organizationContactEmail: "",
  currentEmployee: null,
  lastSearch: "",
  submitApprovalIntentUntil: 0,
  dashboardFilters: {
    search: "",
    employee: "",
    category: "",
    skill: "",
    rankType: "",
    rank: "",
    department: "",
    approval: ""
  },
  matrixFilters: {
    employees: ["All Employees"],
    skill: "",
    ranks: [],
    department: "",
    lineOfService: ""
  },
  historyUpdateStrategy: null,
  formMeta: {
    rankFieldKey: DEFAULT_RANK_FIELD_KEY,
    rankOptions: [],
    historySection: null,
    formCompletionFieldKey: "",
    approvalFieldKey: ""
  },
  pendingMessage: null,
  departmentMasterOptions: [],
  lineOfServiceMasterOptions: []
};

window.addEventListener("load", function () {
  bindEvents();
  hideSubmitApprovalModal();
  showLoadingOverlay("Loading SkillSet...");
  initializeWidget();
});

function bindEvents() {
  document.getElementById("employeesTabBtn").addEventListener("click", function () {
    navigateToPrimaryTab("employees");
  });

  const dashboardTabBtn = document.getElementById("dashboardTabBtn");
  if (dashboardTabBtn) {
    dashboardTabBtn.addEventListener("click", function () {
      navigateToPrimaryTab("dashboard");
    });
  }
  document.getElementById("matrixTabBtn").addEventListener("click", function () {
    navigateToPrimaryTab("matrix");
  });

  document.getElementById("searchInput").addEventListener("input", function (event) {
    applyFilter(event.target.value || "");
  });

  document.getElementById("backBtn").addEventListener("click", function () {
    navigateToDirectory();
  });

  document.getElementById("editBtn").addEventListener("click", function () {
    enterEditMode();
  });

  document.getElementById("cancelBtn").addEventListener("click", function () {
    cancelEditMode();
  });

  document.getElementById("saveBtn").addEventListener("click", function () {
    saveEmployeeRanks();
  });

  document.getElementById("submitApprovalBtn").addEventListener("click", function () {
    state.submitApprovalIntentUntil = Date.now() + 500;
    submitEmployeeForApproval();
  });

  document.getElementById("approveBtn").addEventListener("click", function () {
    applyApprovalDecision(APPROVAL_STATES.approved);
  });

  document.getElementById("rejectBtn").addEventListener("click", function () {
    applyApprovalDecision(APPROVAL_STATES.rejected);
  });

  document.getElementById("recallBtn").addEventListener("click", function () {
    recallEmployeeApproval();
  });

  const submitApprovalCancelBtn = document.getElementById("submitApprovalCancelBtn");
  if (submitApprovalCancelBtn) {
    submitApprovalCancelBtn.addEventListener("click", function () {
      hideSubmitApprovalModal();
    });
  }

  const submitApprovalConfirmBtn = document.getElementById("submitApprovalConfirmBtn");
  if (submitApprovalConfirmBtn) {
    submitApprovalConfirmBtn.addEventListener("click", function () {
      hideSubmitApprovalModal();
      submitApprovalRequest();
    });
  }

  const submitApprovalModal = document.getElementById("submitApprovalModal");
  if (submitApprovalModal) {
    submitApprovalModal.addEventListener("click", function (event) {
      if (event.target === submitApprovalModal) {
        hideSubmitApprovalModal();
      }
    });
  }

  document.getElementById("detailSkillsTabBtn").addEventListener("click", function () {
    setDetailTab("skills");
  });

  document.getElementById("detailHistoryTabBtn").addEventListener("click", function () {
    setDetailTab("history");
  });

  const detailRankDescriptionTabBtn = document.getElementById("detailRankDescriptionTabBtn");
  if (detailRankDescriptionTabBtn) {
    detailRankDescriptionTabBtn.addEventListener("click", function () {
      setDetailTab("rank-description");
    });
  }



  bindDashboardEvents();
  bindMatrixEvents();
  bindEmployeeHistoryEvents();

  window.addEventListener("popstate", function () {
    renderRoute();
  });
}

function bindDashboardEvents() {
  document.getElementById("dashboardSearchInput").addEventListener("input", function (event) {
    state.dashboardFilters.search = (event.target.value || "").trim();
    renderDashboard();
  });

  document.getElementById("dashboardEmployeeFilter").addEventListener("change", function (event) {
    state.dashboardFilters.employee = event.target.value || "";
    renderDashboard();
  });

  document.getElementById("dashboardCategoryFilter").addEventListener("change", function (event) {
    state.dashboardFilters.category = event.target.value || "";
    renderDashboard();
  });

  document.getElementById("dashboardSkillFilter").addEventListener("change", function (event) {
    state.dashboardFilters.skill = event.target.value || "";
    renderDashboard();
  });

  document.getElementById("dashboardRankTypeFilter").addEventListener("change", function (event) {
    state.dashboardFilters.rankType = event.target.value || "";
    renderDashboard();
  });

  document.getElementById("dashboardRankFilter").addEventListener("change", function (event) {
    state.dashboardFilters.rank = event.target.value || "";
    renderDashboard();
  });

  document.getElementById("dashboardDepartmentFilter").addEventListener("change", function (event) {
    state.dashboardFilters.department = event.target.value || "";
    renderDashboard();
  });

  document.getElementById("dashboardApprovalFilter").addEventListener("change", function (event) {
    state.dashboardFilters.approval = event.target.value || "";
    renderDashboard();
  });

  document.getElementById("dashboardClearBtn").addEventListener("click", function () {
    state.dashboardFilters = {
      search: "",
      employee: "",
      category: "",
      skill: "",
      rankType: "",
      rank: "",
      department: "",
      approval: ""
    };

    document.getElementById("dashboardSearchInput").value = "";
    document.getElementById("dashboardEmployeeFilter").value = "";
    document.getElementById("dashboardCategoryFilter").value = "";
    document.getElementById("dashboardSkillFilter").value = "";
    document.getElementById("dashboardRankTypeFilter").value = "";
    document.getElementById("dashboardRankFilter").value = "";
    document.getElementById("dashboardDepartmentFilter").value = "";
    document.getElementById("dashboardApprovalFilter").value = "";
    renderDashboard();
  });
}

function bindEmployeeHistoryEvents() {
  document.getElementById("employeeHistoryCategoryFilter").addEventListener("change", function (event) {
    if (!state.currentEmployee) {
      return;
    }
    state.currentEmployee.historyFilters.category = event.target.value || "";
    renderCurrentEmployee(state.currentEmployee.employeeKey);
  });

  document.getElementById("employeeHistorySkillFilter").addEventListener("change", function (event) {
    if (!state.currentEmployee) {
      return;
    }
    state.currentEmployee.historyFilters.skill = event.target.value || "";
    renderCurrentEmployee(state.currentEmployee.employeeKey);
  });

  document.getElementById("detailCategoryJumpFilter").addEventListener("change", function (event) {
    if (!state.currentEmployee) {
      return;
    }
    state.currentEmployee.categoryJump = event.target.value || "";
    if (state.currentEmployee.categoryJump) {
      jumpToEmployeeCategory(state.currentEmployee.categoryJump);
    }
  });
}

function bindMatrixEvents() {
  document.getElementById("matrixClearBtn").addEventListener("click", function () {
    state.matrixFilters = {
      employees: [],
      skill: "",
      ranks: [],
      department: "",
      lineOfService: ""
    };
    renderMatrixView();
  });

  document.getElementById("matrixHistoryClose").addEventListener("click", closeMatrixHistoryModal);
  document.getElementById("matrixHistoryBackdrop").addEventListener("click", closeMatrixHistoryModal);

  document.addEventListener("click", function (event) {
    if (!event.target.closest(".matrix-multi-select")) {
      document.querySelectorAll(".matrix-select-menu.is-open").forEach(function (node) {
        node.classList.remove("is-open");
      });
    }
  });
}

async function initializeWidget() {
  hideSubmitApprovalModal();
  beginLoading("Connecting to Zoho People...");
  setContext("Connecting to Zoho People...");
  setDirectoryState("Loading employees...", false);
  setDetailState("Loading employee skill details...", false);

  try {
    await ZOHO.embeddedApp.init();
    state.initialized = true;

    await Promise.allSettled([
      loadFormMetadata(),
      loadCurrentUserInfo(),
      loadOrganizationId()
    ]);

    const routeEmployeeKey = getRouteEmployeeKey();
    const routePrimaryTab = getRoutePrimaryTab();

    await loadEmployeeDirectoryOnly();
    if (routeEmployeeKey && isCurrentUserAdmin()) {
      await loadEmployeeSkillsetByKey(routeEmployeeKey, { render: false });
    } else if (routePrimaryTab === "dashboard" || routePrimaryTab === "matrix") {
      await loadRecords();
    }

    if (state.records.length && getRouteEmployeeKey()) {
      renderRoute();
    }
  } catch (error) {
    console.error("[SkillSetDirectory] init error", error);
    setContext("Zoho initialization failed");
    setDirectoryState("Unable to initialize the Zoho People widget. Check the browser console for details.", true);
    showView("directory");
  } finally {
    endLoading();
  }
}

async function loadEmployeeDirectoryOnly() {
  if (!state.initialized) {
    return;
  }

  document.getElementById("employeeGrid").hidden = true;
  beginLoading("Loading employees...");
  setDirectoryState("Loading employees...", false);
  setContext("Loading employees...");

  try {
    if (isCurrentUserAdmin()) {
      const employeeDirectory = await loadEmployeeDirectoryFromStandalone();
      if (!Array.isArray(employeeDirectory) || !employeeDirectory.length) {
        throw new Error("Standalone directory returned no admin-visible employees.");
      }
      state.employeeDirectoryMode = true;
      state.employees = employeeDirectory;
      hydrateCurrentUserRoleFromDirectory();
      setContext(buildVisibleContextText());
      applyFilter(state.lastSearch, false);
      renderRoute();
      return;
    }
    await loadRecords({ render: false });
    renderRoute();
  } catch (error) {
    console.error("[SkillSetDirectory] load employee directory error", error);
    if (isCurrentUserAdmin()) {
      setDirectoryState("Unable to load employee records. Check the browser console for the Zoho response.", true);
      showView("directory");
      return;
    }

    state.employeeDirectoryMode = false;
    try {
      await loadRecords({ render: false });
      renderRoute();
      return;
    } catch (fallbackError) {
      console.error("[SkillSetDirectory] employee directory fallback error", fallbackError);
    }
    setDirectoryState("Unable to load employee records. Check the browser console for the Zoho response.", true);
    showView("directory");
  } finally {
    endLoading();
  }
}

async function loadFormMetadata() {
  try {
    const response = await ZOHO.People.API.getFormComponents({ formName: FORM_API_NAME });
    const rankField = findFieldMetaDeep(response, RANK_FIELD_CANDIDATES);
    const formCompletionField = findFieldMetaDeep(response, FORM_COMPLETION_STATUS_CANDIDATES);
    const approvalField = findFieldMetaDeep(response, APPROVAL_STATUS_CANDIDATES);
    const historySection = findTabularSectionMetaDeep(response, HISTORY_SECTION_CANDIDATES);

    state.formMeta = {
      rankFieldKey: rankField && rankField.key ? rankField.key : DEFAULT_RANK_FIELD_KEY,
      rankOptions: rankField && Array.isArray(rankField.options) ? rankField.options.slice() : [],
      historySection: historySection,
      formCompletionFieldKey: formCompletionField && formCompletionField.key ? formCompletionField.key : "",
      approvalFieldKey: approvalField && approvalField.key ? approvalField.key : ""
    };
    console.log("[SkillSetDirectory] form metadata", state.formMeta);
  } catch (error) {
    console.warn("[SkillSetDirectory] form metadata unavailable", error);
    state.formMeta = {
      rankFieldKey: DEFAULT_RANK_FIELD_KEY,
      rankOptions: [],
      historySection: null,
      formCompletionFieldKey: "",
      approvalFieldKey: ""
    };
  }
}

async function loadCurrentUserInfo() {
  try {
    const response = await ZOHO.People.API.getCurrUserInfo();
    state.currentUser = normalizeCurrentUser(response);
  } catch (error) {
    console.warn("[SkillSetDirectory] current user unavailable", error);
    state.currentUser = null;
  }
}

async function loadOrganizationId() {
  try {
    const response = await ZOHO.People.API.getOrganizationId();
    state.organizationId = extractOrganizationId(response);
  } catch (error) {
    console.warn("[SkillSetDirectory] organization id unavailable", error);
    state.organizationId = "";
  }
}

async function loadRecords(options) {
  const refreshOptions = options || {};
  if (!state.initialized) {
    return;
  }

  document.getElementById("employeeGrid").hidden = true;
  beginLoading("Loading employee skill records...");
  setDirectoryState("Loading employee skill records...", false);
  setContext("Loading records from skillset_list...");

  try {
    state.employeeDirectoryMode = false;
    const rows = await fetchAllRecords();
    let normalizedRecords = normalizeSkillRecords(rows);

    if (Array.isArray(refreshOptions.recordOverrides) && refreshOptions.recordOverrides.length) {
      normalizedRecords = mergeRecordOverrides(normalizedRecords, refreshOptions.recordOverrides);
    }

    if (refreshOptions.workflowPatch) {
      normalizedRecords = applyWorkflowPatchToRecords(normalizedRecords, refreshOptions.workflowPatch);
    }

    state.records = normalizedRecords;
    state.allSkillRecords = normalizedRecords.slice();
    const employeeDirectory = await loadEmployeeDirectoryFromEmployeeForm(state.records);
    state.employees = employeeDirectory.length
      ? employeeDirectory
      : buildEmployeeDirectory(state.records);
    hydrateCurrentUserRoleFromDirectory();

    setContext(buildVisibleContextText());

    if (!state.formMeta.rankOptions.length) {
      state.formMeta.rankOptions = buildRankOptionsFromRecords(state.records);
    }

    applyFilter(state.lastSearch, false);
    if (refreshOptions.render !== false) {
      await renderRoute();
    }

    // Defer the slower enrichment work so the first screen can render sooner.
    Promise.allSettled([
      loadDepartmentMasterOptions().then(function (options) {
        state.departmentMasterOptions = Array.isArray(options) ? options : [];
      }),
      enrichEmployeeDirectory(state.employees)
    ]).catch(function (error) {
      console.warn("[SkillSetDirectory] background enrichment error", error);
    });
  } catch (error) {
    console.error("[SkillSetDirectory] load records error", error);
    setDirectoryState("Unable to load SkillSet list records. Check the browser console for the Zoho response.", true);
    showView("directory");
  } finally {
    endLoading();
  }
}

async function loadEmployeeDirectoryFromEmployeeForm(records) {
  try {
    const rows = await fetchAllEmployeeFormRows();
    const profiles = normalizeEmployeeProfiles(rows);
    if (!profiles.length) {
      return [];
    }

    return buildEmployeeDirectoryFromProfiles(profiles, records || []);
  } catch (error) {
    console.warn("[SkillSetDirectory] employee form directory unavailable", error);
    return [];
  }
}

async function fetchAllEmployeeFormRows() {
  const allRows = [];
  const seen = new Set();
  let startIndex = -1;

  while (true) {
    const requestData = {
      formName: EMPLOYEE_STATUS_FORM_API_NAME,
      limit: LIST_LIMIT
    };

    if (startIndex >= 0) {
      requestData.startIndex = startIndex;
    }

    const response = await getBulkRecordsWithRetry(requestData, 5);
    const rows = extractRecordArray(response);
    if (!rows.length) {
      break;
    }

    let added = 0;
    rows.forEach(function (row, index) {
      const rowId = resolveRecordId(row) || ("employee-row-" + startIndex + "-" + index);
      if (seen.has(rowId)) {
        return;
      }
      seen.add(rowId);
      allRows.push(row);
      added += 1;
    });

    if (rows.length < LIST_LIMIT || !added) {
      break;
    }

    startIndex = allRows.length;
  }

  return allRows;
}

async function loadEmployeeDirectoryFromStandalone() {
  if (!ZOHO || !ZOHO.People || !ZOHO.People.API || !ZOHO.People.API.invokeStandaloneFunction) {
    return await loadEmployeeDirectoryFromEmployeeForm([]);
  }

  const response = await ZOHO.People.API.invokeStandaloneFunction({
    fnName: EMPLOYEE_DIRECTORY_FETCH_FN_NAME
  });
  console.groupCollapsed("[SkillSetDirectory][Debug] employee_directory_fetch raw response");
  console.log(response);
  console.groupEnd();
  const rows = extractStandaloneFunctionRows(response);
  console.groupCollapsed("[SkillSetDirectory][Debug] employee_directory_fetch extracted rows");
  console.log("count=", rows.length);
  console.log(rows.slice(0, 5));
  console.groupEnd();
  const profiles = normalizeEmployeeProfiles(rows).filter(function (profile) {
    const status = normalizeKey(profile && profile.employeeStatus);
    return !status || status === "active";
  });
  console.groupCollapsed("[SkillSetDirectory][Debug] employee_directory_fetch normalized active profiles");
  console.log("count=", profiles.length);
  console.log(profiles.slice(0, 5));
  console.groupEnd();
  if (!profiles.length) {
    return [];
  }
  return buildEmployeeDirectoryFromProfiles(profiles, []);
}

async function loadEmployeeSkillsetByKey(employeeKey, options) {
  const refreshOptions = options || {};
  const employee = getAccessibleEmployees().find(function (item) {
    return item && item.key === employeeKey;
  }) || state.employees.find(function (item) {
    return item && item.key === employeeKey;
  });
  if (!employee) {
    return;
  }

  const response = await ZOHO.People.API.invokeStandaloneFunction({
    fnName: SKILLSET_LIST_FETCH_FN_NAME
  });
  console.groupCollapsed("[SkillSetDirectory][Debug] skillset_list_fetch raw response");
  console.log(response);
  console.groupEnd();
  const rows = extractStandaloneFunctionRows(response);
  console.groupCollapsed("[SkillSetDirectory][Debug] skillset_list_fetch extracted rows");
  console.log("count=", rows.length);
  console.log(rows.slice(0, 5));
  console.groupEnd();
  const filteredRows = rows.filter(function (row) {
    const historySectionKey = detectHistorySectionKey(row) || HISTORY_SECTION_CANDIDATES[0];
    const historyFieldMap = resolveHistoryFieldMap(row, state.formMeta.historySection, historySectionKey);
    const historyRows = getHistorySectionRows(row, historySectionKey);
    const matches = historyRows.filter(function (historyRow) {
      return historyRowMatchesEmployee(historyRow, employee.employeeId, employee.name, historyFieldMap);
    });
    if (matches.length) {
      console.log("[SkillSetDirectory][Debug] matched skill row", {
        employeeId: employee.employeeId,
        employeeName: employee.name,
        skill: pickDisplayValue(row, SKILL_FIELD_CANDIDATES),
        historyRows: historyRows.length,
        matchedRows: matches.length
      });
    }
    return matches.length > 0;
  });
  console.groupCollapsed("[SkillSetDirectory][Debug] skillset_list_fetch filtered rows for employee");
  console.log("employee=", employee);
  console.log("filteredCount=", filteredRows.length);
  console.log(filteredRows.slice(0, 10));
  console.groupEnd();

  // Always keep full skill catalog so employee detail can show all skills
  // even when there is no rank history row for the selected employee yet.
  const fullCatalog = normalizeSkillRecords(rows);
  state.allSkillRecords = fullCatalog.slice();
  state.records = fullCatalog;
  console.groupCollapsed("[SkillSetDirectory][Debug] normalized skill records");
  console.log("count=", state.records.length);
  console.log(state.records.slice(0, 10));
  console.groupEnd();
  state.employees = buildEmployeeDirectoryFromProfiles([employee], state.records);
  applyCachedProfilesToEmployees(state.employees);
  hydrateCurrentUserRoleFromDirectory();
  applyFilter(state.lastSearch, false);
  if (refreshOptions.render !== false) {
    renderRoute();
  }

  try {
    const employeeMeta = await ZOHO.People.API.getFormComponents({ formName: EMPLOYEE_STATUS_FORM_API_NAME });
    const losField = findFieldMetaDeep(employeeMeta, LINE_OF_SERVICE_CANDIDATES);
    const losOptions = extractFieldChoiceValues(losField);
    state.lineOfServiceMasterOptions = uniqueValues(losOptions);
  } catch (error) {
    console.warn("[SkillSetDirectory] employee LOS metadata unavailable", error);
    state.lineOfServiceMasterOptions = [];
  }
}

function extractFieldChoiceValues(fieldMeta) {
  if (!fieldMeta || typeof fieldMeta !== "object") {
    return [];
  }

  const candidateLists = [];
  if (Array.isArray(fieldMeta.options)) {
    candidateLists.push(fieldMeta.options);
  }
  if (Array.isArray(fieldMeta.choices)) {
    candidateLists.push(fieldMeta.choices);
  }
  if (Array.isArray(fieldMeta.picklistOptions)) {
    candidateLists.push(fieldMeta.picklistOptions);
  }
  if (fieldMeta.properties && Array.isArray(fieldMeta.properties.options)) {
    candidateLists.push(fieldMeta.properties.options);
  }
  if (fieldMeta.properties && Array.isArray(fieldMeta.properties.choices)) {
    candidateLists.push(fieldMeta.properties.choices);
  }

  const values = candidateLists.reduce(function (all, list) {
    return all.concat((list || []).map(function (item) {
      if (item === null || item === undefined) {
        return "";
      }
      if (typeof item === "string") {
        return normalizeSubmissionValue(item);
      }
      return normalizeSubmissionValue(
        item.displayValue || item.value || item.label || item.name || item.key || item.actualValue || item.optionValue || ""
      );
    }));
  }, []).filter(Boolean);

  return uniqueValues(values);
}

async function loadFullSkillCatalogFromStandalone() {
  if (!ZOHO || !ZOHO.People || !ZOHO.People.API || !ZOHO.People.API.invokeStandaloneFunction) {
    return;
  }
  const response = await ZOHO.People.API.invokeStandaloneFunction({
    fnName: SKILLSET_LIST_FETCH_FN_NAME
  });
  const rows = extractStandaloneFunctionRows(response);
  const fullCatalog = normalizeSkillRecords(rows);
  state.allSkillRecords = fullCatalog.slice();
  state.records = fullCatalog.slice();
}

function extractStandaloneFunctionRows(response) {
  const parsed = normalizeInvokeUrlResponse(response);
  console.groupCollapsed("[SkillSetDirectory][Debug] standalone parsed response");
  console.log(parsed);
  console.groupEnd();

  // Standalone functions commonly return { output: "<json-string>" }.
  const outputValue = parsed && parsed.output !== undefined ? parsed.output : "";
  if (outputValue) {
    let outputParsed = null;
    if (typeof outputValue === "string") {
      const trimmed = outputValue.trim();
      outputParsed = parseJsonPreserveLargeIds(trimmed) || tryParseJson(trimmed) || parseNestedErrorPayload(trimmed) || null;
      // Some standalone functions return multiple objects as "{...},{...}" (not valid JSON array).
      if (!outputParsed && trimmed.charAt(0) === "{" && trimmed.indexOf("},{") >= 0) {
        outputParsed = parseJsonPreserveLargeIds("[" + trimmed + "]") || tryParseJson("[" + trimmed + "]");
      }
    } else {
      outputParsed = outputValue;
    }
    if (outputParsed) {
      const outputRows = extractRecordArray(outputParsed);
      if (outputRows.length) {
        console.log("[SkillSetDirectory][Debug] standalone outputRows matched", outputRows.length);
        return outputRows;
      }
      if (outputParsed && typeof outputParsed === "object" && !Array.isArray(outputParsed)) {
        return [outputParsed];
      }
    }
  }

  const directRows = extractRecordArray(parsed);
  if (directRows.length) {
    console.log("[SkillSetDirectory][Debug] standalone directRows matched", directRows.length);
    return directRows;
  }

  const content = pickDisplayValue(parsed, ["response.result", "result", "content", "response.content", "response.data"]);
  if (content) {
    const reparsed = tryParseJson(content) || parseNestedErrorPayload(content) || content;
    console.groupCollapsed("[SkillSetDirectory][Debug] standalone content reparsed");
    console.log(reparsed);
    console.groupEnd();
    return extractRecordArray(reparsed);
  }

  const fallbackRows = extractRecordArray(response);
  if (fallbackRows.length) {
    return fallbackRows;
  }
  return [];
}

function parseJsonPreserveLargeIds(text) {
  if (typeof text !== "string") {
    return null;
  }
  const trimmed = text.trim();
  if (!trimmed) {
    return null;
  }

  // Preserve large numeric IDs (e.g. Zoho_ID, Employee1.ID, Department.ID) as strings
  // to avoid precision loss in JavaScript numbers.
  const safeJson = trimmed.replace(/"([^"]*(?:ID|Id|id|Zoho_ID))"\s*:\s*(\d{12,})/g, '"$1":"$2"');
  try {
    return JSON.parse(safeJson);
  } catch (error) {
    return null;
  }
}

async function loadDepartmentMasterOptions() {
  for (let formIndex = 0; formIndex < DEPARTMENT_FORM_API_NAMES.length; formIndex += 1) {
    const formName = DEPARTMENT_FORM_API_NAMES[formIndex];
    try {
      const rows = [];
      const seen = new Set();
      let startIndex = -1;

      while (true) {
        const requestData = { formName: formName, limit: LIST_LIMIT };
        if (startIndex >= 0) {
          requestData.startIndex = startIndex;
        }
        const response = await getBulkRecordsWithRetry(requestData, 3);
        const batch = extractRecordArray(response);
        if (!batch.length) {
          break;
        }

        let added = 0;
        batch.forEach(function (row, index) {
          const rowId = resolveRecordId(row) || ("department-row-" + startIndex + "-" + index);
          if (seen.has(rowId)) {
            return;
          }
          seen.add(rowId);
          rows.push(row);
          added += 1;
        });

        if (batch.length < LIST_LIMIT || !added) {
          break;
        }
        startIndex = rows.length;
      }

      const values = uniqueValues(rows.map(function (row) {
        return normalizeValue(pickDisplayValue(row, ["Department", "Department.Name", "Department_Name", "department", "Name", "Department1"]));
      }).filter(function (value) {
        return value && value !== "-";
      }).sort(function (left, right) {
        return left.localeCompare(right);
      }));

      if (values.length) {
        return values;
      }
    } catch (error) {}
  }
  return [];
}

async function getBulkRecordsWithRetry(requestData, maxAttempts) {
  const totalAttempts = Math.max(1, Number(maxAttempts) || 1);
  let attempt = 0;
  let lastError;

  while (attempt < totalAttempts) {
    attempt += 1;
    try {
      return await ZOHO.People.API.getBulkRecords(requestData);
    } catch (error) {
      lastError = error;
      if (!isThrottleResponse(error) || attempt >= totalAttempts) {
        throw error;
      }
      await waitMs(350 * attempt);
    }
  }

  throw lastError || new Error("Unable to fetch employee rows.");
}

function normalizeEmployeeProfiles(rows) {
  const profiles = [];
  const seen = {};

  (rows || []).forEach(function (row) {
    const employeeId = normalizeSubmissionValue(
      pickValueFromSources([row], [
        "Zoho_ID",
        "Employee.ID",
        "EmployeeID",
        "employeeId",
        "ErecNo",
        "erecno",
        "id"
      ]) || resolveRecordId(row)
    );
    const name = resolveEmployeeProfileName(row);
    const key = employeeId || normalizeKey(name);
    if (!key || seen[key]) {
      return;
    }
    seen[key] = true;

    const resolvedName = name || employeeId || "Employee";

    const employeeStatus = normalizeSubmissionValue(
      pickValueFromSources([row], ["Employeestatus", "EmployeeStatus", "employment_status", "Status"])
    );

    profiles.push({
      key: key,
      employeeId: employeeId || "",
      name: resolvedName,
      department: pickValueFromSources([row], DEPARTMENT_CANDIDATES) || "-",
      lineOfService: pickValueFromSources([row], LINE_OF_SERVICE_CANDIDATES) || "-",
      designation: pickValueFromSources([row], DESIGNATION_CANDIDATES) || "-",
      reportingManager: pickValueFromSources([row], REPORTING_MANAGER_CANDIDATES) || "-",
      reportingManagerId: pickValueFromSources([row], REPORTING_MANAGER_ID_CANDIDATES) || "",
      reportingManagerEmail: pickValueFromSources([row], REPORTING_MANAGER_EMAIL_CANDIDATES) || "",
      email: pickValueFromSources([row], EMAIL_CANDIDATES) || "",
      photoUrl: extractPhotoUrl([row]) || "",
      zohoRole: pickValueFromSources([row], ZOHO_ROLE_CANDIDATES) || "",
      employeeApprovalStatus: normalizeApprovalStatus(
        pickValueFromSources([row], [
          EMPLOYEE_STATUS_FIELD_API_NAME,
          "Skill_Approval_Status",
          "ApprovalStatus",
          "Approval Status"
        ]),
        ""
      ),
      approvedBy: pickValueFromSources([row], APPROVED_BY_CANDIDATES) || "",
      approvedAt: pickValueFromSources([row], APPROVED_TIME_CANDIDATES) || "",
      employeeStatus: employeeStatus || ""
    });
  });

  return profiles;
}

function resolveEmployeeProfileName(row) {
  const directName = pickValueFromSources([row], [
    "Employee.Name",
    "Employee.Employee_Name",
    "Employee.DisplayName",
    "Employee",
    "Employee_Name",
    "Name",
    "DisplayName",
    "displayName",
    "name"
  ]);
  if (directName && directName !== "[object Object]") {
    return directName;
  }

  const fullName = joinNonEmpty([
    pickValueFromSources([row], ["FirstName", "firstName", "First_Name"]),
    pickValueFromSources([row], ["LastName", "lastName", "Last_Name"])
  ], " ");
  if (fullName) {
    return fullName;
  }

  return pickValueFromSources([row], ["empid", "Empid", "EMPID"]) || "";
}

function buildEmployeeDirectoryFromProfiles(profiles, records) {
  return (profiles || []).map(function (profile) {
    const matchedRecords = (records || []).filter(function (record) {
      return doesRecordBelongToEmployeeProfile(record, profile);
    }).sort(compareSkillRecords);
    const recordsForView = buildEmployeeSkillCatalogRecords(profile, records || [], matchedRecords);
    const workflowState = summarizeWorkflowState(recordsForView);
    const latestStamp = matchedRecords.reduce(function (max, record) {
      return Math.max(max, record.modifiedStamp || 0);
    }, 0);
    const rankHistory = collectRankHistoryEntries(matchedRecords, {
      employeeId: profile.employeeId,
      employeeName: profile.name
    });

    return applyUiApprovalPreview({
      key: profile.key,
      employeeId: profile.employeeId,
      name: profile.name,
      department: profile.department || "-",
      lineOfService: profile.lineOfService || "-",
      designation: profile.designation || "-",
      zohoRole: profile.zohoRole || "",
      reportingManager: profile.reportingManager || "-",
      reportingManagerId: profile.reportingManagerId || "",
      reportingManagerEmail: profile.reportingManagerEmail || "",
      email: profile.email || "",
      photoUrl: profile.photoUrl || "",
      records: recordsForView,
      skillCount: recordsForView.length,
      formCompletionStatus: workflowState.formCompletionStatus,
      employeeApprovalStatus: profile.employeeApprovalStatus || workflowState.approvalStatus,
      approvalStatus: profile.employeeApprovalStatus || workflowState.approvalStatus,
      approvedBy: profile.approvedBy || "",
      approvedAt: profile.approvedAt || "",
      formCompletionFieldKey: workflowState.formCompletionFieldKey,
      approvalFieldKey: workflowState.approvalFieldKey,
      rankHistory: rankHistory,
      historyCount: rankHistory.length,
      latestStamp: latestStamp,
      latestUpdated: latestStamp ? formatDate(String(latestStamp)) : "-"
    });
  }).sort(function (left, right) {
    return (left.name || "").localeCompare(right.name || "");
  });
}

function buildEmployeeSkillCatalogRecords(profile, allRecords, matchedRecords) {
  const catalogMap = {};
  const employeeMap = {};

  (allRecords || []).forEach(function (record) {
    const skillKey = buildSkillCatalogKey(record);
    if (!skillKey || catalogMap[skillKey]) {
      return;
    }
    catalogMap[skillKey] = record;
  });

  (matchedRecords || []).forEach(function (record) {
    const skillKey = buildSkillCatalogKey(record);
    if (!skillKey) {
      return;
    }
    if (!employeeMap[skillKey] || (record.modifiedStamp || 0) > (employeeMap[skillKey].modifiedStamp || 0)) {
      employeeMap[skillKey] = record;
    }
  });

  return Object.keys(catalogMap).map(function (skillKey) {
    const baseRecord = catalogMap[skillKey];
    const employeeRecord = employeeMap[skillKey];
    if (employeeRecord) {
      return mapRecordForProfile(employeeRecord, profile);
    }

    return Object.assign({}, baseRecord, {
      key: "template-" + profile.key + "-" + baseRecord.recordId,
      employeeKey: profile.key,
      employeeId: profile.employeeId,
      employeeName: profile.name,
      rank: "",
      baseRank: "",
      modifiedTime: "-",
      modifiedStamp: 0,
      historyEntries: [],
      historyRowId: "",
      isTemplate: true
    });
  }).sort(compareSkillRecords);
}

function mapRecordForProfile(record, profile) {
  const next = Object.assign({}, record);
  const entries = Array.isArray(record && record.historyEntries) ? record.historyEntries : [];
  const profileId = normalizeSubmissionValue(profile && profile.employeeId);
  const profileName = normalizeSubmissionValue(profile && profile.name);
  const latestForProfile = entries.find(function (entry) {
    const entryId = normalizeSubmissionValue(entry && entry.employeeId);
    const entryName = normalizeSubmissionValue(entry && entry.employeeName);
    if (profileId && entryId && profileId === entryId) {
      return true;
    }
    return !!(profileName && entryName && namesLookEquivalent(profileName, entryName));
  });

  if (latestForProfile) {
    next.rank = normalizeSubmissionValue(latestForProfile.rank || "");
    next.notes = normalizeSubmissionValue(
      latestForProfile.notes ||
      pickDisplayValue(
        latestForProfile.raw,
        HISTORY_NOTES_FIELD_CANDIDATES.concat(NOTES_FIELD_CANDIDATES, ["notes1", "Notes1"])
      ) ||
      next.notes
    );
    next.modifiedTime = latestForProfile.updatedAt || next.modifiedTime || "-";
    next.modifiedStamp = latestForProfile.updatedStamp || next.modifiedStamp || 0;
    next.historyRowId = latestForProfile.rowId || next.historyRowId || "";
  } else {
    next.rank = "";
    next.notes = normalizeSubmissionValue(next.notes || "");
    next.historyRowId = "";
  }

  next.employeeKey = profile && profile.key ? profile.key : next.employeeKey;
  next.employeeId = profile && profile.employeeId ? profile.employeeId : next.employeeId;
  next.employeeName = profile && profile.name ? profile.name : next.employeeName;
  return next;
}

function buildSkillCatalogKey(record) {
  if (!record) {
    return "";
  }
  return [
    normalizeKey(record.skill),
    normalizeKey(record.skillCategory),
    normalizeKey(record.skillType),
    normalizeKey(record.skillRankType)
  ].join("|");
}

function doesRecordBelongToEmployeeProfile(record, profile) {
  if (!record || !profile) {
    return false;
  }

  const profileId = normalizeSubmissionValue(profile.employeeId);
  const recordId = normalizeSubmissionValue(record.employeeId);
  if (profileId && profileId === recordId) {
    return true;
  }

  const profileName = normalizeKey(profile.name);
  const recordName = normalizeKey(record.employeeName);
  if (profileName && recordName && (profileName === recordName || namesLookEquivalent(profile.name, record.employeeName))) {
    return true;
  }

  const historyEntries = Array.isArray(record.historyEntries) ? record.historyEntries : [];
  for (let index = 0; index < historyEntries.length; index += 1) {
    const entry = historyEntries[index] || {};
    const entryEmployeeId = normalizeSubmissionValue(entry.employeeId);
    const entryEmployeeName = normalizeKey(entry.employeeName);
    if (profileId && entryEmployeeId && profileId === entryEmployeeId) {
      return true;
    }
    if (profileName && entryEmployeeName && (
      profileName === entryEmployeeName ||
      namesLookEquivalent(profile.name, entry.employeeName)
    )) {
      return true;
    }
  }

  return false;
}

async function fetchAllRecords() {
  const allRows = [];
  const seen = new Set();
  let startIndex = -1;

  while (true) {
    const requestData = {
      formName: FORM_API_NAME,
      limit: LIST_LIMIT
    };

    if (startIndex >= 0) {
      requestData.startIndex = startIndex;
    }

    console.groupCollapsed("[SkillSetDirectory] getBulkRecords request");
    console.log(requestData);
    console.groupEnd();

    const response = await getBulkRecordsWithRetry(requestData, 5);

    console.groupCollapsed("[SkillSetDirectory] getBulkRecords response");
    console.log(response);
    console.groupEnd();

    const rows = extractRecordArray(response);
    if (!rows.length) {
      break;
    }

    let added = 0;

    rows.forEach(function (row, index) {
      const recordId = resolveRecordId(row) || ("record-" + startIndex + "-" + index);
      if (seen.has(recordId)) {
        return;
      }

      seen.add(recordId);
      allRows.push(row);
      added += 1;
    });

    if (rows.length < LIST_LIMIT || !added) {
      break;
    }

    startIndex = allRows.length;
  }

  return allRows;
}

function normalizeSkillRecords(rows) {
  return rows.map(function (row, index) {
    const recordId = resolveSkillsetRecordId(row) || ("row-" + index);
    const relatedFields = getEmployeeRelatedFields(row);
    const employeeName = pickDisplayValue(row, EMPLOYEE_NAME_CANDIDATES) ||
      pickValueFromSources([relatedFields], ["Name", "Employee_Name"]) ||
      "";
    const employeeId = pickDisplayValue(row, EMPLOYEE_ID_CANDIDATES) || "";
    const department = pickValueFromSources([relatedFields, row], DEPARTMENT_CANDIDATES);
    const lineOfService = pickValueFromSources([relatedFields, row], LINE_OF_SERVICE_CANDIDATES);
    const designation = pickValueFromSources([relatedFields, row], DESIGNATION_CANDIDATES);
    const reportingManager = pickValueFromSources([relatedFields, row], REPORTING_MANAGER_CANDIDATES);
    const reportingManagerId = pickValueFromSources([relatedFields, row], REPORTING_MANAGER_ID_CANDIDATES);
    const reportingManagerEmail = pickValueFromSources([relatedFields, row], REPORTING_MANAGER_EMAIL_CANDIDATES);
    const email = pickValueFromSources([relatedFields, row], EMAIL_CANDIDATES);
    const photoUrl = extractPhotoUrl([relatedFields, row]);
    const skillCategory = pickDisplayValue(row, SKILL_CATEGORY_CANDIDATES);
    const skillName = pickDisplayValue(row, SKILL_FIELD_CANDIDATES);
    const skillType = pickDisplayValue(row, SKILL_TYPE_CANDIDATES);
    const skillRankType = pickDisplayValue(row, SKILL_RANK_TYPE_CANDIDATES);
    const rankFieldKey = findExistingKey(row, DEFAULT_RANK_FIELD_KEY) || state.formMeta.rankFieldKey || DEFAULT_RANK_FIELD_KEY;
    const formCompletionFieldKey = findExistingKeyFromCandidates(row, FORM_COMPLETION_STATUS_CANDIDATES) ||
      state.formMeta.formCompletionFieldKey ||
      "";
    const approvalFieldKey = findExistingKeyFromCandidates(row, APPROVAL_STATUS_CANDIDATES) ||
      state.formMeta.approvalFieldKey ||
      "";
    const formCompletionStatus = normalizeFormCompletionStatus(
      pickDisplayValue(row, [formCompletionFieldKey].concat(FORM_COMPLETION_STATUS_CANDIDATES))
    );
    const approvalStatus = normalizeApprovalStatus(
      pickDisplayValue(row, [approvalFieldKey].concat(APPROVAL_STATUS_CANDIDATES)),
      formCompletionStatus
    );
    const baseRank = pickDisplayValue(row, [rankFieldKey].concat(RANK_FIELD_CANDIDATES));
    const notes = pickDisplayValue(row, NOTES_FIELD_CANDIDATES);
    const historySectionKey = detectHistorySectionKey(row) ||
      (state.formMeta.historySection && state.formMeta.historySection.key) ||
      HISTORY_SECTION_CANDIDATES[0];
    const historyFieldMap = resolveHistoryFieldMap(row, state.formMeta.historySection, historySectionKey);
    const historyRows = getHistorySectionRows(row, historySectionKey);
    const historyEntries = buildRankHistoryEntries(historyRows, historyFieldMap, {
      employeeId: employeeId,
      employeeName: employeeName,
      department: department || "",
      designation: designation || "",
      skill: skillName || "-",
      skillCategory: skillCategory || "Uncategorized",
      skillType: skillType || "-",
      skillRankType: skillRankType || "-",
      recordId: recordId
    });
    const recordModifiedTimeValue = row.ModifiedTime || row.AddedTime || row.CreatedTime;
    // Resolve ownership from the row fields only.
    const effectiveEmployeeName = employeeName || "";
    const effectiveEmployeeId = employeeId || "";
    // For rank display, use the latest history entry for this employee only.
    // If the employee has no history row on this skill record, keep rank empty.
    const matchingHistoryEntry = (effectiveEmployeeId || effectiveEmployeeName)
      ? historyEntries.find(function (entry) {
          const entryId = normalizeSubmissionValue(entry && entry.employeeId);
          const entryName = normalizeSubmissionValue(entry && entry.employeeName);

          // Prefer exact employee-id match whenever present on history row.
          if (effectiveEmployeeId && entryId) {
            return effectiveEmployeeId === entryId;
          }

          // Some history rows may not carry employee id; fallback to strict name match.
          return !!entryName && !!effectiveEmployeeName &&
            normalizeKey(effectiveEmployeeName) === normalizeKey(entryName);
        })
      : null;
    const rank = normalizeSubmissionValue(matchingHistoryEntry ? matchingHistoryEntry.rank : "");
    const latestNotes = normalizeSubmissionValue(
      matchingHistoryEntry
        ? (
            matchingHistoryEntry.notes ||
            pickDisplayValue(
              matchingHistoryEntry.raw,
              HISTORY_NOTES_FIELD_CANDIDATES.concat(NOTES_FIELD_CANDIDATES, ["notes1", "Notes1"])
            )
          )
        : ""
    );
    const fallbackNotesFromSameRank = (!latestNotes && rank)
      ? normalizeSubmissionValue((historyEntries.find(function (entry) {
          const entryRank = normalizeSubmissionValue(entry && entry.rank);
          const entryNotes = normalizeSubmissionValue(entry && entry.notes);
          if (!entryNotes || entryRank !== rank) {
            return false;
          }

          const entryId = normalizeSubmissionValue(entry && entry.employeeId);
          const entryName = normalizeSubmissionValue(entry && entry.employeeName);
          if (effectiveEmployeeId && entryId) {
            return effectiveEmployeeId === entryId;
          }
          return !!entryName && !!effectiveEmployeeName &&
            normalizeKey(effectiveEmployeeName) === normalizeKey(entryName);
        }) || {}).notes)
      : "";
    const modifiedTime = matchingHistoryEntry
      ? matchingHistoryEntry.updatedAt
      : (recordModifiedTimeValue
          ? formatDate(recordModifiedTimeValue)
          : resolveHistoryTime(null, historyFieldMap, recordModifiedTimeValue));
    const modifiedStamp = matchingHistoryEntry
      ? matchingHistoryEntry.updatedStamp
      : getSortableTime(recordModifiedTimeValue);
    const hasEmployeeIdentity = !!(effectiveEmployeeId || effectiveEmployeeName);
    const resolvedEmployeeName = effectiveEmployeeName || "Unmapped Employee";
    const employeeKey = hasEmployeeIdentity
      ? (effectiveEmployeeId || resolvedEmployeeName.toLowerCase())
      : ("unmapped-" + recordId);

    return {
      key: recordId,
      raw: row,
      recordId: recordId,
      employeeKey: employeeKey,
      employeeId: effectiveEmployeeId,
      employeeName: resolvedEmployeeName,
      department: department,
      lineOfService: lineOfService,
      designation: designation,
      reportingManager: reportingManager,
      reportingManagerId: reportingManagerId,
      reportingManagerEmail: reportingManagerEmail,
      email: email,
      photoUrl: photoUrl,
      formCompletionStatus: formCompletionStatus,
      approvalStatus: approvalStatus,
      hasFormCompletionField: !!formCompletionFieldKey,
      hasApprovalField: !!approvalFieldKey,
      skill: skillName || "-",
      skillCategory: skillCategory || "Uncategorized",
      skillType: skillType || "-",
      skillRankType: skillRankType || "-",
      rank: rank || "",
      notes: latestNotes || fallbackNotesFromSameRank || notes || "",
      baseRank: baseRank || "",
      rankFieldKey: rankFieldKey,
      formCompletionFieldKey: formCompletionFieldKey,
      approvalFieldKey: approvalFieldKey,
      historySectionKey: historySectionKey,
      historyFieldMap: historyFieldMap,
      historyRowId: matchingHistoryEntry ? matchingHistoryEntry.rowId : "",
      historyEntries: historyEntries,
      addedTime: formatDate(row.AddedTime || row.CreatedTime),
      modifiedTime: modifiedTime,
      modifiedStamp: modifiedStamp,
      searchText: [
        employeeName,
        department,
        designation,
        reportingManager,
        formCompletionStatus,
        approvalStatus,
        email,
        skillName,
        skillCategory,
        skillType,
        skillRankType,
        rank,
        historyEntries.map(function (entry) {
          return [entry.rank, entry.updatedAt].join(" ");
        }).join(" ")
      ].join(" ").toLowerCase()
    };
  }).sort(compareLoadedSkillRecords);
}

function compareLoadedSkillRecords(left, right) {
  if (left.employeeName !== right.employeeName) {
    return left.employeeName.localeCompare(right.employeeName);
  }

  if (left.skillCategory !== right.skillCategory) {
    return left.skillCategory.localeCompare(right.skillCategory);
  }

  return left.skill.localeCompare(right.skill);
}

function mergeRecordOverrides(records, overrideRows) {
  const merged = {};

  records.forEach(function (record) {
    merged[record.recordId] = record;
  });

  normalizeSkillRecords(overrideRows).forEach(function (record) {
    if (record && record.recordId) {
      merged[record.recordId] = Object.assign({}, merged[record.recordId] || {}, record);
    }
  });

  return Object.keys(merged).map(function (key) {
    return merged[key];
  }).sort(compareLoadedSkillRecords);
}

function applyWorkflowPatchToRecords(records, workflowPatch) {
  if (!workflowPatch || !workflowPatch.employeeKey) {
    return records;
  }

  return records.map(function (record) {
    if (record.employeeKey !== workflowPatch.employeeKey) {
      return record;
    }

    const completionStatus = workflowPatch.formCompletionStatus
      ? normalizeFormCompletionStatus(workflowPatch.formCompletionStatus)
      : record.formCompletionStatus;
    const approvalStatus = workflowPatch.approvalStatus
      ? normalizeApprovalStatus(workflowPatch.approvalStatus, completionStatus)
      : normalizeApprovalStatus(record.approvalStatus, completionStatus);

    return Object.assign({}, record, {
      formCompletionStatus: completionStatus,
      approvalStatus: approvalStatus
    });
  });
}

function buildEmployeeDirectory(records) {
  const groups = {};

  records.forEach(function (record) {
    const key = record.employeeKey || record.employeeName.toLowerCase();

    if (!groups[key]) {
      groups[key] = {
        key: key,
        employeeId: record.employeeId,
        name: record.employeeName,
        department: record.department,
        lineOfService: record.lineOfService,
        designation: record.designation,
        zohoRole: "",
        reportingManager: record.reportingManager,
        reportingManagerId: record.reportingManagerId,
        reportingManagerEmail: record.reportingManagerEmail,
        email: record.email,
        photoUrl: record.photoUrl,
        records: []
      };
    }

    groups[key].records.push(record);

    if (!groups[key].employeeId && record.employeeId) {
      groups[key].employeeId = record.employeeId;
    }

    if (!groups[key].department && record.department) {
      groups[key].department = record.department;
    }

    if (!groups[key].designation && record.designation) {
      groups[key].designation = record.designation;
    }
    if (!groups[key].lineOfService && record.lineOfService) {
      groups[key].lineOfService = record.lineOfService;
    }

    if (!groups[key].reportingManager && record.reportingManager) {
      groups[key].reportingManager = record.reportingManager;
    }

    if (!groups[key].reportingManagerId && record.reportingManagerId) {
      groups[key].reportingManagerId = record.reportingManagerId;
    }

    if (!groups[key].reportingManagerEmail && record.reportingManagerEmail) {
      groups[key].reportingManagerEmail = record.reportingManagerEmail;
    }

    if (!groups[key].email && record.email) {
      groups[key].email = record.email;
    }

    if (!groups[key].photoUrl && record.photoUrl) {
      groups[key].photoUrl = record.photoUrl;
    }
  });

  return Object.keys(groups).map(function (key) {
    const group = groups[key];
    const workflowState = summarizeWorkflowState(group.records);
    const latestStamp = group.records.reduce(function (max, record) {
      return Math.max(max, record.modifiedStamp || 0);
    }, 0);
    const rankHistory = collectRankHistoryEntries(group.records);

    return applyUiApprovalPreview({
      key: group.key,
      employeeId: group.employeeId,
      name: group.name,
      department: group.department || "-",
      lineOfService: group.lineOfService || "-",
      designation: group.designation || "-",
      zohoRole: group.zohoRole || "",
      reportingManager: group.reportingManager || "-",
      reportingManagerId: group.reportingManagerId || "",
      reportingManagerEmail: group.reportingManagerEmail || "",
      email: group.email || "",
      photoUrl: group.photoUrl || "",
      records: group.records.slice().sort(compareSkillRecords),
      skillCount: group.records.length,
      formCompletionStatus: workflowState.formCompletionStatus,
      approvalStatus: workflowState.approvalStatus,
      formCompletionFieldKey: workflowState.formCompletionFieldKey,
      approvalFieldKey: workflowState.approvalFieldKey,
      rankHistory: rankHistory,
      historyCount: rankHistory.length,
      latestStamp: latestStamp,
      latestUpdated: latestStamp ? formatDate(String(latestStamp)) : "-"
    });
  }).sort(function (left, right) {
    return left.name.localeCompare(right.name);
  });
}

async function enrichEmployeeDirectory(employees) {
  await processWithLimit(employees, CONCURRENT_PROFILE_LOOKUPS, async function (employee) {
    await enrichEmployeeSummary(employee);
  });
}

async function enrichEmployeeSummary(employee) {
  if (!employee || !employee.employeeId) {
    return;
  }

  const cacheKey = employee.employeeId;
  if (state.employeeCache[cacheKey]) {
    applyEmployeeProfile(employee, state.employeeCache[cacheKey]);
    return;
  }

  const fallback = buildEmployeeFallback(employee.records);

  for (let index = 0; index < EMPLOYEE_FORM_NAMES.length; index += 1) {
    const formName = EMPLOYEE_FORM_NAMES[index];

    try {
      const response = await ZOHO.People.API.getFormRecord({
        formName: formName,
        recordId: cacheKey
      });
      const root = flattenSectionRecord(getDetailRoot(response));
      const profile = {
        formName: formName,
        root: mergeLookupData(root, fallback)
      };
      state.employeeCache[cacheKey] = profile;
      applyEmployeeProfile(employee, profile);
      return;
    } catch (error) {
      console.warn("[SkillSetDirectory] employee lookup failed for", formName, cacheKey, error);
    }
  }

  const profile = {
    formName: "",
    root: fallback
  };

  state.employeeCache[cacheKey] = profile;
  applyEmployeeProfile(employee, profile);
}

function buildEmployeeFallback(records) {
  const fallback = {};

  records.forEach(function (record) {
    const relatedFields = getEmployeeRelatedFields(record.raw);
    if (!relatedFields) {
      return;
    }

    Object.keys(relatedFields).forEach(function (key) {
      if (fallback[key] === undefined || fallback[key] === null || fallback[key] === "") {
        fallback[key] = relatedFields[key];
      }
    });
  });

  return fallback;
}

function applyEmployeeProfile(employee, profile) {
  const root = profile && profile.root ? profile.root : {};

  employee.name = pickValueFromSources([root, employee], ["Name", "Employee_Name", "DisplayName", "displayName", "name"]) || employee.name;
  employee.department = pickValueFromSources([root, employee], DEPARTMENT_CANDIDATES) || employee.department || "-";
  employee.lineOfService = pickValueFromSources([root, employee], LINE_OF_SERVICE_CANDIDATES) || employee.lineOfService || "-";
  employee.designation = pickValueFromSources([root, employee], DESIGNATION_CANDIDATES) || employee.designation || "-";
  employee.reportingManager = pickValueFromSources([root, employee], REPORTING_MANAGER_CANDIDATES) || employee.reportingManager || "-";
  employee.reportingManagerId = pickValueFromSources([root, employee], REPORTING_MANAGER_ID_CANDIDATES) || employee.reportingManagerId || "";
  employee.reportingManagerEmail = pickValueFromSources([root, employee], REPORTING_MANAGER_EMAIL_CANDIDATES) || employee.reportingManagerEmail || "";
  employee.email = pickValueFromSources([root, employee], EMAIL_CANDIDATES) || employee.email || "";
  employee.zohoRole = pickValueFromSources([root, employee], ZOHO_ROLE_CANDIDATES) || employee.zohoRole || "";
  employee.photoUrl = extractPhotoUrl([root, employee]) || employee.photoUrl || "";
  employee.employeeApprovalStatus = normalizeApprovalStatus(
    pickValueFromSources([root, employee], [
      EMPLOYEE_STATUS_FIELD_API_NAME,
      "Skill_Approval_Status",
      "ApprovalStatus",
      "Approval Status",
      "skill_approval_status"
    ]) || employee.employeeApprovalStatus || employee.approvalStatus || "",
    ""
  );
  employee.approvedBy = pickValueFromSources([root, employee], APPROVED_BY_CANDIDATES) || employee.approvedBy || "";
  employee.approvedAt = pickValueFromSources([root, employee], APPROVED_TIME_CANDIDATES) || employee.approvedAt || "";
}

function hydrateCurrentUserRoleFromDirectory() {
  if (!state.currentUser) {
    return;
  }

  const matchedEmployee = state.employees.find(function (employee) {
    return isCurrentUserSubjectEmployee(employee);
  });

  const roleHint = matchedEmployee
    ? (matchedEmployee.zohoRole || matchedEmployee.designation || "")
    : "";

  const mergedRole = state.currentUser.role || roleHint;
  state.currentUser.role = mergedRole;
  state.currentUser.isAdmin = isAdminRoleValue(mergedRole) || !!state.currentUser.isAdmin;
  state.currentUser.isManager = isManagerRoleValue(mergedRole) || !!state.currentUser.isManager;
  state.currentUser.employeeRecordId = normalizeSubmissionValue(
    matchedEmployee && matchedEmployee.employeeId
  ) || normalizeSubmissionValue(state.currentUser.employeeRecordId);
}

function getAccessibleEmployees() {
  if (isCurrentUserAdmin()) {
    return state.employees.slice();
  }

  if (state.employeeDirectoryMode && !state.records.length) {
    return state.employees.slice();
  }
  return state.employees.filter(function (employee) {
    return canCurrentUserAccessEmployee(employee);
  });
}

function getAccessibleRecords() {
  const source = state.allSkillRecords && state.allSkillRecords.length ? state.allSkillRecords : state.records;
  return source.filter(function (record) {
    return canCurrentUserAccessRecord(record);
  });
}

function canCurrentUserAccessEmployee(summary) {
  if (!summary) {
    return false;
  }

  if (isCurrentUserAdmin()) {
    return true;
  }

  return isCurrentUserSubjectEmployee(summary) || isCurrentUserReportingManager(summary);
}

function canCurrentUserAccessRecord(record) {
  if (!record) {
    return false;
  }

  const matchedEmployee = (state.employees || []).find(function (employee) {
    if (!employee) {
      return false;
    }

    if (record.employeeKey && employee.key && normalizeKey(record.employeeKey) === normalizeKey(employee.key)) {
      return true;
    }

    if (record.employeeId && employee.employeeId && normalizeSubmissionValue(record.employeeId) === normalizeSubmissionValue(employee.employeeId)) {
      return true;
    }

    if (record.employeeName && employee.name && (
      normalizeKey(record.employeeName) === normalizeKey(employee.name) ||
      namesLookEquivalent(record.employeeName, employee.name)
    )) {
      return true;
    }

    return false;
  });

  if (matchedEmployee) {
    return canCurrentUserAccessEmployee(matchedEmployee);
  }

  return canCurrentUserAccessEmployee({
    employeeId: record.employeeId,
    email: record.email,
    name: record.employeeName,
    reportingManagerId: record.reportingManagerId,
    reportingManager: record.reportingManager
  });
}

function buildVisibleContextText() {
  const visibleRecords = getAccessibleRecords();
  const visibleEmployees = getAccessibleEmployees();

  return visibleRecords.length + " skill record" + (visibleRecords.length === 1 ? "" : "s") +
    " across " + visibleEmployees.length + " employee" + (visibleEmployees.length === 1 ? "" : "s");
}

function applyFilter(query, renderNow) {
  state.lastSearch = query.trim();
  const search = state.lastSearch.toLowerCase();
  const accessibleEmployees = getAccessibleEmployees();

  state.filteredEmployees = search
    ? accessibleEmployees.filter(function (employee) {
        return buildEmployeeSearchText(employee).includes(search);
      })
    : accessibleEmployees.slice();

  updateDirectorySummary();

  if (renderNow !== false) {
    renderDirectory();
  }
}

function buildEmployeeSearchText(employee) {
  return [
    employee.name,
    employee.department
  ].join(" ").toLowerCase();
}

function updateDirectorySummary() {
  return;
}

function renderDirectory() {
  showView("directory");

  const grid = document.getElementById("employeeGrid");
  const stateBox = document.getElementById("directoryState");
  const accessibleEmployees = getAccessibleEmployees();
  console.groupCollapsed("[SkillSetDirectory][Debug] renderDirectory employee counts");
  console.log("state.employees=", state.employees.length);
  console.log("state.filteredEmployees=", state.filteredEmployees.length);
  console.log("accessibleEmployees=", accessibleEmployees.length);
  console.log("employeeDirectoryMode=", !!state.employeeDirectoryMode, "records=", state.records.length);
  console.groupEnd();

  if (!state.filteredEmployees.length) {
    grid.hidden = true;
    grid.style.display = "none";
    grid.innerHTML = "";
    stateBox.hidden = false;
    stateBox.className = "state-box";
    stateBox.textContent = accessibleEmployees.length
      ? "No employees match the current search."
      : state.records.length
        ? "You do not have access to any skill profiles."
        : state.employeeDirectoryMode
          ? "No employee records were returned from employee directory."
          : "No employee records are available right now.";
    return;
  }

  stateBox.hidden = true;
  grid.hidden = false;
  grid.style.display = "";
  grid.innerHTML = state.filteredEmployees.map(renderEmployeeTile).join("");

  Array.prototype.forEach.call(grid.querySelectorAll("[data-employee-key]"), function (tile) {
    tile.addEventListener("click", function () {
      navigateToEmployee(tile.getAttribute("data-employee-key"));
    });
  });
}

function renderEmployeeTile(employee) {
  const designation = normalizeValue(employee.designation);
  const department = normalizeValue(employee.department);
  const reportingManager = normalizeValue(employee.reportingManager);

  return [
    '<button type="button" class="employee-tile" data-employee-key="', escapeHtml(employee.key), '">',
    '<div class="tile-head">',
    renderAvatar(employee, false),
    '<div class="tile-copy">',
    '<h2 class="tile-name">', escapeHtml(employee.name), "</h2>",
    '<p class="tile-role">', escapeHtml(designation), "</p>",
    "</div>",
    '<span class="tile-arrow" aria-hidden="true">&#8250;</span>',
    "</div>",
    '<div class="tile-meta-grid">',
    '<div class="tile-field tile-field-wide">',
    '<span class="tile-label">Reporting Manager</span>',
    '<span class="tile-value">', escapeHtml(reportingManager), "</span>",
    "</div>",
    '<div class="tile-field">',
    '<span class="tile-label">Department</span>',
    '<span class="tile-value">', escapeHtml(department), "</span>",
    "</div>",
    '<div class="tile-field">',
    '<span class="tile-label">Designation</span>',
    '<span class="tile-value">', escapeHtml(designation), "</span>",
    "</div>",
    "</div>",
    '<div class="tile-footer">',
    '<span class="tile-action">View skill profile</span>',
    '<span class="tile-action-icon" aria-hidden="true">&#8594;</span>',
    "</div>",
    "</button>"
  ].join("");
}

async function renderRoute() {
  clearRefreshTokenFromUrl();
  hideSubmitApprovalModal();
  const primaryTab = getRoutePrimaryTab();
  renderPrimaryTabs(primaryTab);

  if (primaryTab === "dashboard") {
    state.currentEmployee = null;
    renderDashboard();
    return;
  }

  if (primaryTab === "matrix") {
    state.currentEmployee = null;
    renderMatrixView();
    return;
  }

  const employeeKey = getRouteEmployeeKey();

  if (!employeeKey) {
    state.currentEmployee = null;
    renderDirectory();
    return;
  }

  if (!state.records.length || !state.allSkillRecords.length) {
    try {
      await loadEmployeeSkillsetByKey(employeeKey, { render: false });
    } catch (error) {
      console.warn("[SkillSetDirectory] unable to preload employee skillset for detail route", error);
    }
  }

  showView("detail");
  renderCurrentEmployee(employeeKey);
}

function clearRefreshTokenFromUrl() {
  const url = new URL(window.location.href);
  if (!url.searchParams.has("_refresh")) {
    return;
  }

  url.searchParams.delete("_refresh");
  window.history.replaceState({}, "", url.toString());
}

function renderPrimaryTabs(tab) {
  const employeesTab = document.getElementById("employeesTabBtn");
  const dashboardTab = document.getElementById("dashboardTabBtn");
  const matrixTab = document.getElementById("matrixTabBtn");
  const activeTab = tab === "dashboard" || tab === "matrix" ? tab : "employees";

  employeesTab.classList.toggle("is-active", activeTab === "employees");
  if (dashboardTab) {
    dashboardTab.classList.toggle("is-active", activeTab === "dashboard");
  }
  matrixTab.classList.toggle("is-active", activeTab === "matrix");
}

function renderDashboard() {
  showView("dashboard");

  populateDashboardFilters();
  const accessibleRecords = getAccessibleRecords();
  const records = getFilteredDashboardRecords();
  const historyEntries = collectRankHistoryEntries(records);

  const stateBox = document.getElementById("dashboardState");
  const wrap = document.getElementById("dashboardWrap");

  if (!state.records.length) {
    wrap.hidden = true;
    stateBox.hidden = false;
    stateBox.className = "state-box";
    stateBox.textContent = "No skill records were returned from skillset_list.";
    return;
  }

  if (!accessibleRecords.length) {
    wrap.hidden = true;
    stateBox.hidden = false;
    stateBox.className = "state-box";
    stateBox.textContent = "You do not have access to any skill rows.";
    return;
  }

  if (!records.length) {
    wrap.hidden = true;
    stateBox.hidden = false;
    stateBox.className = "state-box";
    stateBox.textContent = "No skills match the selected dashboard filters.";
    return;
  }

  stateBox.hidden = true;
  wrap.hidden = false;

  document.getElementById("dashboardEmployeeStrengthChart").innerHTML = buildEmployeeStrengthChart(records);
  document.getElementById("dashboardCategoryBreakdown").innerHTML = buildDashboardBreakdown(
    records,
    function (record) { return record.skillCategory || "Uncategorized"; },
    "category"
  );
  document.getElementById("dashboardRankBreakdown").innerHTML = buildDashboardBreakdown(
    records,
    function (record) { return normalizeValue(record.rank); },
    "rank"
  );
  document.getElementById("dashboardEmployeeSpotlight").innerHTML = buildDashboardEmployeeSpotlight(records);
  document.getElementById("dashboardHistoryTableBody").innerHTML = buildDashboardHistoryRows(historyEntries);
  document.getElementById("dashboardTableBody").innerHTML = buildDashboardTableRows(records);
}

function renderMatrixView() {
  showView("matrix");

  const accessible = getAccessibleRecords();
  const historySource = state.allSkillRecords && state.allSkillRecords.length ? state.allSkillRecords : accessible;
  const skillSource = state.allSkillRecords && state.allSkillRecords.length ? state.allSkillRecords : accessible;
  const skillOptions = uniqueValues(skillSource.map(function (record) {
    return record.skill || "";
  }).filter(Boolean).sort(function (left, right) {
    return left.localeCompare(right);
  }));

  populateMatrixSkillFilter(skillOptions);
  populateMatrixMultiFilters(accessible);

  const stateBox = document.getElementById("matrixState");
  const wrap = document.getElementById("matrixWrap");
  const hasAnyFilter = !!state.matrixFilters.skill || !!state.matrixFilters.employees.length || !!state.matrixFilters.ranks.length;

  if (!hasAnyFilter || !state.matrixFilters.skill) {
    wrap.hidden = true;
    stateBox.hidden = true;
    return;
  }

  const filtered = getMatrixFilteredRecords(accessible, historySource);
  const tilesHtml = buildMatrixEmployeeTiles(filtered, historySource);
  const guideRecords = filtered.length ? filtered : accessible.filter(function (record) {
    return !state.matrixFilters.skill || record.skill === state.matrixFilters.skill;
  });

  stateBox.hidden = true;
  wrap.hidden = false;
  document.getElementById("matrixRankGuide").innerHTML = buildMatrixRankGuide(guideRecords, historySource);
  document.getElementById("matrixEmployeeTiles").innerHTML = tilesHtml || '<div class="history-empty">No employees match the selected filters.</div>';
  bindMatrixTileEvents(filtered);
}

function populateMatrixSkillFilter(skills) {
  const current = state.matrixFilters.skill;
  renderSingleSelectMenu("matrixSkillFilter", {
    options: skills,
    selected: current,
    placeholder: "Select Skill",
    searchPlaceholder: "Search skill",
    onChange: function (next) {
      state.matrixFilters.skill = next || "";
      state.matrixFilters.ranks = [];
      renderMatrixView();
    }
  });
}

function populateMatrixMultiFilters(accessible) {
  const selectedSkill = state.matrixFilters.skill;
  const employeeOptions = uniqueValues(getAccessibleEmployees().map(function (employee) {
    return (employee && employee.name) ? employee.name : "";
  }).filter(Boolean).sort(function (left, right) {
    return left.localeCompare(right);
  }));

  state.matrixFilters.employees = state.matrixFilters.employees.filter(function (name) {
    return name === "All Employees" || employeeOptions.indexOf(name) >= 0;
  });
  renderMatrixMultiSelect("matrixEmployeeFilter", {
    options: ["All Employees"].concat(employeeOptions),
    selected: state.matrixFilters.employees,
    multiple: true,
    placeholder: "Filter employees",
    onChange: function (next) {
      state.matrixFilters.employees = normalizeMatrixEmployeeValues(next);
      renderMatrixView();
    }
  });

  const rankOptions = getMatrixRankOptions(accessible, selectedSkill);
  state.matrixFilters.ranks = state.matrixFilters.ranks.filter(function (value) {
    return rankOptions.indexOf(value) >= 0;
  });
  renderMatrixMultiSelect("matrixRankFilter", {
    options: rankOptions,
    selected: state.matrixFilters.ranks,
    multiple: true,
    placeholder: selectedSkill ? "Filter ranks" : "Select skill first",
    disabled: !selectedSkill,
    onChange: function (next) {
      state.matrixFilters.ranks = next;
      renderMatrixView();
    }
  });

  const departmentOptions = uniqueValues(
    (state.departmentMasterOptions || []).concat(
      getAccessibleEmployees().map(function (employee) {
        return normalizeValue(employee && employee.department);
      }),
      (accessible || []).map(function (record) {
        return normalizeValue(record && record.department);
      })
    ).filter(function (value) {
      return value && value !== "-";
    }).sort(function (left, right) {
      return left.localeCompare(right);
    })
  );
  renderSingleSelectMenu("matrixDepartmentFilter", {
    options: departmentOptions,
    selected: state.matrixFilters.department || "",
    placeholder: "All Departments",
    searchPlaceholder: "Search department",
    onChange: function (next) {
      state.matrixFilters.department = next || "";
      renderMatrixView();
    }
  });

  const losOptions = uniqueValues(
    (state.lineOfServiceMasterOptions || []).concat(getAccessibleEmployees().map(function (employee) {
      return normalizeValue(employee && employee.lineOfService);
    })).concat((accessible || []).map(function (record) {
      return normalizeValue(record && record.lineOfService);
    })).filter(function (value) {
      return value && value !== "-";
    }).sort(function (left, right) {
      return left.localeCompare(right);
    })
  );
  renderSingleSelectMenu("matrixLineOfServiceFilter", {
    options: losOptions,
    selected: state.matrixFilters.lineOfService || "",
    placeholder: "All Line of Service",
    searchPlaceholder: "Search line of service",
    onChange: function (next) {
      state.matrixFilters.lineOfService = next || "";
      renderMatrixView();
    }
  });
}

function renderMatrixMultiSelect(rootId, config) {
  const root = document.getElementById(rootId);
  const selected = (config.selected || []).slice();
  const options = (config.options || []).slice();
  const disabled = !!config.disabled;
  const selectedMap = selected.reduce(function (memo, value) {
    memo[value] = true;
    return memo;
  }, {});

  root.classList.toggle("is-disabled", disabled);
  root.innerHTML = [
    '<div class="matrix-select-input" data-select-input>',
    selected.map(function (value) {
      return '<span class="matrix-chip">' + escapeHtml(value) + ' <button type="button" class="matrix-chip-remove" data-remove="' + escapeHtml(value) + '">&times;</button></span>';
    }).join(""),
    '<span class="matrix-select-placeholder">', escapeHtml(config.placeholder || "Select"), "</span>",
    "</div>",
    '<div class="matrix-select-menu" data-select-menu>',
    '<input type="search" class="matrix-select-search" data-select-search placeholder="Search...">',
    '<div class="matrix-select-options">',
    options.map(function (value) {
      return '<button type="button" class="matrix-option' + (selectedMap[value] ? " is-selected" : "") + '" data-option-value="' + escapeHtml(value) + '">' + escapeHtml(value) + "</button>";
    }).join(""),
    "</div>",
    "</div>"
  ].join("");

  if (disabled) {
    return;
  }

  const input = root.querySelector("[data-select-input]");
  const menu = root.querySelector("[data-select-menu]");
  input.addEventListener("click", function () {
    document.querySelectorAll(".matrix-select-menu.is-open").forEach(function (node) {
      if (node !== menu) {
        node.classList.remove("is-open");
      }
    });
    menu.classList.toggle("is-open");
  });

  root.querySelectorAll("[data-remove]").forEach(function (button) {
    button.addEventListener("click", function (event) {
      event.stopPropagation();
      const value = button.getAttribute("data-remove") || "";
      config.onChange(selected.filter(function (item) {
        return item !== value;
      }));
    });
  });

  root.querySelectorAll("[data-option-value]").forEach(function (inputNode) {
    inputNode.addEventListener("click", function (event) {
      event.stopPropagation();
      const value = inputNode.getAttribute("data-option-value") || "";
      if (config.multiple) {
        const next = selected.slice();
        if (next.indexOf(value) < 0) {
          next.push(value);
        } else {
          config.onChange(next.filter(function (item) {
            return item !== value;
          }));
          return;
        }
        config.onChange(next);
        return;
      }
      config.onChange(selected.length && selected[0] === value ? [] : [value]);
    });
  });

  const searchInput = root.querySelector("[data-select-search]");
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const query = normalizeKey(searchInput.value || "");
      root.querySelectorAll("[data-option-value]").forEach(function (buttonNode) {
        const value = buttonNode.getAttribute("data-option-value") || "";
        const visible = !query || normalizeKey(value).indexOf(query) >= 0;
        buttonNode.style.display = visible ? "block" : "none";
      });
    });
  }
}

function getDraftKeyForRecord(record) {
  if (!record) {
    return "";
  }

  const idPart = normalizeSubmissionValue(record.recordId || record.key);
  const skillPart = [
    normalizeKey(record.skill),
    normalizeKey(record.skillCategory),
    normalizeKey(record.skillType),
    normalizeKey(record.skillRankType)
  ].join("|");

  return idPart && skillPart ? (idPart + "::" + skillPart) : (idPart || skillPart);
}

function normalizeMatrixEmployeeValues(values) {
  return normalizeFilterArray(values);
}

function normalizeFilterArray(value) {
  if (!value) {
    return [];
  }
  if (Array.isArray(value)) {
    return value.filter(function (item) {
      return item !== null && item !== undefined && item !== "";
    });
  }
  return [value].filter(function (item) {
    return item !== null && item !== undefined && item !== "";
  });
}

function getMatrixRankOptions(accessible, selectedSkill) {
  if (!selectedSkill) {
    return [];
  }
  const matching = accessible.filter(function (record) {
    return record.skill === selectedSkill;
  });
  const rankType = getMatrixSkillRankType(accessible, selectedSkill);
  if (rankType === "metered") {
    return ["NA", "0", "1", "2", "3", "4", "5"];
  }
  if (rankType === "boolean") {
    return ["Yes", "No"];
  }
  if (rankType === "fluency") {
    return ["Native", "Fluent", "Professional", "Beginner", "None"];
  }
  return uniqueValues(matching.map(function (record) {
    return getMatrixRankDisplay(record.rank, rankType);
  }).filter(Boolean));
}

function normalizeMatrixRankType(value) {
  const normalized = normalizeKey(value);
  if (normalized.indexOf("metered") >= 0) {
    return "metered";
  }
  if (normalized.indexOf("boolean") >= 0) {
    return "boolean";
  }
  if (normalized.indexOf("fluency") >= 0) {
    return "fluency";
  }
  return "";
}

function getMatrixSkillRankType(records, selectedSkill) {
  const matching = (records || []).filter(function (record) {
    return record && record.skill === selectedSkill;
  });

  const explicitType = matching.map(function (record) {
    return normalizeMatrixRankType(record && record.skillRankType);
  }).find(Boolean);

  if (explicitType) {
    return explicitType;
  }

  const historyType = matching.map(function (record) {
    const historyEntries = Array.isArray(record && record.historyEntries) ? record.historyEntries : [];
    const latest = historyEntries.length ? historyEntries[0] : null;
    return normalizeMatrixRankType(latest && latest.skillRankType);
  }).find(Boolean);

  return historyType || "";
}

function getMatrixRankDisplay(rankValue, rankType) {
  const raw = normalizeSubmissionValue(rankValue);
  const normalized = normalizeKey(raw);
  if (!raw) {
    if (rankType === "metered") {
      return "NA";
    }
    if (rankType === "boolean") {
      return "No";
    }
    if (rankType === "fluency") {
      return "None";
    }
    return "NA";
  }
  if (rankType === "metered") {
    if (normalized === "none") {
      return "NA";
    }
    if (normalized === "na" || normalized === "n/a") {
      return "NA";
    }
  }
  if (rankType === "boolean") {
    if (normalized === "true" || normalized === "yes") {
      return "Yes";
    }
    if (normalized === "false" || normalized === "no") {
      return "No";
    }
  }
  if (rankType === "fluency") {
    if (normalized === "none") {
      return "None";
    }
  }
  return raw;
}

function getMatrixFilteredRecords(accessible, historySource) {
  const selectedSkill = state.matrixFilters.skill;
  const selectedEmployees = state.matrixFilters.employees || [];
  const selectedRanks = state.matrixFilters.ranks || [];
  const selectedDepartment = state.matrixFilters.department || "";
  const selectedLineOfService = state.matrixFilters.lineOfService || "";
  const allEmployeesSelected = selectedEmployees.indexOf("All Employees") >= 0;
  const employees = getAccessibleEmployees().filter(function (employee) {
    if (!employee) {
      return false;
    }
    const employeeMatch = allEmployeesSelected || !selectedEmployees.length || selectedEmployees.indexOf(employee.name) >= 0;
    if (!employeeMatch) {
      return false;
    }
    if (selectedDepartment && normalizeValue(employee.department) !== selectedDepartment) {
      return false;
    }
    if (selectedLineOfService && normalizeValue(employee.lineOfService) !== selectedLineOfService) {
      return false;
    }
    return true;
  });

  if (!selectedSkill) {
    return accessible.slice().sort(compareDashboardRecords);
  }

  const result = [];
  employees.forEach(function (employee) {
    const matrixRecord = resolveMatrixRecordFromHistory(historySource || accessible, employee, selectedSkill);
    if (!matrixRecord) {
      return;
    }

    const hasRank = !!normalizeSubmissionValue(matrixRecord.rank);
    const rankType = getMatrixSkillRankType(historySource || accessible, selectedSkill) || normalizeMatrixRankType(matrixRecord.skillRankType);
    const displayRank = hasRank ? getMatrixRankDisplay(matrixRecord.rank, rankType) : "";
    if (selectedRanks.length) {
      if (!hasRank || selectedRanks.indexOf(displayRank) < 0) {
        return;
      }
    }
    result.push(matrixRecord);
  });

  return result.sort(compareDashboardRecords);
}

function resolveMatrixRecordFromHistory(accessible, employee, selectedSkill) {
  const candidateRecords = (accessible || []).filter(function (record) {
    return record && (!selectedSkill || record.skill === selectedSkill);
  });

  let best = null;
  candidateRecords.forEach(function (record) {
    const historyEntries = Array.isArray(record.historyEntries) ? record.historyEntries : [];
    const matching = historyEntries.filter(function (entry) {
      return historyEntryMatchesEmployee(entry, employee);
    }).sort(compareHistoryEntries);

    const latest = matching.length ? matching[0] : null;
    if (!latest) {
      return;
    }

    const candidate = {
      key: record.key,
      recordId: record.recordId,
      employeeKey: employee.key,
      employeeId: employee.employeeId,
      employeeName: employee.name,
      department: employee.department || record.department,
      designation: employee.designation || record.designation,
      skill: record.skill,
      skillCategory: record.skillCategory,
      skillType: record.skillType,
      skillRankType: record.skillRankType || getMatrixSkillRankType(candidateRecords, selectedSkill),
      rank: latest.rank || "",
      modifiedTime: latest.updatedAt || record.modifiedTime || "-",
      modifiedStamp: latest.updatedStamp || record.modifiedStamp || 0,
      photoUrl: employee.photoUrl || record.photoUrl || "",
      historyEntries: historyEntries
    };

    if (!best || (candidate.modifiedStamp || 0) > (best.modifiedStamp || 0)) {
      best = candidate;
    }
  });

  return best;
}

function historyEntryMatchesEmployee(entry, employee) {
  if (!entry || !employee) {
    return false;
  }

  const entryEmployeeId = normalizeSubmissionValue(entry.employeeId);
  const employeeId = normalizeSubmissionValue(employee.employeeId);
  if (entryEmployeeId && employeeId && entryEmployeeId === employeeId) {
    return true;
  }

  return namesLookEquivalent(entry.employeeName, employee.name);
}

function pickBestMatrixRecord(records) {
  const list = Array.isArray(records) ? records.slice() : [];
  if (!list.length) {
    return null;
  }

  list.sort(function (left, right) {
    const leftHasRank = normalizeSubmissionValue(left && left.rank) ? 1 : 0;
    const rightHasRank = normalizeSubmissionValue(right && right.rank) ? 1 : 0;
    if (rightHasRank !== leftHasRank) {
      return rightHasRank - leftHasRank;
    }
    return (right && right.modifiedStamp ? right.modifiedStamp : 0) - (left && left.modifiedStamp ? left.modifiedStamp : 0);
  });

  return list[0];
}

function findBestMatrixRecordForEmployee(records, employeeKey, selectedSkill) {
  return pickBestMatrixRecord((records || []).filter(function (record) {
    return (record.employeeKey || record.employeeName) === employeeKey &&
      (!selectedSkill || record.skill === selectedSkill);
  }));
}

function buildMatrixEmployeeTiles(records, allAccessibleRecords) {
  const grouped = {};
  const employeeSummaryMap = getAccessibleEmployees().reduce(function (memo, item) {
    memo[item.key] = item;
    return memo;
  }, {});
  const selectedEmployees = state.matrixFilters.employees || [];
  const allEmployeesSelected = selectedEmployees.indexOf("All Employees") >= 0;
  const selectedSkill = state.matrixFilters.skill;
  const selectedRanks = state.matrixFilters.ranks || [];
  const selectedDepartment = state.matrixFilters.department || "";
  const selectedLineOfService = state.matrixFilters.lineOfService || "";

  records.forEach(function (record) {
    const key = record.employeeKey || record.employeeName;
    const summary = employeeSummaryMap[key] || null;
    if (!summary) {
      return;
    }
    const bestRecord = resolveMatrixRecordFromHistory(allAccessibleRecords || records || [], summary, selectedSkill) ||
      findBestMatrixRecordForEmployee(allAccessibleRecords || records || [], key, selectedSkill) ||
      record;
    const candidateHasRank = !!normalizeSubmissionValue(bestRecord.rank);
    const candidateRankType = getMatrixSkillRankType(allAccessibleRecords || records || [], bestRecord.skill) || normalizeMatrixRankType(bestRecord.skillRankType);
    const candidateDisplayRank = getMatrixRankDisplay(candidateHasRank ? bestRecord.rank : "", candidateRankType);

    if (!grouped[key]) {
      grouped[key] = {
        employeeKey: key,
        employeeName: bestRecord.employeeName || record.employeeName,
        department: normalizeValue((summary && summary.department) || bestRecord.department || record.department),
        designation: normalizeValue((summary && summary.designation) || bestRecord.designation || record.designation),
        rankType: candidateRankType,
        rank: candidateDisplayRank,
        modifiedTime: bestRecord.modifiedTime || record.modifiedTime || "-",
        modifiedStamp: bestRecord.modifiedStamp || record.modifiedStamp || 0,
        photoUrl: (summary && summary.photoUrl) || bestRecord.photoUrl || record.photoUrl || ""
      };
      return;
    }

    const existingHasRank = !!normalizeSubmissionValue(grouped[key].rank);
    const candidateStamp = bestRecord.modifiedStamp || record.modifiedStamp || 0;
    const existingStamp = grouped[key].modifiedStamp || 0;
    const shouldReplace = (candidateHasRank && !existingHasRank) ||
      (candidateHasRank === existingHasRank && candidateStamp > existingStamp);

    if (shouldReplace) {
      grouped[key].rankType = candidateRankType;
      grouped[key].rank = candidateDisplayRank;
      grouped[key].modifiedTime = bestRecord.modifiedTime || record.modifiedTime || grouped[key].modifiedTime;
      grouped[key].modifiedStamp = candidateStamp || grouped[key].modifiedStamp;
      grouped[key].photoUrl = bestRecord.photoUrl || record.photoUrl || grouped[key].photoUrl;
    }
  });

  // Ensure selected employees still render a tile even if selected skill has no rank/record.
  getAccessibleEmployees().forEach(function (employee) {
    if (!employee || !employee.key) {
      return;
    }
    if (selectedDepartment && normalizeValue(employee.department) !== selectedDepartment) {
      return;
    }
    if (selectedLineOfService && normalizeValue(employee.lineOfService) !== selectedLineOfService) {
      return;
    }
    if (!allEmployeesSelected && selectedEmployees.length && selectedEmployees.indexOf(employee.name) < 0) {
      return false;
    }
    if (grouped[employee.key]) {
      return;
    }
    const matchingRecord = resolveMatrixRecordFromHistory(allAccessibleRecords || records || [], employee, selectedSkill) ||
      findBestMatrixRecordForEmployee(allAccessibleRecords || records || [], employee.key, selectedSkill);
    const matchingRankType = getMatrixSkillRankType(allAccessibleRecords || records || [], selectedSkill) ||
      normalizeMatrixRankType(matchingRecord && matchingRecord.skillRankType);
    const matchingDisplayRank = getMatrixRankDisplay(matchingRecord && matchingRecord.rank, matchingRankType);
    if (selectedRanks.length && selectedRanks.indexOf(matchingDisplayRank) < 0) {
      return;
    }
    grouped[employee.key] = {
      employeeKey: employee.key,
      employeeName: employee.name,
      department: normalizeValue(employee.department),
      lineOfService: normalizeValue(employee.lineOfService),
      designation: normalizeValue(employee.designation),
      rankType: matchingRankType,
      rank: matchingDisplayRank,
      modifiedTime: (matchingRecord && matchingRecord.modifiedTime) || "-",
      modifiedStamp: (matchingRecord && matchingRecord.modifiedStamp) || 0,
      photoUrl: employee.photoUrl || (matchingRecord && matchingRecord.photoUrl) || ""
    };
  });

  const tiles = Object.keys(grouped).map(function (key) {
    return grouped[key];
  }).sort(function (left, right) {
    return left.employeeName.localeCompare(right.employeeName);
  });

  return tiles.map(function (tile) {
  const roleMeta = joinNonEmpty([tile.designation, tile.department, tile.lineOfService], " | ");
    const tileRankClass = "matrix-rank-" + normalizeKey(tile.rank || "none");
    return [
      '<button type="button" class="matrix-employee-tile ', escapeHtml(tileRankClass), '" data-matrix-employee="', escapeHtml(tile.employeeKey), '">',
      '<div class="matrix-employee-head">',
      '<div class="matrix-avatar">', renderAvatarInner({ name: tile.employeeName, photoUrl: tile.photoUrl }), "</div>",
      '<div class="matrix-employee-copy">',
      '<h3>', escapeHtml(tile.employeeName), "</h3>",
      roleMeta ? '<p>' + escapeHtml(roleMeta) + "</p>" : "",
      "</div>",
      "</div>",
      '<div class="matrix-rank-pill matrix-rank-', escapeHtml(normalizeKey(tile.rank || "empty")), '">Rank: ', escapeHtml(tile.rank || getDefaultRankValue(tile.rankType)), "</div>",
      '<span class="matrix-updated">Updated: ', escapeHtml(tile.modifiedTime), "</span>",
      "</button>"
    ].join("");
  }).join("");
}

function buildMatrixRankGuide(records, historySource) {
  const rankType = getMatrixSkillRankType(historySource || records || [], state.matrixFilters.skill) ||
    normalizeMatrixRankType(records && records.length ? records[0].skillRankType : "");
  const definitions = MATRIX_RANK_DEFINITIONS[rankType] || [];
  if (!definitions.length) {
    return '<div class="history-empty">No rank definition found for selected skill type.</div>';
  }

  return definitions.map(function (item) {
    const rankClass = "matrix-rank-" + normalizeKey(item.rank);
    return [
      '<article class="matrix-guide-card ', escapeHtml(rankClass), '">',
      rankType === "metered" ? '<div class="matrix-guide-rank">' + escapeHtml(item.rank) + "</div>" : "",
      '<h3>', escapeHtml(item.title), "</h3>",
      item.description ? '<p>' + escapeHtml(item.description) + "</p>" : "",
      rankType === "metered" ? '<p class="matrix-guide-projects">Prior Projects: ' + escapeHtml(item.projects) + "</p>" : "",
      "</article>"
    ].join("");
  }).join("");
}

function bindMatrixTileEvents(records) {
  document.querySelectorAll("[data-matrix-employee]").forEach(function (button) {
    button.addEventListener("click", function () {
      const employeeKey = button.getAttribute("data-matrix-employee") || "";
      openMatrixHistoryModal(employeeKey, records);
    });
  });
}

function openMatrixHistoryModal(employeeKey, records) {
  const employee = getAccessibleEmployees().find(function (item) {
    return item.key === employeeKey;
  });
  const selectedSkill = state.matrixFilters.skill;
  const targetRecords = (records || []).filter(function (record) {
    return (record.employeeKey || record.employeeName) === employeeKey && (!selectedSkill || record.skill === selectedSkill);
  });
  const historyEntries = collectRankHistoryEntries(targetRecords, {
    employeeId: employee ? employee.employeeId : "",
    employeeName: employee ? employee.name : ""
  }).filter(function (entry) {
    return !selectedSkill || entry.skill === selectedSkill;
  });

  document.getElementById("matrixHistoryTitle").textContent = "Rank History - " + (employee ? employee.name : "Employee");
  document.getElementById("matrixHistoryBody").innerHTML = historyEntries.length
    ? historyEntries.map(function (entry) {
        return [
          "<tr>",
          "<td>", escapeHtml(entry.skill || "-"), "</td>",
          "<td>", escapeHtml(entry.skillCategory || "-"), "</td>",
          "<td>", escapeHtml(entry.skillType || "-"), "</td>",
          "<td>", escapeHtml(entry.skillRankType || "-"), "</td>",
          "<td>", escapeHtml(entry.rank || "-"), "</td>",
          "<td>", escapeHtml(normalizeValue(entry.notes)), "</td>",
          "<td>", escapeHtml(entry.updatedBy || "-"), "</td>",
          "<td>", escapeHtml(entry.updatedAt || "-"), "</td>",
          "</tr>"
        ].join("");
      }).join("")
    : '<tr class="empty-row"><td colspan="8">No rank history found for this employee and skill.</td></tr>';
  document.getElementById("matrixHistoryModal").hidden = false;
}

function closeMatrixHistoryModal() {
  document.getElementById("matrixHistoryModal").hidden = true;
}

function renderCurrentEmployee(employeeKey) {
  hydrateCurrentEmployee(employeeKey);
  hideSubmitApprovalModal();

  const detail = state.currentEmployee;
  if (!detail) {
    setDetailState("The selected employee could not be found or you do not have access to this skill profile.", true);
    document.getElementById("detailWrap").hidden = true;
    return;
  }

  const employee = detail.summary;
  const employeeRecords = Array.isArray(employee.records) && employee.records.length
    ? employee.records
    : collectEmployeeRecordsForDetail(employee, state.records, []);
  const groups = groupRecordsByCategory(employeeRecords);
  const employeeHistory = getFilteredEmployeeHistory(detail);

  document.getElementById("detailTitle").textContent = employee.name;
  document.getElementById("detailSubtitle").textContent = joinNonEmpty([
    normalizeValue(employee.designation),
    normalizeValue(employee.department)
  ], " | ") || "Employee skill profile";
  const detailCountBadge = document.getElementById("detailCountBadge");
  if (detailCountBadge) {
    detailCountBadge.textContent = employee.skillCount + " skill" + (employee.skillCount === 1 ? "" : "s");
  }
  document.getElementById("detailAvatar").innerHTML = renderAvatarInner(employee);
  document.getElementById("departmentValue").textContent = normalizeValue(employee.department);
  const lineOfServiceNode = document.getElementById("lineOfServiceValue");
  if (lineOfServiceNode) {
    lineOfServiceNode.textContent = normalizeValue(employee.lineOfService);
  }
  document.getElementById("designationValue").textContent = normalizeValue(employee.designation);
  document.getElementById("reportingManagerValue").textContent = normalizeValue(employee.reportingManager);
  renderWorkflowState(detail);

  renderDetailBanner(detail);
  renderDetailActions(detail);
  renderDetailTabs(detail);
  populateDetailCategoryJumpFilter(detail, groups);
  populateEmployeeHistoryFilters(detail);
  document.getElementById("employeeHistoryTableBody").innerHTML = buildEmployeeHistoryRows(employeeHistory);

  document.getElementById("categoryList").innerHTML = groups.length
    ? groups.map(function (group) {
        return renderCategorySection(detail, group);
      }).join("")
    : '<div class="state-box">No skill rows are available for this employee.</div>';

  if (detail.isEditing) {
    bindRankDraftInputs();
  }
  bindRowActionButtons();

  document.getElementById("detailState").hidden = true;
  document.getElementById("detailState").className = "state-box";
  document.getElementById("detailWrap").hidden = false;
}

function hydrateCurrentEmployee(employeeKey) {
  const currentDetail = state.currentEmployee && state.currentEmployee.employeeKey === employeeKey
    ? state.currentEmployee
    : null;
  const accessibleEmployee = getAccessibleEmployees().find(function (employee) {
    return employee.key === employeeKey;
  });
  const employee = currentDetail && currentDetail.summary
    ? currentDetail.summary
    : (accessibleEmployee || state.employees.find(function (item) {
    return item && item.key === employeeKey;
  }));

  if (!employee) {
    state.currentEmployee = null;
    return;
  }

  const previousDetail = state.currentEmployee && state.currentEmployee.employeeKey === employeeKey
    ? state.currentEmployee
    : null;
  const summary = (Array.isArray(state.records) && state.records.length)
    ? buildEmployeeDirectoryFromProfiles([employee], state.records)[0] || employee
    : employee;
  const matchedRecords = collectEmployeeRecordsForDetail(employee, state.records, summary.records);
  const historySourceRecords = matchedRecords.length ? matchedRecords : (Array.isArray(state.records) ? state.records : []);
  summary.records = matchedRecords;
  summary.skillCount = matchedRecords.length;
  summary.rankHistory = collectRankHistoryEntries(historySourceRecords, {
    employeeId: summary.employeeId,
    employeeName: summary.name
  });
  summary.historyCount = summary.rankHistory.length;

  const shouldReset = !state.currentEmployee || state.currentEmployee.employeeKey !== employeeKey;

  if (shouldReset) {
    state.currentEmployee = {
      employeeKey: employeeKey,
      isEditing: false,
      isSaving: false,
      activeTab: "skills",
      draftRanks: {},
      draftNotes: {},
      rowEditModes: {},
      draftCompletionStatus: summary.formCompletionStatus,
      historyFilters: {
        category: "",
        skill: ""
      },
      categoryJump: "",
      message: "",
      messageError: false,
      summary: summary
    };
  } else {
    state.currentEmployee.summary = summary;
    if (previousDetail && previousDetail.rowMessages) {
      state.currentEmployee.rowMessages = Object.assign({}, previousDetail.rowMessages);
    }
    if (!state.currentEmployee.activeTab) {
      state.currentEmployee.activeTab = "skills";
    }
    if (!state.currentEmployee.historyFilters) {
      state.currentEmployee.historyFilters = {
        category: "",
        skill: ""
      };
    }
    if (!Object.prototype.hasOwnProperty.call(state.currentEmployee, "categoryJump")) {
      state.currentEmployee.categoryJump = "";
    }
    if (!state.currentEmployee.isEditing) {
      state.currentEmployee.draftCompletionStatus = summary.formCompletionStatus;
    }
  }

  const pendingMessage = consumePendingMessage(employeeKey);
  if (pendingMessage) {
    state.currentEmployee.message = pendingMessage.text;
    state.currentEmployee.messageError = !!pendingMessage.error;
  }
}

function collectEmployeeRecordsForDetail(employee, records, fallbackRecords) {
  const sourceRecords = Array.isArray(records) ? records : [];
  const employeeId = normalizeSubmissionValue(employee && employee.employeeId);
  const employeeName = normalizeKey(employee && employee.name);
  const employeeKey = normalizeKey(employee && employee.key);
  const matched = sourceRecords.filter(function (record) {
    const recordKey = normalizeKey(record && (record.employeeKey || record.employeeName));
    const recordEmployeeId = normalizeSubmissionValue(record && record.employeeId);
    const recordEmployeeName = normalizeKey(record && record.employeeName);

    if (employeeKey && recordKey && recordKey === employeeKey) {
      return true;
    }

    if (employeeId && recordEmployeeId && employeeId === recordEmployeeId) {
      return true;
    }

    if (employeeName && recordEmployeeName && (employeeName === recordEmployeeName || namesLookEquivalent(employee && employee.name, record.employeeName))) {
      return true;
    }

    return false;
  });

  if (matched.length) {
    return matched;
  }

  return Array.isArray(fallbackRecords) && fallbackRecords.length
    ? fallbackRecords
    : (sourceRecords.length ? sourceRecords : []);
}

function renderDetailActions(detail) {
  const canEdit = canEditEmployee(detail);
  const canApprove = canApproveEmployee(detail);
  const canReject = canRejectEmployee(detail);
  const canRecall = canRecallEmployee(detail);
  const canSubmit = canSubmitEmployee(detail);

  document.getElementById("editBtn").hidden = detail.isEditing || !canEdit;
  document.getElementById("saveBtn").hidden = !detail.isEditing;
  document.getElementById("cancelBtn").hidden = !detail.isEditing;
  document.getElementById("recallBtn").hidden = detail.isEditing || !canRecall;
  document.getElementById("submitApprovalBtn").hidden = detail.isEditing || !canSubmit;
  document.getElementById("approveBtn").hidden = !canApprove || detail.isEditing;
  document.getElementById("rejectBtn").hidden = !canReject || detail.isEditing;

  document.getElementById("editBtn").disabled = detail.isSaving;
  document.getElementById("saveBtn").disabled = detail.isSaving;
  document.getElementById("cancelBtn").disabled = detail.isSaving;
  document.getElementById("recallBtn").disabled = detail.isSaving;
  document.getElementById("submitApprovalBtn").disabled = detail.isSaving;
  document.getElementById("approveBtn").disabled = detail.isSaving;
  document.getElementById("rejectBtn").disabled = detail.isSaving;
}

function renderDetailBanner(detail) {
  const banner = document.getElementById("detailBanner");
  if (!detail.message) {
    banner.hidden = true;
    banner.className = "inline-note";
    banner.textContent = "";
    return;
  }

  banner.hidden = false;
  banner.className = detail.messageError ? "inline-note error" : "inline-note success";
  banner.textContent = formatBannerMessage(detail.message, detail.messageError);
}

function renderDetailTabs(detail) {
  const skillsActive = detail.activeTab !== "history" && detail.activeTab !== "rank-description";
  const historyActive = detail.activeTab === "history";
  const rankDescriptionActive = detail.activeTab === "rank-description";
  document.getElementById("detailSkillsTabBtn").classList.toggle("is-active", skillsActive);
  document.getElementById("detailHistoryTabBtn").classList.toggle("is-active", historyActive);
  const rankDescriptionBtn = document.getElementById("detailRankDescriptionTabBtn");
  if (rankDescriptionBtn) {
    rankDescriptionBtn.classList.toggle("is-active", rankDescriptionActive);
  }
  document.getElementById("skillsTabPanel").hidden = !skillsActive;
  document.getElementById("historyTabPanel").hidden = !historyActive;
  const rankDescriptionPanel = document.getElementById("rankDescriptionTabPanel");
  if (rankDescriptionPanel) {
    rankDescriptionPanel.hidden = !rankDescriptionActive;
  }
}

function renderSingleSelectMenu(rootId, config) {
  const root = document.getElementById(rootId);
  if (!root) {
    return;
  }

  const options = (config.options || []).slice();
  const current = normalizeSubmissionValue(config.selected || "");
  const selectedLabel = current || config.placeholder || "Select";
  root.classList.remove("is-disabled");
  root.innerHTML = [
    '<div class="matrix-select-input" data-select-input>',
    '<span class="matrix-select-placeholder">',
    escapeHtml(selectedLabel),
    '</span>',
    '</div>',
    '<div class="matrix-select-menu" data-select-menu>',
    '<input type="search" class="matrix-select-search" data-select-search placeholder="',
    escapeHtml(config.searchPlaceholder || "Search..."),
    '">',
    '<div class="matrix-select-options">',
    options.map(function (value) {
      return '<button type="button" class="matrix-option' + (value === current ? " is-selected" : "") + '" data-option-value="' + escapeHtml(value) + '">' + escapeHtml(value) + '</button>';
    }).join(""),
    '</div>',
    '</div>'
  ].join("");

  const input = root.querySelector("[data-select-input]");
  const menu = root.querySelector("[data-select-menu]");
  input.addEventListener("click", function () {
    document.querySelectorAll(".matrix-select-menu.is-open").forEach(function (node) {
      if (node !== menu) {
        node.classList.remove("is-open");
      }
    });
    menu.classList.toggle("is-open");
    const search = menu.querySelector("[data-select-search]");
    if (search) {
      window.setTimeout(function () {
        search.focus();
      }, 0);
    }
  });

  root.querySelectorAll("[data-option-value]").forEach(function (node) {
    node.addEventListener("click", function (event) {
      event.stopPropagation();
      const value = node.getAttribute("data-option-value") || "";
      config.onChange(value);
      menu.classList.remove("is-open");
    });
  });

  const searchInput = root.querySelector("[data-select-search]");
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const query = normalizeKey(searchInput.value || "");
      root.querySelectorAll("[data-option-value]").forEach(function (buttonNode) {
        const value = buttonNode.getAttribute("data-option-value") || "";
        buttonNode.style.display = !query || normalizeKey(value).indexOf(query) >= 0 ? "block" : "none";
      });
    });
  }
}

function setDetailTab(tab) {
  if (!state.currentEmployee) {
    return;
  }
  if (tab === "history") {
    state.currentEmployee.activeTab = "history";
  } else if (tab === "rank-description") {
    state.currentEmployee.activeTab = "rank-description";
  } else {
    state.currentEmployee.activeTab = "skills";
  }
  renderCurrentEmployee(state.currentEmployee.employeeKey);
}

function populateEmployeeHistoryFilters(detail) {
  const records = detail.summary.rankHistory || [];
  const categoryFilter = detail.historyFilters.category || "";
  const skillFilter = detail.historyFilters.skill || "";

  detail.historyFilters.category = syncDashboardSelect(
    "employeeHistoryCategoryFilter",
    records.map(function (record) { return record.skillType || ""; }),
    "All Skill Types",
    categoryFilter
  );

  detail.historyFilters.skill = syncDashboardSelect(
    "employeeHistorySkillFilter",
    records.filter(function (record) {
      return !detail.historyFilters.category || record.skillType === detail.historyFilters.category;
    }).map(function (record) {
      return record.skill || "";
    }),
    "All Skills",
    skillFilter
  );
}

function getFilteredEmployeeHistory(detail) {
  const filters = detail.historyFilters || {};
  return (detail.summary.rankHistory || []).filter(function (entry) {
    if (filters.category && entry.skillType !== filters.category) {
      return false;
    }

    if (filters.skill && entry.skill !== filters.skill) {
      return false;
    }

    return true;
  });
}

function buildEmployeeHistoryRows(entries) {
  if (!entries.length) {
    return '<tr class="empty-row"><td colspan="8">No rank history matches the selected filters.</td></tr>';
  }

  return entries.map(function (entry) {
    const historyTime = entry.updatedAt || (entry.updatedAtRaw ? formatDate(entry.updatedAtRaw) : "-");
    return [
      "<tr>",
      "<td>", escapeHtml(entry.skill || "-"), "</td>",
      "<td>", escapeHtml(entry.skillCategory || "-"), "</td>",
      "<td>", escapeHtml(entry.skillType || "-"), "</td>",
      "<td>", escapeHtml(entry.skillRankType || "-"), "</td>",
      "<td>", escapeHtml(normalizeValue(entry.rank)), "</td>",
      "<td>", escapeHtml(normalizeValue(entry.notes)), "</td>",
      "<td>", escapeHtml(normalizeValue(entry.updatedBy)), "</td>",
      "<td>", escapeHtml(historyTime), "</td>",
      "</tr>"
    ].join("");
  }).join("");
}

function renderCategorySection(detail, group) {
  const categoryKey = normalizeCategoryAnchor(group.category);
  return [
    '<section class="category-section" id="', escapeHtml(categoryKey), '" data-category-key="', escapeHtml(categoryKey), '">',
    '<header class="category-header">',
    "<div>",
    "<h2>", escapeHtml(group.category), "</h2>",
    "<p>", escapeHtml(group.rows.length + " skill" + (group.rows.length === 1 ? "" : "s")), "</p>",
    "</div>",
    '<span class="badge">', escapeHtml(group.rows.length + " row" + (group.rows.length === 1 ? "" : "s")), "</span>",
    "</header>",
    '<div class="table-wrap">',
    '<table class="data-table">',
    "<thead>",
    "<tr>",
    "<th>Skill</th>",
    "<th>Skill Type</th>",
    "<th>Skill Category</th>",
    "<th>Skill Rank Type</th>",
    "<th>Rank</th>",
    "<th>Notes</th>",
    "<th>Last Updated</th>",
    "<th>Actions</th>",
    "</tr>",
    "</thead>",
    "<tbody>",
    group.rows.length
      ? group.rows.map(function (row) {
          return renderSkillRow(detail, row);
        }).join("")
      : '<tr class="empty-row"><td colspan="8">No skills in this category.</td></tr>',
    "</tbody>",
    "</table>",
    "</div>",
    "</section>"
  ].join("");
}

function populateDetailCategoryJumpFilter(detail, groups) {
  const values = (groups || []).map(function (group) {
    return group.category || "";
  });

  detail.categoryJump = syncDashboardSelect(
    "detailCategoryJumpFilter",
    values,
    "All Skill Types",
    detail.categoryJump || ""
  );
}

function normalizeCategoryAnchor(category) {
  const normalized = normalizeKey(category)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return "category-" + (normalized || "uncategorized");
}

function jumpToEmployeeCategory(category) {
  const anchor = normalizeCategoryAnchor(category);
  const section = document.getElementById(anchor);
  if (!section) {
    return;
  }
  section.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function renderSkillRow(detail, row) {
  const draftKey = getDraftKeyForRecord(row);
  const rowEditMode = !!(detail.rowEditModes && detail.rowEditModes[draftKey]);
  const canEdit = canEditEmployee(detail);
  const rowMessage = detail.rowMessages && detail.rowMessages[draftKey] ? detail.rowMessages[draftKey] : null;
  const rankValue = Object.prototype.hasOwnProperty.call(detail.draftRanks, draftKey)
    ? detail.draftRanks[draftKey]
    : row.rank;
  const notesValue = Object.prototype.hasOwnProperty.call(detail.draftNotes || {}, draftKey)
    ? detail.draftNotes[draftKey]
    : (row.notes || "");
  const displayRankValue = normalizeSubmissionValue(row.rank) || getDefaultRankValue(row.skillRankType);

  return [
    '<tr data-row-id="', escapeHtml(draftKey), '">',
    "<td>",
    '<div class="skill-cell">',
    '<span class="skill-name">', escapeHtml(row.skill), "</span>",
    "</div>",
    "</td>",
    "<td>", escapeHtml(row.skillType || "-"), "</td>",
    "<td>", escapeHtml(row.skillCategory || "-"), "</td>",
    "<td>", escapeHtml(row.skillRankType || "-"), "</td>",
    "<td>",
    rowEditMode || detail.isEditing
      ? renderRankSelect(row, rankValue)
      : escapeHtml(normalizeValue(displayRankValue)),
    "</td>",
    "<td>",
    rowEditMode || detail.isEditing
      ? '<textarea class="notes-input" data-notes-record-id="' + escapeHtml(draftKey) + '" rows="2">' + escapeHtml(notesValue) + "</textarea>"
      : escapeHtml(normalizeValue(row.notes)),
    "</td>",
    "<td>", escapeHtml(row.modifiedTime || "-"), "</td>",
    "<td class=\"row-actions\">",
    (rowEditMode
      ? '<button type="button" class="row-action row-action-save" data-row-action="save" data-record-id="' + escapeHtml(draftKey) + '">&#10003;</button>' +
        '<button type="button" class="row-action row-action-cancel" data-row-action="cancel" data-record-id="' + escapeHtml(draftKey) + '">&#10005;</button>'
      : (canEdit ? '<button type="button" class="row-action row-action-edit" data-row-action="edit" data-record-id="' + escapeHtml(draftKey) + '">&#9998;</button>' : "")) +
      (rowMessage ? '<span class="row-message ' + (rowMessage.error ? "error" : "success") + '">' + escapeHtml(rowMessage.text) + "</span>" : ""),
    "</td>",
    "</tr>"
  ].join("");
}

function renderRankSelect(row, selectedValue) {

  const effectiveSelectedValue = normalizeSubmissionValue(selectedValue) || getDefaultRankValue(row.skillRankType);
  const options = buildRankOptionsForRow(row, effectiveSelectedValue);
  const hasSelection = normalizeSubmissionValue(effectiveSelectedValue) !== "";
  const draftKey = getDraftKeyForRecord(row);

  return [
    '<select class="rank-select" data-record-id="', escapeHtml(draftKey), '">',
    '<option value=""', hasSelection ? "" : " selected", ">Select rank</option>",
    options.map(function (option) {
      return [
        '<option value="', escapeHtml(option.value), '"',
        option.value === effectiveSelectedValue ? " selected" : "",
        ">",
        escapeHtml(option.label),
        "</option>"
      ].join("");
    }).join(""),
    "</select>"
  ].join("");
}

function buildRankOptionsForRow(row, selectedValue) {
  const options = [];
  const seen = {};
  const presetOptions = getRankPresetOptions(row.skillRankType);

  function addOption(value, label) {
    const normalizedValue = normalizeSubmissionValue(value);
    const normalizedLabel = normalizeSubmissionValue(label) || normalizedValue;
    const dedupeKey = normalizeKey(normalizedLabel || normalizedValue);

    if (!normalizedValue || seen[normalizedValue]) {
      return;
    }

    if (dedupeKey && seen[dedupeKey]) {
      return;
    }

    seen[normalizedValue] = true;
    if (dedupeKey) {
      seen[dedupeKey] = true;
    }
    options.push({
      value: normalizedValue,
      label: normalizedLabel
    });
  }

  if (presetOptions.length) {
    presetOptions.forEach(function (option) {
      addOption(option.value, option.label);
    });
  } else {
    (state.formMeta.rankOptions || []).forEach(function (option) {
      if (typeof option === "string") {
        addOption(option, option);
        return;
      }

      addOption(option.value || option.label, option.label || option.value);
    });

    buildRankOptionsFromRecords(state.records).forEach(function (value) {
      addOption(value, value);
    });
  }

  addOption(row.baseRank, row.baseRank);
  addOption(selectedValue, selectedValue);
  addOption("None", "None");

  if (!options.length) {
    addOption(row.rank || "", row.rank || "");
  }

  return options;
}

function getRankPresetOptions(skillRankType) {
  const normalizedType = normalizeKey(skillRankType);
  let presetValues = [];

  if (normalizedType.indexOf("boolean") >= 0) {
    presetValues = RANK_PRESET_MAP.boolean;
  } else if (normalizedType.indexOf("metered") >= 0) {
    presetValues = RANK_PRESET_MAP.metered;
  } else if (normalizedType.indexOf("fluency") >= 0) {
    presetValues = RANK_PRESET_MAP.fluency;
  }

  return presetValues.map(resolveCanonicalRankOption);
}

function getDefaultRankValue(skillRankType) {
  const normalizedType = normalizeKey(skillRankType);

  if (normalizedType.indexOf("boolean") >= 0) {
    return "No";
  }

  if (normalizedType.indexOf("fluency") >= 0) {
    return "None";
  }

  return "NA";
}

function resolveCanonicalRankOption(value) {
  const normalizedValue = normalizeKey(value);
  const allOptions = (state.formMeta.rankOptions || []).map(function (option) {
    if (typeof option === "string") {
      return {
        value: option,
        label: option
      };
    }

    return {
      value: option.value || option.label || "",
      label: option.label || option.value || ""
    };
  });

  for (let index = 0; index < allOptions.length; index += 1) {
    const option = allOptions[index];
    if (normalizeKey(option.value) === normalizedValue || normalizeKey(option.label) === normalizedValue) {
      const displayValue = normalizeSubmissionValue(option.label) || normalizeSubmissionValue(option.value);
      return {
        value: displayValue,
        label: displayValue
      };
    }
  }

  for (let index = 0; index < state.records.length; index += 1) {
    const rankValue = normalizeSubmissionValue(state.records[index].rank);
    if (normalizeKey(rankValue) === normalizedValue) {
      return {
        value: rankValue,
        label: rankValue
      };
    }
  }

  return {
    value: normalizeSubmissionValue(value),
    label: normalizeSubmissionValue(value)
  };
}

function groupRecordsByCategory(records) {
  const groups = {};

  records.forEach(function (record) {
    const category = record.skillType || "Uncategorized";
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(record);
  });

  return Object.keys(groups).sort(function (left, right) {
    return left.localeCompare(right);
  }).map(function (category) {
    return {
      category: category,
      rows: groups[category].slice().sort(compareSkillRecords)
    };
  });
}

function enterEditMode() {
  const detail = state.currentEmployee;
  if (!detail || detail.isSaving || !canEditEmployee(detail)) {
    if (detail && !detail.isSaving) {
      detail.message = "This profile is pending approval, so it is read-only until it is recalled or reviewed.";
      detail.messageError = false;
      renderCurrentEmployee(detail.employeeKey);
    }
    return;
  }

  detail.isEditing = true;
  detail.message = "Update the rank values, then save or submit for approval when you are ready.";
  detail.messageError = false;
  detail.draftRanks = {};
  detail.draftNotes = {};
  detail.rowEditModes = {};
  detail.draftCompletionStatus = detail.summary.formCompletionStatus;

  detail.summary.records.forEach(function (record) {
    const draftKey = getDraftKeyForRecord(record);
    detail.draftRanks[draftKey] = record.rank || "";
    detail.draftNotes[draftKey] = record.notes || "";
  });

  renderCurrentEmployee(detail.employeeKey);
}

function cancelEditMode() {
  const detail = state.currentEmployee;
  if (!detail || detail.isSaving) {
    return;
  }

  detail.isEditing = false;
  detail.draftRanks = {};
  detail.draftNotes = {};
  detail.rowEditModes = {};
  detail.draftCompletionStatus = detail.summary.formCompletionStatus;
  detail.message = "";
  detail.messageError = false;
  renderCurrentEmployee(detail.employeeKey);
}

function startRowEdit(recordId) {
  const detail = state.currentEmployee;
  if (!detail || detail.isSaving || !canEditEmployee(detail)) {
    return;
  }

  const record = detail.summary.records.find(function (item) {
    return getDraftKeyForRecord(item) === recordId;
  });
  if (!record) {
    return;
  }

  if (!detail.rowEditModes) {
    detail.rowEditModes = {};
  }
  if (!detail.draftRanks) {
    detail.draftRanks = {};
  }
  if (!detail.draftNotes) {
    detail.draftNotes = {};
  }

  detail.rowEditModes[recordId] = true;
  detail.draftRanks[recordId] = record.rank || "";
  detail.draftNotes[recordId] = record.notes || "";
  renderCurrentEmployee(detail.employeeKey);
}

function cancelRowEdit(recordId) {
  const detail = state.currentEmployee;
  if (!detail || detail.isSaving || !detail.rowEditModes) {
    return;
  }

  delete detail.rowEditModes[recordId];
  if (detail.draftRanks) {
    delete detail.draftRanks[recordId];
  }
  if (detail.draftNotes) {
    delete detail.draftNotes[recordId];
  }
  renderCurrentEmployee(detail.employeeKey);
}

async function saveRowEdit(recordId, rowNodeOverride) {
  const detail = state.currentEmployee;
  if (!detail || detail.isSaving || !canEditEmployee(detail)) {
    return;
  }

  const record = detail.summary.records.find(function (item) {
    return getDraftKeyForRecord(item) === recordId;
  });
  if (!record) {
    return;
  }

  const safeRecordId = String(recordId || "").replace(/"/g, '\\"');
  const rowNode = rowNodeOverride || document.querySelector('[data-row-id="' + safeRecordId + '"]');
  const rankSelect = rowNode ? rowNode.querySelector('select[data-record-id="' + safeRecordId + '"]') : null;
  const notesInput = rowNode ? rowNode.querySelector('[data-notes-record-id="' + safeRecordId + '"]') : null;
  const draftRank = normalizeSubmissionValue(rankSelect && rankSelect.value !== undefined ? rankSelect.value : (detail.draftRanks && detail.draftRanks[recordId]));
  const draftNotes = normalizeSubmissionValue(notesInput && notesInput.value !== undefined ? notesInput.value : (detail.draftNotes && detail.draftNotes[recordId]));

  if (!detail.draftRanks) {
    detail.draftRanks = {};
  }
  if (!detail.draftNotes) {
    detail.draftNotes = {};
  }

  detail.draftRanks[recordId] = draftRank;
  detail.draftNotes[recordId] = draftNotes;
  detail.isSaving = true;
  renderCurrentEmployee(detail.employeeKey);

  try {
    const change = buildRecordRankChange(detail, record, draftRank, draftNotes);
    const timestamp = formatUpgradeTimestamp(new Date());
    const payloadVariants = buildHistoryPayloadVariants(change, timestamp);
    if (!payloadVariants.length) {
      throw new Error("Unable to build the row update payload.");
    }

    const updatedRecord = await appendRankHistoryRow(change, payloadVariants, timestamp);
    reloadEmployeeView(detail.employeeKey, "", false, {
      rowMessages: {
        [recordId]: {
          text: "Rank updated.",
          error: false
        }
      },
      recordOverrides: [updatedRecord]
    });
  } catch (error) {
    console.error("[SkillSetDirectory] row save error", error);
    detail.isSaving = false;
    detail.message = resolveErrorMessage(error);
    detail.messageError = true;
    renderCurrentEmployee(detail.employeeKey);
  }
}

function bindRankDraftInputs() {
  const detail = state.currentEmployee;
  if (!detail || !detail.isEditing) {
    return;
  }

  Array.prototype.forEach.call(document.querySelectorAll("select[data-record-id]"), function (input) {
    input.addEventListener("input", function (event) {
      detail.draftRanks[event.target.getAttribute("data-record-id")] = event.target.value;
    });

    input.addEventListener("change", function (event) {
      detail.draftRanks[event.target.getAttribute("data-record-id")] = event.target.value;
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-notes-record-id]"), function (input) {
    input.addEventListener("input", function (event) {
      detail.draftNotes[event.target.getAttribute("data-notes-record-id")] = event.target.value;
    });

    input.addEventListener("change", function (event) {
      detail.draftNotes[event.target.getAttribute("data-notes-record-id")] = event.target.value;
    });
  });
}

function bindRowActionButtons() {
  const detail = state.currentEmployee;
  if (!detail) {
    return;
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-row-action]"), function (button) {
    button.addEventListener("click", function (event) {
      const action = event.currentTarget.getAttribute("data-row-action");
      const recordId = event.currentTarget.getAttribute("data-record-id");
      const rowNode = event.currentTarget.closest("tr");

      if (action === "edit") {
        startRowEdit(recordId);
      } else if (action === "save") {
        saveRowEdit(recordId, rowNode);
      } else if (action === "cancel") {
        cancelRowEdit(recordId);
      }
    });
  });
}

async function applyApprovalDecision(decision) {
  const detail = state.currentEmployee;
  if (!detail || detail.isSaving) {
    return;
  }

  if (decision === APPROVAL_STATES.approved && !canApproveEmployee(detail)) {
    return;
  }

  if (decision === APPROVAL_STATES.rejected && !canRejectEmployee(detail)) {
    return;
  }

  detail.isSaving = true;
  detail.message = (decision === APPROVAL_STATES.approved ? "Approving" : "Rejecting") + " skill profile...";
  detail.messageError = false;
  renderCurrentEmployee(detail.employeeKey);

  try {
    await updateEmployeeApprovalStatus(detail.summary, decision);
    applyUiApprovalPreviewStatus(detail.summary, decision);
    detail.summary.approvalStatus = decision;
    updateCachedEmployeeWorkflowState(detail.employeeKey, {
      employeeApprovalStatus: decision
    });

    reloadEmployeeView(detail.employeeKey, decision === APPROVAL_STATES.approved
      ? "Skill profile approved."
      : "Skill profile rejected and returned for employee updates.");
  } catch (error) {
    console.error("[SkillSetDirectory] approval error", error);
    detail.isSaving = false;
    detail.message = resolveErrorMessage(error);
    detail.messageError = true;
    renderCurrentEmployee(detail.employeeKey);
  }
}

async function recallEmployeeApproval() {
  const detail = state.currentEmployee;
  if (!detail || detail.isSaving || !canRecallEmployee(detail)) {
    return;
  }

  detail.isSaving = true;
  detail.message = "Recalling skill profile for updates...";
  detail.messageError = false;
  renderCurrentEmployee(detail.employeeKey);

  try {
    await updateEmployeeApprovalStatus(detail.summary, APPROVAL_STATES.draft);

    applyUiApprovalPreviewStatus(detail.summary, APPROVAL_STATES.draft);
    detail.summary.approvalStatus = APPROVAL_STATES.draft;
    detail.summary.employeeApprovalStatus = APPROVAL_STATES.draft;
    updateCachedEmployeeWorkflowState(detail.employeeKey, {
      employeeApprovalStatus: APPROVAL_STATES.draft
    });
    detail.isSaving = false;
    detail.isEditing = false;
    detail.rowEditModes = {};
    detail.draftRanks = {};
    detail.draftNotes = {};
    detail.message = "Skill profile recalled. You can edit ranks and submit again.";
    detail.messageError = false;
    renderCurrentEmployee(detail.employeeKey);
  } catch (error) {
    console.error("[SkillSetDirectory] recall error", error);
    detail.isSaving = false;
    detail.message = resolveErrorMessage(error);
    detail.messageError = true;
    renderCurrentEmployee(detail.employeeKey);
  }
}

function renderWorkflowState(detail) {
  const summaryMini = document.getElementById("approvalSummaryMini");
  const summaryStatus = document.getElementById("approvalSummaryStatus");
  const summaryBy = document.getElementById("approvalSummaryBy");
  const summaryTime = document.getElementById("approvalSummaryTime");
  const approvalStatus = resolveEffectiveApprovalStatus(detail.summary);
  const approvalTile = document.getElementById("approvalStatusTile");
  const approvalValue = document.getElementById("approvalStatusValue");
  const approvedByTile = document.getElementById("approvedByTile");
  const approvedByValue = document.getElementById("approvedByValue");
  const approvedAtValue = document.getElementById("approvedAtValue");
  const showApproval = approvalStatus !== APPROVAL_STATES.draft;
  const approvedMeta = resolveApprovedMeta(detail.summary);
  const showApprovedByTile = approvalStatus === APPROVAL_STATES.approved;

  if (summaryMini) {
    summaryMini.hidden = !showApproval;
    summaryMini.style.display = showApproval ? "flex" : "none";
  }
  if (summaryStatus) {
    summaryStatus.innerHTML = showApproval
      ? "<span class=\"approval-summary-label\">Skills Approval Status</span><span class=\"approval-summary-value\">" + escapeHtml(approvalStatus) + "</span>"
      : "";
  }
  if (summaryBy) {
    summaryBy.innerHTML = showApprovedByTile
      ? "<strong>Approved by:</strong> " + escapeHtml(normalizeValue(approvedMeta.approvedBy))
      : "";
  }
  if (summaryTime) {
    summaryTime.innerHTML = showApprovedByTile
      ? "<strong>Approved time:</strong> " + escapeHtml(normalizeValue(approvedMeta.approvedAt))
      : "";
  }

  if (approvalTile) {
    approvalTile.hidden = !showApproval;
    approvalTile.style.display = showApproval ? "" : "none";
  }

  if (approvalValue) {
    approvalValue.textContent = showApproval ? approvalStatus : "-";
  }

  if (approvedByTile) {
    approvedByTile.hidden = !showApprovedByTile;
    approvedByTile.style.display = showApprovedByTile ? "" : "none";
  }

  if (approvedByValue) {
    approvedByValue.innerHTML = showApprovedByTile ? "<strong>" + escapeHtml(normalizeValue(approvedMeta.approvedBy)) + "</strong>" : "-";
  }

  if (approvedAtValue) {
    approvedAtValue.innerHTML = showApprovedByTile
      ? "Approved time: <strong>" + escapeHtml(normalizeValue(approvedMeta.approvedAt)) + "</strong>"
      : "Approved time: -";
  }
}

function resolveApprovedMeta(summary) {
  const historyEntries = summary && Array.isArray(summary.rankHistory) ? summary.rankHistory : [];
  const approvedBy = normalizeValue(summary && summary.approvedBy);
  const approvedAtRaw = summary && summary.approvedAt ? formatDate(summary.approvedAt) : "";

  if ((approvedBy && approvedBy !== "-") || approvedAtRaw) {
    return {
      approvedBy: approvedBy && approvedBy !== "-" ? approvedBy : "-",
      approvedAt: approvedAtRaw || "-"
    };
  }

  const latestEntry = historyEntries.length ? historyEntries[0] : null;
  return {
    approvedBy: latestEntry ? normalizeValue(latestEntry.updatedBy) : "-",
    approvedAt: latestEntry ? normalizeValue(latestEntry.updatedAt) : "-"
  };
}

function populateDashboardFilters() {
  state.dashboardFilters.employee = syncDashboardSelect(
    "dashboardEmployeeFilter",
    getDashboardFilterValues("employee"),
    "All Employees",
    state.dashboardFilters.employee
  );
  state.dashboardFilters.category = syncDashboardSelect(
    "dashboardCategoryFilter",
    getDashboardFilterValues("category"),
    "All Categories",
    state.dashboardFilters.category
  );
  state.dashboardFilters.skill = syncDashboardSelect(
    "dashboardSkillFilter",
    getDashboardFilterValues("skill"),
    "All Skills",
    state.dashboardFilters.skill
  );
  state.dashboardFilters.rankType = syncDashboardSelect(
    "dashboardRankTypeFilter",
    getDashboardFilterValues("rankType"),
    "All Rank Types",
    state.dashboardFilters.rankType
  );
  state.dashboardFilters.rank = syncDashboardSelect(
    "dashboardRankFilter",
    getDashboardFilterValues("rank"),
    "All Rank Values",
    state.dashboardFilters.rank
  );
  state.dashboardFilters.department = syncDashboardSelect(
    "dashboardDepartmentFilter",
    getDashboardFilterValues("department"),
    "All Departments",
    state.dashboardFilters.department
  );

  document.getElementById("dashboardSearchInput").value = state.dashboardFilters.search;
  document.getElementById("dashboardApprovalFilter").value = state.dashboardFilters.approval;
}

function getDashboardFilterValues(filterKey) {
  return getDashboardRecordsForFilterOptions(filterKey).map(function (record) {
    if (filterKey === "employee") {
      return record.employeeName || "";
    }

    if (filterKey === "skill") {
      return record.skill || "";
    }

    if (filterKey === "category") {
      return record.skillCategory || "";
    }

    if (filterKey === "rankType") {
      return record.skillRankType || "";
    }

    if (filterKey === "rank") {
      return record.rank || "";
    }

    if (filterKey === "department") {
      return normalizeValue(record.department);
    }

    return "";
  });
}

function getDashboardRecordsForFilterOptions(filterKey) {
  const filters = Object.assign({}, state.dashboardFilters);
  filters[filterKey] = "";
  return filterDashboardRecords(filters);
}

function syncDashboardSelect(id, values, placeholder, selectedValue) {
  const select = document.getElementById(id);
  const unique = uniqueValues(values.filter(function (value) {
    return value && value !== "-";
  }).sort(function (left, right) {
    return String(left).localeCompare(String(right));
  }));

  select.innerHTML = [
    '<option value="">', escapeHtml(placeholder), "</option>",
    unique.map(function (value) {
      return '<option value="' + escapeHtml(value) + '">' + escapeHtml(value) + "</option>";
    }).join("")
  ].join("");

  select.value = selectedValue || "";
  return select.value || "";
}

function getFilteredDashboardRecords() {
  return filterDashboardRecords(state.dashboardFilters).slice().sort(compareDashboardRecords);
}

function filterDashboardRecords(filters) {
  const search = normalizeKey(filters.search);

  return getAccessibleRecords().filter(function (record) {
    if (filters.employee && record.employeeName !== filters.employee) {
      return false;
    }

    if (filters.category && record.skillCategory !== filters.category) {
      return false;
    }

    if (filters.skill && record.skill !== filters.skill) {
      return false;
    }

    if (filters.rankType && record.skillRankType !== filters.rankType) {
      return false;
    }

    if (filters.rank && normalizeValue(record.rank) !== filters.rank) {
      return false;
    }

    if (filters.department && normalizeValue(record.department) !== filters.department) {
      return false;
    }

    if (filters.approval && normalizeApprovalStatus(record.approvalStatus, record.formCompletionStatus) !== filters.approval) {
      return false;
    }

    if (search && normalizeKey(record.searchText).indexOf(search) < 0) {
      return false;
    }

    return true;
  });
}

function buildDashboardBreakdown(records, resolver, kind) {
  const groups = {};

  records.forEach(function (record) {
    const key = resolver(record) || "None";
    groups[key] = (groups[key] || 0) + 1;
  });

  const entries = Object.keys(groups).map(function (key) {
    return { label: key, count: groups[key] };
  }).sort(function (left, right) {
    return right.count - left.count || left.label.localeCompare(right.label);
  }).slice(0, 8);

  const max = entries.reduce(function (memo, entry) {
    return Math.max(memo, entry.count);
  }, 0) || 1;

  if (!entries.length) {
    return '<div class="history-empty">No chart data is available for the current filters.</div>';
  }

  return entries.map(function (entry) {
    const width = Math.max(8, Math.round((entry.count / max) * 100));
    return [
      '<div class="breakdown-row breakdown-row-', escapeHtml(kind), '">',
      '<span class="breakdown-label">', escapeHtml(entry.label), "</span>",
      '<span class="breakdown-track"><span class="breakdown-bar" style="width:', width, '%"></span></span>',
      '<span class="breakdown-value">', escapeHtml(entry.count + " skill" + (entry.count === 1 ? "" : "s")), "</span>",
      "</div>"
    ].join("");
  }).join("");
}

function buildDashboardTableRows(records) {
  if (!records.length) {
    return '<tr class="empty-row"><td colspan="10">No skill rows match the selected filters.</td></tr>';
  }

  return records.map(function (record) {
    const approvalStatus = normalizeApprovalStatus(record.approvalStatus, record.formCompletionStatus);
    return [
      "<tr>",
      "<td>", escapeHtml(record.employeeName), "</td>",
      "<td>", escapeHtml(normalizeValue(record.department)), "</td>",
      "<td>", escapeHtml(record.skill), "</td>",
      "<td>", escapeHtml(record.skillCategory), "</td>",
      "<td>", escapeHtml(record.skillType), "</td>",
      "<td>", escapeHtml(record.skillRankType), "</td>",
      "<td>", escapeHtml(normalizeValue(record.rank)), "</td>",
      "<td>", escapeHtml(record.modifiedTime || "-"), "</td>",
      "<td>", escapeHtml(normalizeFormCompletionStatus(record.formCompletionStatus)), "</td>",
      "<td>", escapeHtml(hasSubmittedForApproval(record) ? approvalStatus : "-"), "</td>",
      "</tr>"
    ].join("");
  }).join("");
}

function buildDashboardHistoryRows(entries) {
  if (!entries.length) {
    return '<tr class="empty-row"><td colspan="8">No rank history matches the selected dashboard filters.</td></tr>';
  }

  return entries.map(function (entry) {
    return [
      "<tr>",
      "<td>", escapeHtml(entry.employeeName || "-"), "</td>",
      "<td>", escapeHtml(normalizeValue(entry.department)), "</td>",
      "<td>", escapeHtml(entry.skill || "-"), "</td>",
      "<td>", escapeHtml(entry.skillCategory || "-"), "</td>",
      "<td>", escapeHtml(entry.skillRankType || "-"), "</td>",
      "<td>", escapeHtml(normalizeValue(entry.rank)), "</td>",
      "<td>", escapeHtml(normalizeValue(entry.updatedBy)), "</td>",
      "<td>", escapeHtml(entry.updatedAt || "-"), "</td>",
      "</tr>"
    ].join("");
  }).join("");
}

function buildEmployeeStrengthChart(records) {
  const groups = {};

  records.forEach(function (record) {
    const employeeKey = record.employeeKey || record.employeeName;
    if (!groups[employeeKey]) {
      groups[employeeKey] = {
        name: record.employeeName,
        score: 0,
        strongSkills: 0
      };
    }

    const score = getRankStrengthScore(record.skillRankType, record.rank);
    groups[employeeKey].score += score;
    if (score >= 4) {
      groups[employeeKey].strongSkills += 1;
    }
  });

  const entries = Object.keys(groups).map(function (key) {
    return groups[key];
  }).sort(function (left, right) {
    return right.score - left.score || left.name.localeCompare(right.name);
  }).slice(0, 8);

  if (!entries.length) {
    return '<div class="history-empty">No employee skill insights are available for the current filter set.</div>';
  }

  const maxScore = entries.reduce(function (memo, entry) {
    return Math.max(memo, entry.score);
  }, 1);

  return entries.map(function (entry) {
    const width = Math.max(8, Math.round((entry.score / maxScore) * 100));
    return [
      '<div class="breakdown-row breakdown-row-employee">',
      '<span class="breakdown-label">', escapeHtml(entry.name), "</span>",
      '<span class="breakdown-track"><span class="breakdown-bar" style="width:', width, '%"></span></span>',
      '<span class="breakdown-value">', escapeHtml(entry.strongSkills + " high-skill"), "</span>",
      "</div>"
    ].join("");
  }).join("");
}

function buildDashboardEmployeeSpotlight(records) {
  let employeeName = state.dashboardFilters.employee;
  if (!employeeName) {
    const uniqueEmployees = uniqueValues(records.map(function (record) {
      return record.employeeName || "";
    }).filter(Boolean));
    if (uniqueEmployees.length === 1) {
      employeeName = uniqueEmployees[0];
    }
  }

  if (!employeeName) {
    return '<div class="history-empty">Pick an employee in the dashboard filters to see their strongest skills and workflow state.</div>';
  }

  const employeeRecords = records.filter(function (record) {
    return record.employeeName === employeeName;
  }).slice().sort(function (left, right) {
    return getRankStrengthScore(right.skillRankType, right.rank) - getRankStrengthScore(left.skillRankType, left.rank) ||
      left.skill.localeCompare(right.skill);
  });

  if (!employeeRecords.length) {
    return '<div class="history-empty">No filtered records are available for the selected employee.</div>';
  }

  const employee = getAccessibleEmployees().find(function (item) {
    return item.name === employeeName;
  });
  const approvalStatus = normalizeApprovalStatus(
    employee ? employee.approvalStatus : "",
    employee ? employee.formCompletionStatus : ""
  );

  return [
    '<div class="spotlight-card">',
    '<div class="spotlight-head">',
    '<h3>', escapeHtml(employeeName), "</h3>",
    hasSubmittedForApproval(employee)
      ? '<span class="badge">' + escapeHtml(approvalStatus) + "</span>"
      : "",
    '</div>',
    '<p class="spotlight-copy">', escapeHtml(joinNonEmpty([
      employee ? employee.designation : "",
      employee ? employee.department : ""
    ], " | ") || "Employee overview"), "</p>",
    '<div class="spotlight-list">',
    employeeRecords.slice(0, 5).map(function (record) {
      return [
        '<div class="spotlight-item">',
        '<span class="spotlight-skill">', escapeHtml(record.skill), "</span>",
        '<span class="history-rank-pill">', escapeHtml(normalizeValue(record.rank)), "</span>",
        "</div>"
      ].join("");
    }).join(""),
    '</div>',
    "</div>"
  ].join("");
}

function getRankStrengthScore(rankType, rankValue) {
  const normalizedType = normalizeKey(rankType);
  const normalizedRank = normalizeKey(rankValue);

  if (!normalizedRank || normalizedRank === "none") {
    return 0;
  }

  if (normalizedType.indexOf("metered") >= 0) {
    const numeric = Number(normalizeSubmissionValue(rankValue));
    return Number.isFinite(numeric) ? numeric : 0;
  }

  if (normalizedType.indexOf("fluency") >= 0) {
    if (normalizedRank === "native") {
      return 5;
    }
    if (normalizedRank === "fluent") {
      return 4;
    }
    if (normalizedRank === "professional") {
      return 3;
    }
    if (normalizedRank === "beginner") {
      return 2;
    }
    return 0;
  }

  if (normalizedType.indexOf("boolean") >= 0) {
    return normalizedRank === "yes" ? 4 : 0;
  }

  return 1;
}

function compareDashboardRecords(left, right) {
  if (left.employeeName !== right.employeeName) {
    return left.employeeName.localeCompare(right.employeeName);
  }

  if (left.skillCategory !== right.skillCategory) {
    return left.skillCategory.localeCompare(right.skillCategory);
  }

  return left.skill.localeCompare(right.skill);
}

function canEditEmployee(detail) {
  if (!detail || !detail.summary) {
    return false;
  }

  if (isCurrentUserAdmin()) {
    return true;
  }

  if (isCurrentUserReportingManager(detail.summary)) {
    return true;
  }

  const approvalStatus = resolveEffectiveApprovalStatus(detail.summary);
  // Allow initial skill entry/edit when there are no employee-specific skill rows yet.
  if (approvalStatus === APPROVAL_STATES.pending && detail.summary.skillCount > 0) {
    return false;
  }

  if (!isCurrentUserSubjectEmployee(detail.summary)) {
    return false;
  }

  return approvalStatus !== APPROVAL_STATES.pending && approvalStatus !== APPROVAL_STATES.approved;
}

function canApproveEmployee(detail) {
  const approvalStatus = resolveEffectiveApprovalStatus(detail.summary);
  return approvalStatus === APPROVAL_STATES.pending && isCurrentUserManagerOrAdmin(detail.summary);
}

function canRejectEmployee(detail) {
  return canApproveEmployee(detail);
}

function canRecallEmployee(detail) {
  if (!detail || !detail.summary) {
    return false;
  }

  if (isCurrentUserAdmin()) {
    return false;
  }

  const approvalStatus = resolveEffectiveApprovalStatus(detail.summary);
  return approvalStatus === APPROVAL_STATES.pending &&
    isCurrentUserSubjectEmployee(detail.summary);
}

function canSubmitEmployee(detail) {
  if (!detail || !detail.summary) {
    return false;
  }

  if (!isCurrentUserAdmin() && !isCurrentUserSubjectEmployee(detail.summary)) {
    return false;
  }

  if (!isCurrentUserAdmin() && isCurrentUserReportingManager(detail.summary)) {
    return false;
  }

  const approvalStatus = resolveEffectiveApprovalStatus(detail.summary);
  return approvalStatus !== APPROVAL_STATES.pending && approvalStatus !== APPROVAL_STATES.approved;
}

function isCurrentUserManagerOrAdmin(summary) {
  return isCurrentUserAdmin() || isCurrentUserReportingManager(summary);
}

function isCurrentUserAdmin() {
  if (!state.currentUser) {
    return false;
  }

  if (state.currentUser.isAdmin) {
    return true;
  }

  return isAdminRoleValue(state.currentUser.role) || isAdminRoleValue(state.currentUser.zohoRole || "") ||
    isAdminRoleValue(state.currentUser.designation || "");
}

function isCurrentUserReportingManager(summary) {
  if (!state.currentUser || !summary) {
    return false;
  }

  if (!state.currentUser.isAdmin && !state.currentUser.isManager) {
    return false;
  }

  if (isCurrentUserSubjectEmployee(summary)) {
    return false;
  }

  if (summary.reportingManagerId && state.currentUser.employeeId) {
    if (normalizeSubmissionValue(summary.reportingManagerId) === normalizeSubmissionValue(state.currentUser.employeeId)) {
      return true;
    }
  }

  if (summary.reportingManager && state.currentUser.name) {
    if (normalizeKey(summary.reportingManager) === normalizeKey(state.currentUser.name) ||
      namesLookEquivalent(summary.reportingManager, state.currentUser.name)) {
      return true;
    }
  }

  if (summary.reportingManager && state.currentUser.email) {
    if (normalizeKey(summary.reportingManager) === normalizeKey(state.currentUser.email)) {
      return true;
    }
  }

  return false;
}

function isCurrentUserSubjectEmployee(summary) {
  if (!state.currentUser || !summary) {
    return false;
  }

  if (summary.employeeId && state.currentUser.employeeId) {
    if (normalizeSubmissionValue(summary.employeeId) === normalizeSubmissionValue(state.currentUser.employeeId)) {
      return true;
    }
  }

  if (summary.email && state.currentUser.email) {
    if (normalizeKey(summary.email) === normalizeKey(state.currentUser.email)) {
      return true;
    }
  }

  if (summary.name && state.currentUser.email) {
    if (namesLookEquivalent(summary.name, String(state.currentUser.email).split("@")[0])) {
      return true;
    }
  }

  if (summary.name && state.currentUser.name) {
    if (normalizeKey(summary.name) === normalizeKey(state.currentUser.name) ||
      namesLookEquivalent(summary.name, state.currentUser.name)) {
      return true;
    }
  }

  return false;
}

async function saveEmployeeRanks() {
  return persistEmployeeChanges();
}

async function submitEmployeeForApproval() {
  if (Date.now() > state.submitApprovalIntentUntil) {
    return;
  }

  state.submitApprovalIntentUntil = 0;
  showSubmitApprovalModal();
}

function showSubmitApprovalModal() {
  const modal = document.getElementById("submitApprovalModal");
  if (!modal) {
    return;
  }

  modal.hidden = false;
  modal.style.display = "flex";
  document.body.classList.add("modal-open");
}

function hideSubmitApprovalModal() {
  const modal = document.getElementById("submitApprovalModal");
  if (modal) {
    modal.hidden = true;
    modal.style.display = "none";
  }
  document.body.classList.remove("modal-open");
}

function showLoadingOverlay(text) {
  const overlay = document.getElementById("pageLoader");
  const label = document.getElementById("pageLoaderText");
  if (label) {
    label.textContent = text || "Loading SkillSet...";
  }
  if (overlay) {
    overlay.hidden = false;
    overlay.classList.add("is-active");
  }
}

function hideLoadingOverlay() {
  const overlay = document.getElementById("pageLoader");
  if (overlay) {
    overlay.classList.remove("is-active");
    overlay.hidden = true;
  }
  if (state.loadingCount <= 0) {
    document.body.classList.remove("app-loading");
    document.body.classList.add("app-ready");
  }
}

function beginLoading(text) {
  state.loadingCount = (state.loadingCount || 0) + 1;
  showLoadingOverlay(text);
}

function endLoading() {
  state.loadingCount = Math.max(0, (state.loadingCount || 0) - 1);
  if (!state.loadingCount) {
    hideLoadingOverlay();
  }
}

async function persistEmployeeChanges() {
  const detail = state.currentEmployee;
  if (!detail || detail.isSaving || !detail.isEditing) {
    return;
  }

  // Final DOM sync before save so latest typed notes/rank are never missed.
  Array.prototype.forEach.call(document.querySelectorAll("select[data-record-id]"), function (input) {
    detail.draftRanks[input.getAttribute("data-record-id")] = input.value;
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-notes-record-id]"), function (input) {
    detail.draftNotes[input.getAttribute("data-notes-record-id")] = input.value;
  });

  const rankChanges = buildRankChanges(detail);

  if (!rankChanges.length) {
    detail.isEditing = false;
    detail.message = "No changes to save.";
    detail.messageError = false;
    renderCurrentEmployee(detail.employeeKey);
    return;
  }

  detail.isSaving = true;
  detail.message = "Saving changes...";
  detail.messageError = false;
  renderCurrentEmployee(detail.employeeKey);

  try {
    let updatedCount = 0;
    for (let index = 0; index < rankChanges.length; index += 1) {
      await ensureSkillRecordExists(rankChanges[index]);
      await updateRankRecord(rankChanges[index]);
      updatedCount += 1;
    }

    if (!updatedCount) {
      throw new Error("No skill rows were updated.");
    }

    reloadEmployeeView(detail.employeeKey, "", false, {
      rowMessages: rankChanges.reduce(function (messages, change) {
        messages[change.draftKey || change.recordId] = {
          text: buildSaveSuccessMessage([change], null, false),
          error: false
        };
        return messages;
      }, {}),
      recordOverrides: rankChanges.map(function (change) {
        return buildLocalUpdatedRecord(change, {
          timestamp: formatUpgradeTimestamp(new Date()),
          appendHistory: true
        });
      })
    });
  } catch (error) {
    if (isDeferredPostSaveVisibilityError(error)) {
      try {
        const recovered = await recoverFalseNegativeSave(rankChanges);
        if (recovered) {
          reloadEmployeeView(detail.employeeKey, "", false, {
            rowMessages: rankChanges.reduce(function (messages, change) {
              messages[change.draftKey || change.recordId] = {
                text: buildSaveSuccessMessage([change], null, false),
                error: false
              };
              return messages;
            }, {}),
            recordOverrides: rankChanges.map(function (change) {
              return buildLocalUpdatedRecord(change, {
                timestamp: formatUpgradeTimestamp(new Date()),
                appendHistory: true
              });
            })
          });
          return;
        }
      } catch (recoveryError) {
        error = recoveryError || error;
      }
    }

    console.error("[SkillSetDirectory] save error", error);
    detail.isSaving = false;
    detail.message = resolveErrorMessage(error);
    detail.messageError = true;
    renderCurrentEmployee(detail.employeeKey);
  }
}

function buildRankChanges(detail) {
  if (!detail || !detail.isEditing) {
    return [];
  }

  return detail.summary.records.reduce(function (changes, record) {
    if (!record) {
      return changes;
    }

    const draftKey = getDraftKeyForRecord(record);
    const draftValue = normalizeSubmissionValue(detail.draftRanks[draftKey]);
    const currentValue = normalizeSubmissionValue(record.rank);
    const draftNotesValue = normalizeSubmissionValue((detail.draftNotes || {})[draftKey]);
    const currentNotesValue = normalizeSubmissionValue(record.notes);

    if (draftValue !== currentValue || draftNotesValue !== currentNotesValue) {
      changes.push(buildRecordRankChange(detail, record, draftValue, draftNotesValue));
    }

    return changes;
  }, []);
}

function buildSubmissionSnapshotChanges(detail, existingChanges) {
  if (!detail || !detail.summary || !Array.isArray(detail.summary.records)) {
    return [];
  }

  const existingChangeMap = {};
  (existingChanges || []).forEach(function (change) {
    if (change && change.recordId) {
      existingChangeMap[change.recordId] = true;
    }
  });

  return detail.summary.records.reduce(function (changes, record) {
    const currentValue = normalizeSubmissionValue(record && record.rank);

    if (!record || !record.recordId || existingChangeMap[record.recordId] || !currentValue) {
      return changes;
    }

    if (recordHasHistoryRowForSummary(record, detail.summary)) {
      return changes;
    }

    changes.push(buildRecordRankChange(detail, record, currentValue));
    return changes;
  }, []);
}

function recordHasHistoryRowForSummary(record, summary) {
  if (!record || !summary) {
    return false;
  }

  const historyRows = getHistorySectionRows(record.raw, record.historySectionKey);
  const historyFieldMap = record.historyFieldMap ||
    resolveHistoryFieldMap(record.raw, state.formMeta.historySection, record.historySectionKey);

  return !!findHistoryRowForEmployee(historyRows, summary.employeeId, summary.name, historyFieldMap);
}

function buildRecordRankChange(detail, record, rankValue, notesValue) {
  const lookupEmployeeId = normalizeSubmissionValue(
    detail && detail.summary && detail.summary.employeeId
  ) || normalizeSubmissionValue(
    pickDisplayValue(record && record.raw, EMPLOYEE_ID_CANDIDATES)
  ) || normalizeSubmissionValue(record && record.employeeId);

  return {
    recordId: record.recordId || "",
    draftKey: record.recordId || record.key || "",
    isTemplate: !!record.isTemplate,
    rank: rankValue,
    rankFieldKey: record.rankFieldKey || state.formMeta.rankFieldKey || DEFAULT_RANK_FIELD_KEY,
    employeeFieldKey: findExistingKey(record.raw, EMPLOYEE_NAME_CANDIDATES[0]) ||
      findExistingKey(record.raw, EMPLOYEE_NAME_CANDIDATES[1]) ||
      findExistingKey(record.raw, EMPLOYEE_NAME_CANDIDATES[2]) ||
      EMPLOYEE_NAME_CANDIDATES[0],
    employeeIdFieldKey: findExistingKey(record.raw, EMPLOYEE_ID_CANDIDATES[0]) ||
      findExistingKey(record.raw, EMPLOYEE_ID_CANDIDATES[1]) ||
      findExistingKey(record.raw, EMPLOYEE_ID_CANDIDATES[2]) ||
      EMPLOYEE_ID_CANDIDATES[0],
    skillFieldKey: findExistingKey(record.raw, SKILL_FIELD_CANDIDATES[0]) || findExistingKey(record.raw, SKILL_FIELD_CANDIDATES[1]) || "",
    skillCategoryFieldKey: findExistingKey(record.raw, SKILL_CATEGORY_CANDIDATES[0]) || findExistingKey(record.raw, SKILL_CATEGORY_CANDIDATES[1]) || "",
    skillTypeFieldKey: findExistingKey(record.raw, SKILL_TYPE_CANDIDATES[0]) || findExistingKey(record.raw, SKILL_TYPE_CANDIDATES[1]) || "",
    skillRankTypeFieldKey: findExistingKey(record.raw, SKILL_RANK_TYPE_CANDIDATES[0]) || findExistingKey(record.raw, SKILL_RANK_TYPE_CANDIDATES[1]) || "",
    raw: record.raw,
    historySectionKey: record.historySectionKey,
    historyFieldMap: record.historyFieldMap,
    employeeId: detail.summary.employeeId,
    lookupEmployeeId: lookupEmployeeId,
    employeeName: detail.summary.name,
    updatedByEmployeeId: (state.currentUser && (state.currentUser.employeeRecordId || state.currentUser.employeeId)) || "",
    updatedByName: (state.currentUser && state.currentUser.name) || "",
    subjectEmployeeName: detail.summary.name,
    subjectEmployeeId: detail.summary.employeeId,
    department: detail.summary.department || "",
    designation: detail.summary.designation || "",
    baseRank: record.baseRank || "",
    currentRank: record.rank || "",
    skill: record.skill || "",
    skillCategory: record.skillCategory || "",
    skillType: record.skillType || "",
    skillRankType: record.skillRankType || "",
    notes: normalizeSubmissionValue(notesValue),
    notesFieldKey: findExistingKey(record.raw, NOTES_FIELD_CANDIDATES[0]) ||
      findExistingKey(record.raw, NOTES_FIELD_CANDIDATES[1]) ||
      NOTES_FIELD_CANDIDATES[0],
    verificationStartedAt: Date.now()
  };
}

async function ensureSkillRecordExists(change) {
  if (change && change.recordId) {
    return change.recordId;
  }

  const createdRecordId = await createSkillRecord(change);
  if (!createdRecordId) {
    throw new Error("Unable to create a skillset_list row for this employee and skill.");
  }

  change.recordId = String(createdRecordId);
  return change.recordId;
}

async function createSkillRecord(change) {
  const input = buildSkillRecordCreateInput(change);
  if (!Object.keys(input).length) {
    throw new Error("Skill row creation failed because required fields are missing.");
  }

  const response = await invokePeopleInsertRecord({
    inputData: JSON.stringify(input)
  });
  const insertedId = resolveInsertedRecordId(response);
  if (insertedId) {
    return insertedId;
  }

  return await findCreatedSkillRecordId(change, input);
}

function buildSkillRecordCreateInput(change) {
  const input = {};
  if (!change) {
    return input;
  }

  if (change.employeeFieldKey) {
    input[change.employeeFieldKey] = normalizeSubmissionValue(change.subjectEmployeeName || change.employeeName);
  }
  if (change.employeeIdFieldKey && change.employeeId) {
    input[change.employeeIdFieldKey] = normalizeSubmissionValue(change.employeeId);
  }
  if (change.skillFieldKey && change.skill) {
    input[change.skillFieldKey] = normalizeSubmissionValue(change.skill);
  }
  if (change.skillCategoryFieldKey && change.skillCategory) {
    input[change.skillCategoryFieldKey] = normalizeSubmissionValue(change.skillCategory);
  }
  if (change.skillTypeFieldKey && change.skillType) {
    input[change.skillTypeFieldKey] = normalizeSubmissionValue(change.skillType);
  }
  if (change.skillRankTypeFieldKey && change.skillRankType) {
    input[change.skillRankTypeFieldKey] = normalizeSubmissionValue(change.skillRankType);
  }
  if (change.rankFieldKey) {
    input[change.rankFieldKey] = normalizeSubmissionValue(change.rank);
  }
  if (change.notesFieldKey) {
    input[change.notesFieldKey] = normalizeSubmissionValue(change.notes || "");
  }

  return input;
}

async function findCreatedSkillRecordId(change, createInput) {
  const rows = await fetchAllRecords();
  const records = normalizeSkillRecords(rows);
  const expectedEmployeeId = normalizeSubmissionValue(change && change.employeeId);
  const expectedEmployeeName = normalizeKey(change && (change.subjectEmployeeName || change.employeeName));
  const expectedSkill = normalizeKey(change && change.skill);
  const expectedCategory = normalizeKey(change && change.skillCategory);
  const expectedType = normalizeKey(change && change.skillType);
  const expectedRankType = normalizeKey(change && change.skillRankType);
  const expectedRank = normalizeSubmissionValue(change && change.rank);
  const createdRank = normalizeSubmissionValue(createInput && change && change.rankFieldKey ? createInput[change.rankFieldKey] : "");

  const candidates = records.filter(function (record) {
    const idMatch = expectedEmployeeId && normalizeSubmissionValue(record.employeeId) === expectedEmployeeId;
    const nameMatch = expectedEmployeeName && normalizeKey(record.employeeName) === expectedEmployeeName;
    if (!idMatch && !nameMatch) {
      return false;
    }

    return normalizeKey(record.skill) === expectedSkill &&
      normalizeKey(record.skillCategory) === expectedCategory &&
      normalizeKey(record.skillType) === expectedType &&
      normalizeKey(record.skillRankType) === expectedRankType;
  }).sort(function (left, right) {
    return (right.modifiedStamp || 0) - (left.modifiedStamp || 0);
  });

  for (let index = 0; index < candidates.length; index += 1) {
    const candidateRank = normalizeSubmissionValue(candidates[index].rank || candidates[index].baseRank);
    if (!expectedRank || candidateRank === expectedRank || candidateRank === createdRank) {
      return candidates[index].recordId;
    }
  }

  return candidates.length ? candidates[0].recordId : "";
}

async function recoverFalseNegativeSave(rankChanges) {
  const changes = Array.isArray(rankChanges) ? rankChanges.slice() : [];
  if (!changes.length) {
    return false;
  }

  for (let index = 0; index < changes.length; index += 1) {
    await verifyRankRecordUpdate(changes[index], { expectHistory: false });
  }

  return true;
}

async function submitApprovalRequest() {
  const detail = state.currentEmployee;
  if (!detail || detail.isSaving) {
    return;
  }

  if (normalizeApprovalStatus(detail.summary.approvalStatus, detail.summary.formCompletionStatus) === APPROVAL_STATES.pending) {
    detail.message = "This skill profile is already pending approval.";
    detail.messageError = false;
    renderCurrentEmployee(detail.employeeKey);
    return;
  }

  detail.isSaving = true;
  detail.message = "Submitting skill profile for approval...";
  detail.messageError = false;
  renderCurrentEmployee(detail.employeeKey);

  try {
    await updateEmployeeApprovalStatus(detail.summary, APPROVAL_STATES.pending);
    applyUiApprovalPreviewStatus(detail.summary, APPROVAL_STATES.pending);
    detail.summary.approvalStatus = APPROVAL_STATES.pending;
    detail.summary.employeeApprovalStatus = APPROVAL_STATES.pending;
    updateCachedEmployeeWorkflowState(detail.employeeKey, {
      employeeApprovalStatus: APPROVAL_STATES.pending,
      approvalStatus: APPROVAL_STATES.pending
    });
    detail.isSaving = false;
    detail.isEditing = false;
    detail.rowEditModes = {};
    detail.draftRanks = {};
    detail.draftNotes = {};
    detail.message = buildSaveSuccessMessage([], {
      approvalStatus: APPROVAL_STATES.pending
    }, true);
    detail.messageError = false;
    renderCurrentEmployee(detail.employeeKey);
  } catch (error) {
    console.error("[SkillSetDirectory] submit approval error", error);
    detail.isSaving = false;
    detail.message = resolveErrorMessage(error);
    detail.messageError = true;
    renderCurrentEmployee(detail.employeeKey);
  }
}

async function updateEmployeeApprovalStatus(summary, status) {
  const employeeId = normalizeSubmissionValue(summary && (summary.recordId || summary.employeeId)) ||
    normalizeSubmissionValue(state.currentUser && state.currentUser.employeeRecordId);
  if (!employeeId) {
    throw new Error("Employee ID is required to update approval status in P_Employee.");
  }

  const requestData = {
    formName: EMPLOYEE_STATUS_FORM_API_NAME,
    recordId: employeeId,
    input: {}
  };
  requestData.input[EMPLOYEE_STATUS_FIELD_API_NAME] = status;

  console.groupCollapsed("[SkillSetDirectory] update employee approval status request");
  console.log(requestData);
  console.groupEnd();

  const response = await ZOHO.People.API.updateFormData(requestData);

  console.groupCollapsed("[SkillSetDirectory] update employee approval status response");
  console.log(response);
  console.groupEnd();

  if (isThrottleResponse(response)) {
    throw response;
  }

  if (!isSuccessfulUpdateResponse(response)) {
    throw response;
  }
}

function buildWorkflowChange(detail, options) {
  const forcePending = !!(options && options.forcePending);
  if (!forcePending) {
    return null;
  }

  const currentStatus = normalizeFormCompletionStatus(detail.summary.formCompletionStatus);
  const currentApprovalStatus = normalizeApprovalStatus(detail.summary.approvalStatus, currentStatus);
  if (currentApprovalStatus === APPROVAL_STATES.pending) {
    return null;
  }

  return {
    approvalStatus: APPROVAL_STATES.pending
  };
}

async function updateWorkflowState(summary, workflowChange) {
  const records = summary && Array.isArray(summary.records) ? summary.records : [];
  if (!records.length) {
    return;
  }

  for (let index = 0; index < records.length; index += 1) {
    const input = buildWorkflowInput(records[index], workflowChange);
    if (!Object.keys(input).length) {
      continue;
    }

    const requestData = {
      formName: FORM_API_NAME,
      recordId: records[index].recordId,
      input: input
    };

    console.groupCollapsed("[SkillSetDirectory] update workflow request");
    console.log(requestData);
    console.groupEnd();

    const response = await ZOHO.People.API.updateFormData(requestData);

    console.groupCollapsed("[SkillSetDirectory] update workflow response");
    console.log(response);
    console.groupEnd();

    if (isThrottleResponse(response)) {
      throw response;
    }

    if (!isSuccessfulUpdateResponse(response)) {
      throw response;
    }
  }
}

function buildWorkflowInput(record, workflowChange) {
  const input = {};
  const completionKey = record && record.hasFormCompletionField
    ? record.formCompletionFieldKey
    : (state.formMeta.formCompletionFieldKey || "");
  const approvalKey = record && record.hasApprovalField
    ? record.approvalFieldKey
    : (state.formMeta.approvalFieldKey || "");

  if (completionKey && workflowChange.formCompletionStatus !== undefined) {
    input[completionKey] = workflowChange.formCompletionStatus;
  }

  if (approvalKey) {
    input[approvalKey] = workflowChange.approvalStatus;
  }

  return input;
}

function hasApprovalFieldConfigured(target) {
  const summary = target && target.summary ? target.summary : target;
  const records = summary && Array.isArray(summary.records) ? summary.records : [];

  if (state.formMeta && state.formMeta.approvalFieldKey) {
    return true;
  }

  return records.some(function (record) {
    return !!(record && record.hasApprovalField && record.approvalFieldKey);
  });
}

function buildApprovalFieldSetupMessage() {
  return "Add a picklist field named Approval Status to skillset_list with values Draft, Pending, Approved, and Rejected.";
}

function applyUiApprovalPreview(summary) {
  const nextSummary = summary && typeof summary === "object"
    ? Object.assign({}, summary)
    : summary;

  if (!nextSummary || nextSummary.approvalFieldKey) {
    return nextSummary;
  }

  const previewStatus = getUiApprovalPreviewStatus(nextSummary);
  if (!previewStatus) {
    return nextSummary;
  }

  nextSummary.approvalStatus = normalizeApprovalStatus(previewStatus, nextSummary.formCompletionStatus);
  return nextSummary;
}

function getUiApprovalPreviewStatus(target) {
  const key = buildUiApprovalPreviewKey(target);
  if (!key) {
    return "";
  }

  const previewMap = readUiApprovalPreviewMap();
  return normalizeSubmissionValue(previewMap[key]);
}

function applyUiApprovalPreviewStatus(target, status) {
  const key = buildUiApprovalPreviewKey(target);
  if (!key) {
    return;
  }

  const previewMap = readUiApprovalPreviewMap();
  previewMap[key] = status;
  writeUiApprovalPreviewMap(previewMap);
}

function buildUiApprovalPreviewKey(target) {
  const summary = target && target.summary ? target.summary : target;
  if (!summary || typeof summary !== "object") {
    return "";
  }

  return normalizeSubmissionValue(summary.employeeId || summary.key || summary.employeeKey || summary.name);
}

function readUiApprovalPreviewMap() {
  try {
    const raw = window.localStorage.getItem(UI_APPROVAL_PREVIEW_STORAGE_KEY);
    return raw ? (JSON.parse(raw) || {}) : {};
  } catch (error) {
    console.warn("[SkillSetDirectory] unable to read UI approval preview", error);
    return {};
  }
}

function writeUiApprovalPreviewMap(previewMap) {
  try {
    window.localStorage.setItem(UI_APPROVAL_PREVIEW_STORAGE_KEY, JSON.stringify(previewMap || {}));
  } catch (error) {
    console.warn("[SkillSetDirectory] unable to store UI approval preview", error);
  }
}

function buildSaveSuccessMessage(rankChanges, workflowChange, submitForApproval) {
  if (submitForApproval || (workflowChange && workflowChange.approvalStatus === APPROVAL_STATES.pending)) {
    return "Skill profile submitted for approval successfully. The employee can no longer edit this profile until it is reviewed.";
  }

  if (workflowChange && !rankChanges.length) {
    return "The skill profile workflow has been updated.";
  }

  if (rankChanges.length === 1) {
    return "Skill rank updated successfully.";
  }

  return "Skill ranks updated successfully.";
}

function updateCachedEmployeeWorkflowState(employeeKey, patch) {
  if (!employeeKey || !patch || !Array.isArray(state.employees)) {
    return;
  }

  const normalizedKey = normalizeKey(employeeKey);
  state.employees = state.employees.map(function (employee) {
    if (!employee) {
      return employee;
    }

    const currentKey = normalizeKey(employee.key || employee.employeeId || employee.name);
    if (currentKey !== normalizedKey) {
      return employee;
    }

    return Object.assign({}, employee, patch);
  });

  if (Array.isArray(state.filteredEmployees)) {
    state.filteredEmployees = state.filteredEmployees.map(function (employee) {
      if (!employee) {
        return employee;
      }

      const currentKey = normalizeKey(employee.key || employee.employeeId || employee.name);
      if (currentKey !== normalizedKey) {
        return employee;
      }

      return Object.assign({}, employee, patch);
    });
  }
}

function reloadEmployeeView(employeeKey, message, isError, refreshOptions) {
  if (refreshOptions && Array.isArray(refreshOptions.recordOverrides) && refreshOptions.recordOverrides.length) {
    state.records = mergeRecordOverrides(state.records, refreshOptions.recordOverrides);
    state.allSkillRecords = state.records.slice();
    state.employees = buildEmployeeDirectory(state.records);
    applyCachedProfilesToEmployees(state.employees);
    if (state.currentEmployee && state.currentEmployee.employeeKey === employeeKey) {
      state.currentEmployee.rowMessages = refreshOptions.rowMessages || {};
      state.currentEmployee.message = "";
      state.currentEmployee.messageError = false;
      state.currentEmployee.isSaving = false;
      state.currentEmployee.isEditing = false;
      state.currentEmployee.draftRanks = {};
      state.currentEmployee.draftNotes = {};
      state.currentEmployee.rowEditModes = {};
      state.currentEmployee.summary = buildEmployeeDirectoryFromProfiles([state.currentEmployee.summary], state.records)[0] || state.currentEmployee.summary;
      if (state.currentEmployee.summary && !state.currentEmployee.summary.key) {
        state.currentEmployee.summary.key = employeeKey;
      }
    }
    renderCurrentEmployee(employeeKey);

    if (refreshOptions.rowMessages && Object.keys(refreshOptions.rowMessages).length) {
      window.setTimeout(function () {
        if (!state.currentEmployee || state.currentEmployee.employeeKey !== employeeKey || !state.currentEmployee.rowMessages) {
          return;
        }

        var changed = false;
        Object.keys(refreshOptions.rowMessages).forEach(function (recordId) {
          if (Object.prototype.hasOwnProperty.call(state.currentEmployee.rowMessages, recordId)) {
            delete state.currentEmployee.rowMessages[recordId];
            changed = true;
          }
        });

        if (changed) {
          renderCurrentEmployee(employeeKey);
        }
      }, 1000);
    }
    return;
  }

  if (window && window.location && typeof window.location.replace === "function") {
    const url = new URL(window.location.href);
    url.searchParams.delete("tab");
    url.searchParams.set("employee", employeeKey);
    url.searchParams.set("_refresh", String(Date.now()));
    window.location.replace(url.toString());
    return;
  }

  state.currentEmployee = null;
  renderRoute();
}

function storePendingMessage(payload) {
  if (!payload) {
    state.pendingMessage = null;
  } else {
    state.pendingMessage = {
      employeeKey: payload.employeeKey,
      text: formatBannerMessage(payload.text, payload.error),
      error: !!payload.error
    };
  }

  try {
    if (!state.pendingMessage) {
      window.sessionStorage.removeItem(PENDING_MESSAGE_STORAGE_KEY);
      return;
    }

    window.sessionStorage.setItem(PENDING_MESSAGE_STORAGE_KEY, JSON.stringify(state.pendingMessage));
  } catch (error) {
    console.warn("[SkillSetDirectory] unable to persist pending message", error);
  }
}

function consumePendingMessage(employeeKey) {
  let payload = state.pendingMessage;

  if (!payload) {
    try {
      const raw = window.sessionStorage.getItem(PENDING_MESSAGE_STORAGE_KEY);
      payload = raw ? JSON.parse(raw) : null;
    } catch (error) {
      payload = null;
    }
  }

  if (!payload || payload.employeeKey !== employeeKey) {
    return null;
  }

  state.pendingMessage = null;

  try {
    window.sessionStorage.removeItem(PENDING_MESSAGE_STORAGE_KEY);
  } catch (error) {
    console.warn("[SkillSetDirectory] unable to clear pending message", error);
  }

  return payload;
}

function applyLocalMutationRefresh(options) {
  const refreshOptions = options || {};
  let nextRecords = state.records.slice();

  if (Array.isArray(refreshOptions.recordOverrides) && refreshOptions.recordOverrides.length) {
    nextRecords = mergeRecordOverrides(nextRecords, refreshOptions.recordOverrides);
  }

  if (refreshOptions.workflowPatch) {
    nextRecords = applyWorkflowPatchToRecords(nextRecords, refreshOptions.workflowPatch);
  }

  state.records = nextRecords.slice().sort(compareLoadedSkillRecords);
  state.employees = buildEmployeeDirectory(state.records);
  applyCachedProfilesToEmployees(state.employees);
  applyFilter(state.lastSearch, false);

  setContext(buildVisibleContextText());

  if (refreshOptions.employeeKey && refreshOptions.message) {
    state.pendingMessage = {
      employeeKey: refreshOptions.employeeKey,
      text: refreshOptions.message,
      error: false
    };
  } else {
    storePendingMessage(null);
  }

  if (refreshOptions.navigateToDirectory && window && window.history && window.location) {
    const url = new URL(window.location.href);
    url.searchParams.delete("employee");
    url.searchParams.delete("_refresh");
    window.history.replaceState({}, "", url.toString());
  }

  state.currentEmployee = null;
  renderRoute();
}

function applyCachedProfilesToEmployees(employees) {
  (employees || []).forEach(function (employee) {
    if (!employee || !employee.employeeId) {
      return;
    }

    const profile = state.employeeCache[employee.employeeId];
    if (profile) {
      applyEmployeeProfile(employee, profile);
    }
  });
}

async function sendApprovalNotification(summary) {
  const recipients = await resolveApprovalNotificationRecipients(summary);
  const notificationRequest = buildApprovalNotificationRequest(recipients, summary);

  if (!notificationRequest.targetEmail) {
    return {
      delivered: false,
      targetEmail: "",
      skipped: true
    };
  }

  const standaloneResult = await trySendApprovalNotificationFromWidget(notificationRequest);
  if (standaloneResult && standaloneResult.delivered) {
    return standaloneResult;
  }

  if (openApprovalMailDraft(notificationRequest)) {
    return {
      delivered: true,
      targetEmail: notificationRequest.targetEmail,
      skipped: false,
      opened: true
    };
  }

  console.warn("[SkillSetDirectory] approval notification draft could not be opened.");
  return {
    delivered: false,
    targetEmail: notificationRequest.targetEmail,
    skipped: true
  };
}

async function resolveApprovalNotificationRecipients(summary) {
  const employeeSummary = await resolveNotificationEmployeeSummary(summary);
  const reportingManagerEmail = normalizeSubmissionValue(
    employeeSummary && employeeSummary.reportingManagerEmail ? employeeSummary.reportingManagerEmail : ""
  );
  const superAdminEmail = await resolveSuperAdminEmail();
  const to = reportingManagerEmail ? [reportingManagerEmail] : [];
  const cc = superAdminEmail ? [superAdminEmail] : [];

  if (!to.length && cc.length) {
    to.push(cc.shift());
  }

  return {
    to: uniqueValues(to),
    cc: uniqueValues(cc.filter(function (email) {
      return to.indexOf(email) < 0;
    })),
    reportingManagerEmail: reportingManagerEmail,
    superAdminEmail: superAdminEmail
  };
}

function buildApprovalNotificationWarning(notification) {
  if (!notification || !notification.targetEmail) {
    return " Reporting manager or super admin email could not be resolved.";
  }

  if (notification.skipped) {
    return " Approval email could not be prepared automatically.";
  }

  return "";
}

function resolveApprovalNotificationFailureMessage(notification) {
  return buildApprovalNotificationWarning(notification).trim() || "Approval email could not be prepared.";
}

async function resolveNotificationEmployeeSummary(summary) {
  const nextSummary = summary || (state.currentEmployee ? state.currentEmployee.summary : null);
  if (!nextSummary) {
    return null;
  }

  if (!nextSummary.reportingManagerEmail && nextSummary.employeeId) {
    await enrichEmployeeSummary(nextSummary);
  }

  return nextSummary;
}

async function resolveSuperAdminEmail() {
  const configured = normalizeSubmissionValue(SUPER_ADMIN_EMAIL);
  if (configured) {
    return configured;
  }

  if (state.organizationContactEmail) {
    return normalizeSubmissionValue(state.organizationContactEmail);
  }

  state.organizationContactEmail = await fetchOrganizationContactEmail();
  return state.organizationContactEmail;
}

async function fetchOrganizationContactEmail() {
  const response = await invokePeopleApiRequest({
    url: buildPeopleOrganizationInfoUrl(),
    method: "GET",
    methodType: "GET"
  });
  const root = flattenSectionRecord(getDetailRoot(response && response.response && response.response.result ? response.response.result : response));
  const email = pickValueFromSources([root, response], ORGANIZATION_CONTACT_EMAIL_CANDIDATES);
  return normalizeSubmissionValue(email);
}

function buildApprovalNotificationRequest(recipients, summary) {
  const to = recipients && Array.isArray(recipients.to) ? uniqueValues(recipients.to.filter(Boolean)) : [];
  const cc = recipients && Array.isArray(recipients.cc) ? uniqueValues(recipients.cc.filter(Boolean)) : [];
  const subject = buildApprovalNotificationSubject(summary);
  const body = buildApprovalNotificationBody(summary);

  return {
    to: to,
    cc: cc,
    subject: subject,
    body: body,
    targetEmail: joinNotificationRecipients({ to: to, cc: cc }),
    reportingManagerEmail: recipients ? recipients.reportingManagerEmail : "",
    superAdminEmail: recipients ? recipients.superAdminEmail : ""
  };
}

async function trySendApprovalNotificationFromWidget(notificationRequest) {
  const functionName = normalizeSubmissionValue(APPROVAL_NOTIFICATION_FN_NAME);
  if (!functionName || !ZOHO || !ZOHO.People || !ZOHO.People.API || !ZOHO.People.API.invokeStandaloneFunction) {
    return null;
  }

  try {
    const detail = state.currentEmployee && state.currentEmployee.summary ? state.currentEmployee.summary : {};
    const response = await ZOHO.People.API.invokeStandaloneFunction({
      fnName: functionName,
      params: JSON.stringify({
        to: notificationRequest.to,
        cc: notificationRequest.cc,
        toEmails: notificationRequest.to.join(","),
        ccEmails: notificationRequest.cc.join(","),
        reportingManagerEmail: notificationRequest.reportingManagerEmail,
        superAdminEmail: notificationRequest.superAdminEmail,
        subject: notificationRequest.subject,
        body: notificationRequest.body,
        employeeId: normalizeValue(detail.employeeId),
        employeeName: normalizeValue(detail.name),
        department: normalizeValue(detail.department),
        designation: normalizeValue(detail.designation)
      })
    });

    if (!isSuccessfulStandaloneFunctionResponse(response)) {
      throw response;
    }

    return {
      delivered: true,
      targetEmail: notificationRequest.targetEmail,
      skipped: false,
      sent: true
    };
  } catch (error) {
    console.warn("[SkillSetDirectory] standalone approval notification failed; falling back to mail draft", error);
  }

  return null;
}

function openApprovalMailDraft(notificationRequest) {
  const mailtoUrl = buildApprovalMailToUrl(notificationRequest);
  if (!mailtoUrl) {
    return false;
  }

  try {
    const link = document.createElement("a");
    link.href = mailtoUrl;
    link.target = "_self";
    link.rel = "noopener";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch (error) {
    console.warn("[SkillSetDirectory] unable to open approval mail draft", error);
  }

  return false;
}

function buildApprovalMailToUrl(notificationRequest) {
  const to = notificationRequest && Array.isArray(notificationRequest.to) ? notificationRequest.to.filter(Boolean) : [];
  const cc = notificationRequest && Array.isArray(notificationRequest.cc) ? notificationRequest.cc.filter(Boolean) : [];
  if (!to.length) {
    return "";
  }

  const query = [
    "subject=" + encodeURIComponent(notificationRequest.subject || ""),
    "body=" + encodeURIComponent(notificationRequest.body || "")
  ];

  if (cc.length) {
    query.push("cc=" + encodeURIComponent(cc.join(",")));
  }

  return "mailto:" + to.join(",") + "?" + query.join("&");
}

function buildApprovalNotificationSubject(summary) {
  return "Skill approval request - " + (summary && summary.name ? summary.name : "Employee");
}

function buildApprovalNotificationBody(summary) {
  return [
    "Hello,",
    "",
    "A skill profile has been submitted for approval.",
    "",
    "Employee: " + normalizeValue(summary && summary.name),
    "Employee ID: " + normalizeValue(summary && summary.employeeId),
    "Department: " + normalizeValue(summary && summary.department),
    "Designation: " + normalizeValue(summary && summary.designation),
    "Reporting Manager: " + normalizeValue(summary && summary.reportingManager),
    "",
    "Please review the profile in SkillSet.",
    "",
    "Thanks."
  ].join("\n");
}

function joinNotificationRecipients(notificationRequest) {
  const to = notificationRequest && Array.isArray(notificationRequest.to) ? notificationRequest.to : [];
  const cc = notificationRequest && Array.isArray(notificationRequest.cc) ? notificationRequest.cc : [];
  return uniqueValues(to.concat(cc).filter(Boolean)).join(", ");
}

async function updateRankRecord(change) {
  const timestamp = formatUpgradeTimestamp(new Date());
  const payloadVariants = buildHistoryPayloadVariants(change, timestamp);
  if (!payloadVariants.length) {
    throw new Error("Unable to build Employee Records row payload for this skill. Rank field update is disabled for this flow.");
  }

  const historyUpdatedRecord = await appendRankHistoryRow(change, payloadVariants, timestamp);
  try {
    return await updateRankRecordBaseFields(change, null, { timestamp: timestamp, appendHistory: false });
  } catch (error) {
    // History save already succeeded; avoid false-negative full-save failure on delayed base-field visibility.
    if (isDeferredPostSaveVisibilityError(error)) {
      console.warn("[SkillSetDirectory] base field verification delayed after successful history update", error);
      return historyUpdatedRecord || buildLocalUpdatedRecord(change, { timestamp: timestamp, appendHistory: true });
    }

    // If notes/rank were already captured in history row, do not block the user with a hard failure.
    if (historyUpdatedRecord) {
      console.warn("[SkillSetDirectory] base field update failed after successful history update; continuing", error);
      return historyUpdatedRecord;
    }
    throw error;
  }
}

async function appendHistoryRowAlways(change, timestamp) {
  const writeConfig = resolveHistoryWriteConfig(change);
  if (!writeConfig.sectionKey || !writeConfig.employeeField || !writeConfig.rankField || !writeConfig.timeField) {
    throw new Error("History section/fields are not configured for this skill record.");
  }

  const rowData = {};
  rowData[writeConfig.employeeField] = normalizeSubmissionValue(change.employeeName || change.subjectEmployeeName);
  if (!/\.id$/i.test(String(writeConfig.employeeField)) && change.employeeId) {
    rowData[writeConfig.employeeField + ".ID"] = normalizeSubmissionValue(change.employeeId);
  }
  rowData[writeConfig.rankField] = normalizeSubmissionValue(change.rank);
  rowData[writeConfig.timeField] = timestamp;

  const requestKeys = buildHistorySectionRefs(change, writeConfig);
  let lastFailure = null;

  for (let index = 0; index < requestKeys.length; index += 1) {
    const sectionRef = requestKeys[index];
    const tabularData = {};
    tabularData[sectionRef] = { add: [rowData] };

    const requestData = {
      formName: FORM_API_NAME,
      recordId: change.recordId,
      tabularData: tabularData
    };

    console.groupCollapsed("[SkillSetDirectory] skill record update request");
    console.log(requestData);
    console.groupEnd();

    try {
      const response = await ZOHO.People.API.updateFormData(requestData);
      console.groupCollapsed("[SkillSetDirectory] skill record update response");
      console.log(response);
      console.groupEnd();
      if (isThrottleResponse(response)) {
        throw response;
      }
      if (!isSuccessfulUpdateResponse(response)) {
        lastFailure = response;
        continue;
      }
      try {
        return await verifyRankRecordUpdate(change, { expectHistory: true });
      } catch (verifyError) {
        lastFailure = verifyError;
        continue;
      }
    } catch (error) {
      console.groupCollapsed("[SkillSetDirectory] skill record update error");
      console.log(error);
      console.groupEnd();
      if (isThrottleResponse(error)) {
        throw error;
      }
      lastFailure = error;
    }
  }

  throw lastFailure || new Error("Unable to append employee history row for this skill record.");
}

function resolveHistoryWriteConfig(change) {
  const historyMeta = state.formMeta && state.formMeta.historySection ? state.formMeta.historySection : null;
  const fieldMap = change.historyFieldMap || resolveHistoryFieldMap(change.raw, historyMeta, change.historySectionKey);
  const metaFields = historyMeta && Array.isArray(historyMeta.fields) ? historyMeta.fields : [];

  const resolved = {
    sectionKey: normalizeSubmissionValue(change.historySectionKey || (historyMeta && historyMeta.key) || "Employee Records"),
    sectionId: normalizeSubmissionValue(historyMeta && historyMeta.sectionId ? String(historyMeta.sectionId) : ""),
    employeeField: normalizeSubmissionValue(fieldMap && fieldMap.employee) || resolveMetaHistoryField(metaFields, /employee/i) || "Employee",
    rankField: normalizeSubmissionValue(fieldMap && fieldMap.rank) || resolveMetaHistoryField(metaFields, /rank/i) || "Rank",
    timeField: normalizeSubmissionValue(fieldMap && fieldMap.time) || resolveMetaHistoryField(metaFields, /upgrade|time/i) || "UpgradeTime"
  };

  // Guard against accidentally writing to the main form rank field.
  const mainRankKey = normalizeSubmissionValue(state.formMeta && state.formMeta.rankFieldKey);
  if (mainRankKey && normalizeKey(resolved.rankField) === normalizeKey(mainRankKey)) {
    resolved.rankField = "Rank";
  }

  // Force expected table section name when detected section is missing/ambiguous.
  if (!resolved.sectionKey || normalizeKey(resolved.sectionKey) === "tabularsections") {
    resolved.sectionKey = "Employee Records";
  }

  return resolved;
}

function normalizeSectionApiName(value) {
  return String(value || "")
    .trim()
    .replace(/\s+/g, "_");
}

function buildHistorySectionRefs(change, writeConfig) {
  const refs = [];
  const raw = change && change.raw ? change.raw : {};
  const rawTabularSections = raw && raw.tabularSections && typeof raw.tabularSections === "object"
    ? Object.keys(raw.tabularSections)
    : [];
  const detectedSectionKey = detectHistorySectionKey(raw);
  const historyMeta = state.formMeta && state.formMeta.historySection ? state.formMeta.historySection : null;

  refs.push(writeConfig && writeConfig.sectionId ? String(writeConfig.sectionId) : "");
  refs.push(writeConfig && writeConfig.sectionKey ? String(writeConfig.sectionKey) : "");
  refs.push(writeConfig && writeConfig.sectionKey ? normalizeSectionApiName(writeConfig.sectionKey) : "");
  refs.push(historyMeta && historyMeta.sectionId ? String(historyMeta.sectionId) : "");
  refs.push(historyMeta && historyMeta.key ? String(historyMeta.key) : "");
  refs.push(historyMeta && historyMeta.key ? normalizeSectionApiName(historyMeta.key) : "");
  refs.push(change && change.historySectionKey ? String(change.historySectionKey) : "");
  refs.push(change && change.historySectionKey ? normalizeSectionApiName(change.historySectionKey) : "");
  refs.push(detectedSectionKey ? String(detectedSectionKey) : "");
  refs.push(detectedSectionKey ? normalizeSectionApiName(detectedSectionKey) : "");

  rawTabularSections.forEach(function (key) {
    refs.push(String(key));
    refs.push(normalizeSectionApiName(key));
  });

  // Keep room for all likely section variants; no tight cap here.
  return uniqueValues(refs.filter(Boolean));
}

function resolveMetaHistoryField(metaFields, pattern) {
  const list = Array.isArray(metaFields) ? metaFields : [];
  for (let index = 0; index < list.length; index += 1) {
    const key = list[index] && list[index].key ? String(list[index].key) : "";
    if (key && pattern.test(key)) {
      return key;
    }
  }
  return "";
}

async function appendRankHistoryRow(change, payloadVariants, timestamp) {
  let lastFailure = null;

  for (let index = 0; index < payloadVariants.length; index += 1) {
    const variant = payloadVariants[index];
    let mutationCommitted = false;
    const requestData = buildRankUpdateRequest(change, variant);

    console.groupCollapsed("[SkillSetDirectory] update history request");
    console.log(Object.assign({ variant: variant.label }, requestData));
    console.groupEnd();

    try {
      const response = await invokePeopleUpdateRecord(buildHistoryConnectionParams(change, variant));

      console.groupCollapsed("[SkillSetDirectory] update history response");
      console.log(Object.assign({ variant: variant.label }, { response: response }));
      console.groupEnd();

      if (isThrottleResponse(response)) {
        throw response;
      }

      if (!isSuccessfulUpdateResponse(response)) {
        lastFailure = response;
        continue;
      }

      mutationCommitted = true;
      state.historyUpdateStrategy = {
        sectionRef: variant.sectionRef,
        employeeFieldKey: variant.employeeFieldKey,
        employeeValueMode: variant.employeeValueMode,
        shape: variant.shape,
        stringify: variant.stringify
      };

      // Response is successful; reflect the row append immediately in local state.
      return buildLocalUpdatedRecord(change, {
        timestamp: timestamp,
        appendHistory: true,
        employeeFieldKey: variant.employeeFieldKey,
        employeeValueMode: variant.employeeValueMode
      });
    } catch (error) {
      if (isThrottleResponse(error)) {
        throw error;
      }

      if (mutationCommitted) {
        if (isDeferredPostSaveVisibilityError(error)) {
          console.warn("[SkillSetDirectory] treating delayed history visibility as success", error);
          return buildLocalUpdatedRecord(change, {
            timestamp: timestamp,
            appendHistory: true,
            employeeFieldKey: variant.employeeFieldKey,
            employeeValueMode: variant.employeeValueMode
          });
        }

        lastFailure = error;
        break;
      }

      lastFailure = error;
    }
  }

  throw lastFailure || new Error("Unable to append the Employee Records history row for this skill.");
}

async function updateRankRecordBaseFields(change, priorFailure, options) {
  const updateOptions = options || {};
  const requestData = {
    formName: FORM_API_NAME,
    recordId: change.recordId,
    input: buildRankInput(change)
  };

  if (!Object.keys(requestData.input).length) {
    throw priorFailure || new Error("Skill rank field metadata is unavailable for this skill record.");
  }

  const response = await ZOHO.People.API.updateFormData(requestData);

  if (isThrottleResponse(response)) {
    throw response;
  }

  if (!isSuccessfulUpdateResponse(response)) {
    throw priorFailure || response;
  }

  try {
    return await verifyRankRecordUpdate(change, { expectHistory: false });
  } catch (error) {
    if (isThrottleResponse(error)) {
      throw error;
    }

    if (isDeferredPostSaveVisibilityError(error)) {
      console.warn("[SkillSetDirectory] treating delayed rank visibility as success", error);
      return buildLocalUpdatedRecord(change, {
        timestamp: updateOptions.timestamp || formatUpgradeTimestamp(new Date()),
        appendHistory: !!updateOptions.appendHistory
      });
    }

    throw error;
  }
}

function buildRankInput(change) {
  const input = {};
  const rankFieldKey = change && change.rankFieldKey
    ? change.rankFieldKey
    : state.formMeta.rankFieldKey;

  if (rankFieldKey) {
    input[rankFieldKey] = change.rank;
  }
  if (change && change.notesFieldKey) {
    input[change.notesFieldKey] = normalizeSubmissionValue(change.notes || "");
  }

  return input;
}

function buildHistoryPayloadVariants(change, timestamp) {
  const historySection = state.formMeta.historySection || null;
  const sectionKey = change.historySectionKey || (historySection && historySection.key) || HISTORY_SECTION_CANDIDATES[0];
  const fieldMap = change.historyFieldMap || resolveHistoryFieldMap(change.raw, state.formMeta.historySection, sectionKey);
  const metaEmployeeKey = resolveHistoryMetaFieldByLabel(historySection, /employee/i);
  const metaRankKey = resolveHistoryMetaFieldByLabel(historySection, /rank/i);
  const metaTimeKey = resolveHistoryMetaFieldByLabel(historySection, /(upgrade|time|date)/i);
  const metaUpdatedByKey = resolveHistoryMetaFieldByLabel(historySection, /(updated.?by|modified.?by|updater)/i);
  const metaNotesKey = resolveHistoryMetaFieldByLabel(historySection, /notes?/i);
  const sectionRefs = prioritizeSectionRefs(uniqueValues([
    historySection && historySection.sectionId ? String(historySection.sectionId) : "",
    resolveSectionId(change.raw && change.raw.tabularSectionsMeta ? change.raw.tabularSectionsMeta : null),
    sectionKey,
    historySection && historySection.key ? historySection.key : ""
  ].filter(Boolean)));
  const employeeFieldKey = normalizeSubmissionValue(metaEmployeeKey || (fieldMap && fieldMap.employee) || "");
  const rankFieldKey = normalizeSubmissionValue(metaRankKey || (fieldMap && fieldMap.rank) || "");
  const timeFieldKey = normalizeSubmissionValue(metaTimeKey || (fieldMap && fieldMap.time) || "");
  const updatedByFieldKey = normalizeSubmissionValue(metaUpdatedByKey || (fieldMap && fieldMap.updatedBy) || "");
  const notesFieldKey = normalizeSubmissionValue(metaNotesKey || (fieldMap && fieldMap.notes) || "");

  if (!sectionRefs.length || !employeeFieldKey || !rankFieldKey || !timeFieldKey) {
    return [];
  }

  const sectionRef = sectionRefs[0];
  const rowData = {};
  applyLookupIdValue(rowData, employeeFieldKey, change && (change.lookupEmployeeId || change.employeeId), "Employee lookup requires employee ID.");
  if (updatedByFieldKey) {
    applyLookupIdValue(rowData, updatedByFieldKey, change && change.updatedByEmployeeId, "Updated By lookup requires current user employee ID.");
  }
  rowData[rankFieldKey] = change.rank;
  rowData[timeFieldKey] = timestamp;
  if (notesFieldKey) {
    rowData[notesFieldKey] = normalizeSubmissionValue(change && change.notes ? change.notes : "");
  }

  const payload = {};
  payload[sectionRef] = { add: [rowData] };

  return [{
    label: "section=" + sectionRef + ", employeeField=" + employeeFieldKey + ", updatedByField=" + (updatedByFieldKey || "-") + ", rankField=" + rankFieldKey + ", timeField=" + timeFieldKey + ", notesField=" + (notesFieldKey || "-") + ", shape=add-array, payload=object",
    payload: payload,
    stringify: false,
    sectionRef: sectionRef,
    employeeFieldKey: employeeFieldKey,
    employeeValueMode: "id",
    shape: "add-array"
  }];
}

function applyLookupIdValue(targetRow, fieldKeyInput, idValue, missingMessage) {
  const fieldKey = String(fieldKeyInput || "").trim();
  const lookupId = normalizeSubmissionValue(idValue);

  if (!fieldKey) {
    return;
  }

  if (!lookupId) {
    throw new Error(missingMessage || "Lookup value is required.");
  }

  targetRow[fieldKey] = lookupId;
}

function resolveHistoryMetaFieldByLabel(historySection, matcher) {
  const fields = historySection && Array.isArray(historySection.fields) ? historySection.fields : [];
  for (let index = 0; index < fields.length; index += 1) {
    const field = fields[index] || {};
    const key = normalizeSubmissionValue(field.key);
    const label = normalizeSubmissionValue(field.label);
    if (!key) {
      continue;
    }
    if (matcher.test(label) || matcher.test(key)) {
      return key;
    }
  }
  return "";
}

function buildHistoryEmployeeFieldVariants(employeeFieldKey) {
  const fieldKey = String(employeeFieldKey || "").trim();
  if (!fieldKey) {
    return [];
  }

  const baseKey = fieldKey.replace(/\.id$/i, "");
  const directIdKey = /\.id$/i.test(fieldKey) ? fieldKey : (fieldKey + ".ID");
  return uniqueValues([baseKey, fieldKey, directIdKey]);
}

function buildHistoryEmployeeValueVariants(change) {
  return uniqueValues([
    change.employeeId ? "id" : "",
    change.employeeName ? "name" : ""
  ].filter(Boolean));
}

function buildHistoryStrategies(sectionRefs, employeeFieldVariants, employeeValueVariants) {
  const strategies = [];
  const sectionOrder = prioritizeSectionRefs(sectionRefs);
  const fieldOrder = prioritizeEmployeeFieldVariants(employeeFieldVariants);
  const hasNameValue = employeeValueVariants.indexOf("name") >= 0;
  const hasIdValue = employeeValueVariants.indexOf("id") >= 0;
  const primarySectionRef = sectionOrder[0] || "";
  const secondarySectionRef = sectionOrder[1] || "";
  const primaryFieldKey = fieldOrder[0] || "";
  const secondaryFieldKey = fieldOrder[1] || "";

  if (state.historyUpdateStrategy) {
    strategies.push(state.historyUpdateStrategy);
  }

  if (primarySectionRef && primaryFieldKey && hasIdValue) {
    strategies.push({
      sectionRef: primarySectionRef,
      employeeFieldKey: primaryFieldKey,
      employeeValueMode: "id",
      shape: "add-array",
      stringify: true
    });
  }

  if (primarySectionRef && primaryFieldKey && hasNameValue && !/\.id$/i.test(String(primaryFieldKey))) {
    strategies.push({
      sectionRef: primarySectionRef,
      employeeFieldKey: primaryFieldKey,
      employeeValueMode: "name",
      shape: "add-array",
      stringify: true
    });
  }

  if (primarySectionRef && secondaryFieldKey && hasIdValue) {
    strategies.push({
      sectionRef: primarySectionRef,
      employeeFieldKey: secondaryFieldKey,
      employeeValueMode: "id",
      shape: "add-array",
      stringify: true
    });
  }

  if (secondarySectionRef && primaryFieldKey && hasIdValue) {
    strategies.push({
      sectionRef: secondarySectionRef,
      employeeFieldKey: primaryFieldKey,
      employeeValueMode: "id",
      shape: "add-array",
      stringify: true
    });
  }

  if (primarySectionRef && primaryFieldKey) {
    strategies.push({
      sectionRef: primarySectionRef,
      employeeFieldKey: primaryFieldKey,
      employeeValueMode: hasIdValue ? "id" : "name",
      shape: "add-object",
      stringify: true
    });
  }

  return uniqueStrategies(strategies).slice(0, 5);
}

function prioritizeSectionRefs(sectionRefs) {
  const numeric = sectionRefs.filter(function (item) {
    return /^\d+$/.test(String(item));
  });
  const named = sectionRefs.filter(function (item) {
    return !/^\d+$/.test(String(item));
  });
  if (numeric.length) {
    return uniqueValues(numeric.concat(named.slice(0, 1)));
  }
  return uniqueValues(named);
}

function prioritizeEmployeeFieldVariants(employeeFieldVariants) {
  const idFields = employeeFieldVariants.filter(function (item) {
    return /\.id$/i.test(String(item));
  });
  const nameFields = employeeFieldVariants.filter(function (item) {
    return !/\.id$/i.test(String(item));
  });
  return uniqueValues(nameFields.concat(idFields));
}

function prioritizeEmployeeValueVariants(employeeValueVariants) {
  const preferred = [];

  if (employeeValueVariants.indexOf("id") >= 0) {
    preferred.push("id");
  }

  if (employeeValueVariants.indexOf("name") >= 0) {
    preferred.push("name");
  }

  return uniqueValues(preferred.concat(employeeValueVariants));
}

function uniqueStrategies(strategies) {
  const seen = {};
  return strategies.filter(function (strategy) {
    if (!strategy || !strategy.sectionRef || !strategy.employeeFieldKey || !strategy.employeeValueMode) {
      return false;
    }

    const key = [
      strategy.sectionRef,
      strategy.employeeFieldKey,
      strategy.employeeValueMode,
      strategy.shape,
      strategy.stringify ? "string" : "object"
    ].join("|");

    if (seen[key]) {
      return false;
    }

    seen[key] = true;
    return true;
  });
}

function resolveHistoryEmployeeValue(mode, change) {
  if (mode === "id") {
    return normalizeSubmissionValue(change.employeeId);
  }

  return normalizeSubmissionValue(change.employeeName);
}

function buildRankUpdateRequest(change, variant) {
  return {
    formName: FORM_API_NAME,
    recordId: change.recordId,
    input: {},
    tabularData: variant.stringify ? JSON.stringify(variant.payload) : variant.payload
  };
}

function buildHistoryConnectionParams(change, variant) {
  return {
    recordId: String(change.recordId),
    inputData: "{}",
    tabularData: JSON.stringify(variant.payload)
  };
}

async function invokePeopleUpdateRecord(apiParams) {
  if (!ZOHO || !ZOHO.People || !ZOHO.People.API || !ZOHO.People.API.invokeUrl) {
    throw new Error("Zoho People connection API is unavailable in this widget context.");
  }

  const requestVariants = buildPeopleInvokeRequestVariants(apiParams);
  let lastFailure = null;

  for (let index = 0; index < requestVariants.length; index += 1) {
    try {
      const response = normalizeInvokeUrlResponse(await ZOHO.People.API.invokeUrl(requestVariants[index]));

      if (isThrottleResponse(response)) {
        throw response;
      }

      if (isSuccessfulUpdateResponse(response)) {
        return response;
      }

      lastFailure = response;
    } catch (error) {
      if (isThrottleResponse(error)) {
        throw error;
      }

      lastFailure = normalizeInvokeUrlResponse(error);
    }
  }

  throw lastFailure || new Error("Unable to update the Zoho People skill record.");
}

async function invokePeopleInsertRecord(apiParams) {
  if (!ZOHO || !ZOHO.People || !ZOHO.People.API || !ZOHO.People.API.invokeUrl) {
    throw new Error("Zoho People connection API is unavailable in this widget context.");
  }

  const requestVariants = buildPeopleInsertRequestVariants(apiParams);
  let lastFailure = null;

  for (let index = 0; index < requestVariants.length; index += 1) {
    try {
      const response = normalizeInvokeUrlResponse(await ZOHO.People.API.invokeUrl(requestVariants[index]));
      if (isThrottleResponse(response)) {
        throw response;
      }
      if (isSuccessfulUpdateResponse(response)) {
        return response;
      }
      lastFailure = response;
    } catch (error) {
      if (isThrottleResponse(error)) {
        throw error;
      }
      lastFailure = normalizeInvokeUrlResponse(error);
    }
  }

  throw lastFailure || new Error("Unable to create the Zoho People skill record.");
}

async function invokePeopleApiRequest(requestData) {
  if (!ZOHO || !ZOHO.People || !ZOHO.People.API || !ZOHO.People.API.invokeUrl) {
    throw new Error("Zoho People connection API is unavailable in this widget context.");
  }

  const response = await ZOHO.People.API.invokeUrl(Object.assign({
    connectiondetails: buildConnectionDetailsValue()
  }, requestData || {}));
  const normalizedResponse = normalizeInvokeUrlResponse(response);

  if (isThrottleResponse(normalizedResponse)) {
    throw normalizedResponse;
  }

  const errorStatus = normalizeKey(pickValueFromSources([normalizedResponse], [
    "status",
    "code",
    "response.status",
    "response.code",
    "error.code"
  ]));

  if (errorStatus === "error" || errorStatus === "403" || errorStatus === "nopermission") {
    throw normalizedResponse;
  }

  return normalizedResponse;
}

function buildPeopleInvokeRequestVariants(apiParams) {
  const connectionName = String(buildConnectionDetailsValue() || "").trim();
  const connectionValues = uniqueValues([
    connectionName
  ].filter(Boolean));
  const urls = buildPeopleUpdateRecordUrls();

  return urls.reduce(function (requests, url) {
    connectionValues.forEach(function (connectiondetails) {
      requests.push({
        url: url,
        connectiondetails: connectiondetails,
        method: "POST",
        methodType: "POST",
        apiParams: apiParams,
        params: apiParams,
        extraParam: {
          "Content-Type": "application/x-www-form-urlencoded"
        }
      });
    });
    return requests;
  }, []);
}

function buildPeopleInsertRequestVariants(apiParams) {
  const connectionName = String(buildConnectionDetailsValue() || "").trim();
  const connectionValues = uniqueValues([
    connectionName
  ].filter(Boolean));
  const urls = buildPeopleInsertRecordUrls();

  return urls.reduce(function (requests, url) {
    connectionValues.forEach(function (connectiondetails) {
      requests.push({
        url: url,
        connectiondetails: connectiondetails,
        method: "POST",
        methodType: "POST",
        apiParams: apiParams,
        params: apiParams,
        extraParam: {
          "Content-Type": "application/x-www-form-urlencoded"
        }
      });
    });
    return requests;
  }, []);
}

function resolveInsertedRecordId(response) {
  const value = pickValueFromSources([response], [
    "recordId",
    "recordid",
    "id",
    "pkId",
    "response.result.pkId",
    "response.result.id",
    "response.result.recordId",
    "response.pkId",
    "response.id",
    "result.pkId",
    "result.id",
    "result.recordId",
    "data.pkId",
    "data.id",
    "data.recordId"
  ]);

  return normalizeSubmissionValue(value);
}

function buildLocalUpdatedRecord(change, options) {
  const localOptions = options || {};
  const next = cloneSkillRecord(change.raw);
  const timestamp = localOptions.timestamp || formatUpgradeTimestamp(new Date());
  const rankFieldKey = change.rankFieldKey || state.formMeta.rankFieldKey || DEFAULT_RANK_FIELD_KEY;

  next.Zoho_ID = String(change.recordId);
  if (rankFieldKey) {
    next[rankFieldKey] = change.rank;
  }
  next.notes = normalizeSubmissionValue(change && change.notes ? change.notes : next.notes || "");
  next.ModifiedTime = timestamp;

  if (localOptions.appendHistory) {
    const historySectionKey = change.historySectionKey ||
      detectHistorySectionKey(next) ||
      (state.formMeta.historySection && state.formMeta.historySection.key) ||
      HISTORY_SECTION_CANDIDATES[0];
    const historyFieldMap = change.historyFieldMap || resolveHistoryFieldMap(next, state.formMeta.historySection, historySectionKey);

    if (!next.tabularSections || typeof next.tabularSections !== "object") {
      next.tabularSections = {};
    }

    const rows = Array.isArray(next.tabularSections[historySectionKey])
      ? next.tabularSections[historySectionKey].map(function (row) {
          return Object.assign({}, row);
        })
      : [];

    rows.push(buildLocalHistoryRow(change, historyFieldMap, timestamp, localOptions));
    next.tabularSections[historySectionKey] = rows;
  }

  return next;
}

function buildLocalHistoryRow(change, fieldMap, timestamp, options) {
  const localOptions = options || {};
  const employeeFieldKey = localOptions.employeeFieldKey || (fieldMap && fieldMap.employee) || HISTORY_EMPLOYEE_FIELD_CANDIDATES[0];
  const employeeValueMode = localOptions.employeeValueMode || "name";
  const rankFieldKey = fieldMap && fieldMap.rank ? fieldMap.rank : HISTORY_RANK_FIELD_CANDIDATES[0];
  const timeFieldKey = fieldMap && fieldMap.time ? fieldMap.time : HISTORY_TIME_FIELD_CANDIDATES[0];
  const notesFieldKey = fieldMap && fieldMap.notes ? fieldMap.notes : "";
  const row = {
    "tabular.ROWID": "local-" + change.recordId + "-" + Date.now()
  };

  if (employeeFieldKey) {
    row[employeeFieldKey] = employeeValueMode === "id" && change.employeeId
      ? normalizeSubmissionValue(change.employeeId)
      : normalizeSubmissionValue(change.employeeName || change.subjectEmployeeName);

    if (!/\.id$/i.test(String(employeeFieldKey)) && change.employeeId) {
      row[employeeFieldKey + ".ID"] = normalizeSubmissionValue(change.employeeId);
    }
  }

  if (rankFieldKey) {
    row[rankFieldKey] = change.rank;
  }

  if (timeFieldKey) {
    row[timeFieldKey] = timestamp;
  }
  if (notesFieldKey) {
    row[notesFieldKey] = normalizeSubmissionValue(change && change.notes ? change.notes : "");
  }

  return row;
}

function cloneSkillRecord(record) {
  const source = record && typeof record === "object" ? record : {};
  const cloned = Object.assign({}, source);

  if (source.tabularSections && typeof source.tabularSections === "object") {
    cloned.tabularSections = {};
    Object.keys(source.tabularSections).forEach(function (key) {
      const value = source.tabularSections[key];
      cloned.tabularSections[key] = Array.isArray(value)
        ? value.map(function (row) {
            return Object.assign({}, row);
          })
        : value;
    });
  }

  return cloned;
}

function buildPeopleUpdateRecordUrl() {
  return detectPeopleBaseUrl() + "/api/forms/json/" + FORM_API_NAME + "/updateRecord";
}

function buildPeopleUpdateRecordUrls() {
  return [buildPeopleUpdateRecordUrl()];
}

function buildPeopleInsertRecordUrl() {
  return detectPeopleBaseUrl() + "/api/forms/json/" + FORM_API_NAME + "/insertRecord";
}

function buildPeopleInsertRecordUrls() {
  return [buildPeopleInsertRecordUrl()];
}

function buildPeopleOrganizationInfoUrl() {
  return detectPeopleBaseUrl() + "/api/v3/organization";
}

function detectPeopleBaseUrl() {
  const sources = [document.referrer, window.location.href];

  for (let index = 0; index < sources.length; index += 1) {
    const source = sources[index];
    if (!source) {
      continue;
    }

    const match = String(source).match(/https:\/\/people\.zoho\.[a-z.]+/i);
    if (match && match[0]) {
      return match[0];
    }
  }

  return "https://people.zohocloud.ca";
}

function buildConnectionDetailsValue() {
  return PEOPLE_API_CONNECTION_NAME;
}

function normalizeInvokeUrlResponse(response) {
  if (response === null || response === undefined) {
    return {};
  }

  if (typeof response === "string") {
    try {
      return JSON.parse(response);
    } catch (error) {
      return { response: response };
    }
  }

  if (typeof response === "object") {
    const nestedText = pickDisplayValue(response, ["content", "response", "data", "body"]);
    if (nestedText && typeof nestedText === "string" && nestedText.trim().charAt(0) === "{") {
      try {
        return JSON.parse(nestedText);
      } catch (error) {
        return response;
      }
    }
  }

  return response;
}

function isDeferredPostSaveVisibilityError(error) {
  const normalized = normalizeKey(resolveErrorMessage(error));

  return normalized.indexOf("zohoreportedsuccess") === 0 && (
    normalized.indexOf("notvisibleonthisskillyet") >= 0 ||
    normalized.indexOf("notvisibleonthisskillrecordyet") >= 0 ||
    normalized.indexOf("stillshowsanolderrowforthisemployee") >= 0 ||
    normalized.indexOf("updatedskillrecordcouldnotbeverified") >= 0
  );
}

async function verifyRankRecordUpdate(change, options) {
  const verifyOptions = options || {};
  const retryDelays = verifyOptions.expectHistory === false
    ? [0, 750, 1500]
    : [0, 1000, 2000, 3500, 5000];
  let lastError = null;

  for (let index = 0; index < retryDelays.length; index += 1) {
    if (retryDelays[index] > 0) {
      await waitForVerificationRetry(retryDelays[index]);
    }

    try {
      return await verifyRankRecordUpdateOnce(change, verifyOptions);
    } catch (error) {
      if (isThrottleResponse(error)) {
        throw error;
      }

      lastError = error;
    }
  }

  throw lastError || new Error("Zoho reported success, but the updated skill record could not be verified.");
}

async function verifyRankRecordUpdateOnce(change, verifyOptions) {
  const refreshedRecord = await fetchRecordWithSections(change.recordId);
  const normalizedRecord = normalizeSkillRecords([refreshedRecord])[0];
  if (!normalizedRecord) {
    throw new Error("Zoho reported success, but the refreshed skill row could not be loaded.");
  }

  const expectedRank = normalizeSubmissionValue(change.rank);
  const refreshedVisibleRank = normalizeSubmissionValue(normalizedRecord.rank);
  const refreshedBaseRank = normalizeSubmissionValue(
    pickDisplayValue(refreshedRecord, [
      change.rankFieldKey || normalizedRecord.rankFieldKey || state.formMeta.rankFieldKey || DEFAULT_RANK_FIELD_KEY
    ].concat(RANK_FIELD_CANDIDATES))
  );

  if (verifyOptions.expectHistory === false) {
    if (refreshedVisibleRank === expectedRank || refreshedBaseRank === expectedRank) {
      return refreshedRecord;
    }

    throw new Error("Zoho reported success, but the updated rank is not visible on this skill record yet.");
  }

  const historySectionKey = detectHistorySectionKey(refreshedRecord) || change.historySectionKey;
  const historyFieldMap = resolveHistoryFieldMap(refreshedRecord, state.formMeta.historySection, historySectionKey);
  const historyRows = getHistorySectionRows(refreshedRecord, historySectionKey);
  const historyEntries = buildRankHistoryEntries(historyRows, historyFieldMap, {
    employeeName: change.subjectEmployeeName || change.employeeName,
    skill: change.skill || "",
    skillCategory: pickDisplayValue(change.raw, SKILL_CATEGORY_CANDIDATES) || "",
    skillType: pickDisplayValue(change.raw, SKILL_TYPE_CANDIDATES) || "",
    skillRankType: pickDisplayValue(change.raw, SKILL_RANK_TYPE_CANDIDATES) || "",
    recordId: change.recordId,
    department: change.department || "",
    designation: change.designation || ""
  });
  const latestHistoryEntry = historyEntries.length ? historyEntries[0] : null;
  const refreshedRank = normalizeSubmissionValue(latestHistoryEntry ? latestHistoryEntry.rank : "");
  const refreshedTime = latestHistoryEntry ? latestHistoryEntry.updatedStamp : 0;

  if (refreshedRank !== expectedRank) {
    if (refreshedBaseRank === expectedRank) {
      throw new Error("Zoho reported success, but the Employee Records row is not visible on this skill yet.");
    }

    throw new Error("Zoho reported success, but the updated rank is not visible on this skill record yet.");
  }

  if (change.verificationStartedAt && refreshedTime && refreshedTime < change.verificationStartedAt - 60000) {
    throw new Error("Zoho reported success, but the Employee Records table still shows an older row for this employee.");
  }

  return refreshedRecord;
}

function waitForVerificationRetry(delayMs) {
  return new Promise(function (resolve) {
    window.setTimeout(resolve, delayMs);
  });
}

async function fetchRecordWithSections(recordId) {
  let response = null;

  if (ZOHO.People.API.getFormDatabySection) {
    response = await ZOHO.People.API.getFormDatabySection({
      formName: FORM_API_NAME,
      recordId: recordId
    });
  } else {
    response = await ZOHO.People.API.getFormRecord({
      formName: FORM_API_NAME,
      recordId: recordId
    });
  }

  const record = normalizeSectionWiseRecord(response);
  if (record && typeof record === "object" && recordId) {
    record.Zoho_ID = String(recordId);
  }

  return record;
}

function normalizeSectionWiseRecord(payload) {
  const result = {};
  const root = payload && payload.response && payload.response.result ? payload.response.result : payload;

  if (Array.isArray(root)) {
    root.forEach(function (entry) {
      mergeSectionEntry(result, entry);
    });
    return result;
  }

  mergeSectionEntry(result, root);
  return result;
}

function waitMs(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, Math.max(0, Number(ms) || 0));
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-notes-record-id]"), function (input) {
    input.addEventListener("input", function (event) {
      detail.draftNotes[event.target.getAttribute("data-notes-record-id")] = event.target.value;
    });
    input.addEventListener("change", function (event) {
      detail.draftNotes[event.target.getAttribute("data-notes-record-id")] = event.target.value;
    });
  });

  var departmentSelect = document.getElementById("matrixDepartmentFilter");
  var losSelect = document.getElementById("matrixLineOfServiceFilter");
  if (departmentSelect && losSelect) {
    var departmentValues = uniqueValues(
      getAccessibleEmployees().map(function (employee) {
        return normalizeValue(employee && employee.department);
      }).concat((accessible || []).map(function (record) {
        return normalizeValue(record && record.department);
      })).filter(function (value) {
        return value && value !== "-";
      }).sort(function (left, right) {
        return left.localeCompare(right);
      })
    );
    var losValues = uniqueValues(getAccessibleEmployees().map(function (employee) {
      return normalizeValue(employee && employee.lineOfService);
    }).filter(function (value) {
      return value && value !== "-";
    }).sort(function (left, right) {
      return left.localeCompare(right);
    }));

    departmentSelect.innerHTML = ['<option value="">All Departments</option>'].concat(departmentValues.map(function (value) {
      return '<option value="' + escapeHtml(value) + '">' + escapeHtml(value) + '</option>';
    })).join("");
    departmentSelect.value = state.matrixFilters.department || "";

    losSelect.innerHTML = ['<option value="">All Line of Service</option>'].concat(losValues.map(function (value) {
      return '<option value="' + escapeHtml(value) + '">' + escapeHtml(value) + '</option>';
    })).join("");
    losSelect.value = state.matrixFilters.lineOfService || "";
  }
}

function mergeSectionEntry(target, entry) {
  if (!entry || typeof entry !== "object") {
    return;
  }

  Object.keys(entry).forEach(function (key) {
    const value = entry[key];
    if (key === "tabularSections" && value && typeof value === "object") {
      if (!target.tabularSections) {
        target.tabularSections = {};
      }

      Object.keys(value).forEach(function (sectionKey) {
        target.tabularSections[sectionKey] = value[sectionKey];
      });
      return;
    }

    if (value && typeof value === "object" && !Array.isArray(value)) {
      Object.keys(value).forEach(function (innerKey) {
        if (target[innerKey] === undefined) {
          target[innerKey] = value[innerKey];
        }
      });
      return;
    }

    if (target[key] === undefined) {
      target[key] = value;
    }
  });
}

function isSuccessfulUpdateResponse(response) {
  const normalizedPayload = normalizeInvokeUrlResponse(response);
  const sources = uniqueObjects([response, normalizedPayload]);
  const responseText = pickValueFromSources(sources, [
    "content",
    "response",
    "response.message",
    "response.result.message",
    "message",
    "data",
    "body"
  ]);

  if (typeof responseText === "string") {
    const normalizedResponse = normalizeKey(responseText);
    if (normalizedResponse.indexOf("dataupdatedsuccessfully") >= 0 ||
      normalizedResponse.indexOf("successfullyupdated") >= 0 ||
      normalizedResponse.indexOf("success") >= 0) {
      return true;
    }

    if (normalizedResponse.indexOf("error") >= 0 || normalizedResponse.indexOf("failed") >= 0) {
      return false;
    }
  }

  const statusValue = pickValueFromSources(sources, ["response.status", "status"]);
  if (String(statusValue) === "0") {
    return true;
  }

  if (String(statusValue) === "1") {
    return false;
  }

  const successMessage = normalizeKey(pickValueFromSources(sources, [
    "response",
    "response.result.message",
    "response.message",
    "message"
  ]));

  if (successMessage.indexOf("successfullyupdated") >= 0 || successMessage.indexOf("dataupdatedsuccessfully") >= 0) {
    return true;
  }

  if (successMessage.indexOf("erroroccurred") >= 0) {
    return false;
  }

  return !!pickValueFromSources(sources, ["response.result.pkId", "response.result.pkid", "pkId", "pkid"]);
}

function uniqueObjects(values) {
  const list = [];
  const seen = [];
  (values || []).forEach(function (value) {
    if (!value || typeof value !== "object") {
      return;
    }
    if (seen.indexOf(value) >= 0) {
      return;
    }
    seen.push(value);
    list.push(value);
  });
  return list;
}

function isSuccessfulStandaloneFunctionResponse(response) {
  if (typeof response === "string") {
    return normalizeKey(response).indexOf("success") >= 0;
  }

  const status = normalizeKey(pickValueFromSources([response], [
    "Status",
    "status",
    "response.status",
    "response.message",
    "message"
  ]));

  return status.indexOf("success") >= 0;
}

function isThrottleResponse(response) {
  const code = normalizeKey(pickValueFromSources([response], [
    "response.code",
    "code",
    "response.error.code",
    "error.code"
  ]));
  const message = normalizeKey(pickValueFromSources([response], [
    "response",
    "response.message",
    "message",
    "error",
    "error.message"
  ]));

  return code.indexOf("urlrollingthrottleslimitexceeded") >= 0 ||
    message.indexOf("urlrollingthrottleslimitexceeded") >= 0 ||
    message.indexOf("thresholdlimitexceeded") >= 0 ||
    message.indexOf("accessblockedsincethresholdlimitexceeded") >= 0;
}

function navigateToEmployee(employeeKey) {
  const url = new URL(window.location.href);
  url.searchParams.delete("tab");
  url.searchParams.set("employee", employeeKey);
  window.history.pushState({}, "", url.toString());
  renderRoute();
}

async function navigateToDirectory() {
  const url = new URL(window.location.href);
  url.searchParams.delete("tab");
  url.searchParams.delete("employee");
  window.history.pushState({}, "", url.toString());

  state.currentEmployee = null;
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.value = "";
  }
  state.lastSearch = "";
  state.filteredEmployees = state.employees.slice();

  if (typeof loadEmployeeDirectoryOnly === "function") {
    try {
      await loadEmployeeDirectoryOnly();
    } catch (error) {
      console.warn("[SkillSetDirectory] unable to refresh employee directory on back navigation", error);
    }
  }

  renderRoute();
}

function getRouteEmployeeKey() {
  const url = new URL(window.location.href);
  return url.searchParams.get("employee");
}

async function navigateToPrimaryTab(tab) {
  const url = new URL(window.location.href);

  if (tab === "dashboard" || tab === "matrix") {
    url.searchParams.set("tab", tab);
    url.searchParams.delete("employee");
  } else {
    url.searchParams.delete("tab");
    url.searchParams.delete("employee");
  }

  if (tab === "matrix") {
    // keep existing matrix state behavior
  }

  window.history.pushState({}, "", url.toString());

  if ((tab === "dashboard" || tab === "matrix") && (!state.allSkillRecords || !state.allSkillRecords.length)) {
    try {
      await loadFullSkillCatalogFromStandalone();
    } catch (error) {
      console.warn("[SkillSetDirectory] unable to pre-load full skill catalog for tab", tab, error);
    }
  }

  renderRoute();
}

function getRoutePrimaryTab() {
  const url = new URL(window.location.href);
  const tab = url.searchParams.get("tab");
  if (tab === "dashboard" || tab === "matrix") {
    return tab;
  }
  return "employees";
}

function showView(name) {
  document.getElementById("directoryView").hidden = name !== "directory";
  document.getElementById("dashboardView").hidden = name !== "dashboard";
  document.getElementById("matrixView").hidden = name !== "matrix";
  document.getElementById("employeeView").hidden = name !== "detail";
}

function setContext(text) {
  const node = document.getElementById("contextHint");
  if (node) {
    node.textContent = text;
  }
}

function setDirectoryState(text, isError) {
  const node = document.getElementById("directoryState");
  node.hidden = false;
  node.className = isError ? "state-box error" : "state-box";
  node.textContent = text;
}

function setDetailState(text, isError) {
  const node = document.getElementById("detailState");
  node.hidden = false;
  node.className = isError ? "state-box error" : "state-box";
  node.textContent = text;
}

function renderAvatar(employee, isLarge) {
  const className = isLarge ? "avatar avatar-large" : "avatar";
  return '<div class="' + className + '">' + renderAvatarInner(employee) + "</div>";
}

function renderAvatarInner(employee) {
  if (employee && employee.photoUrl) {
    return '<img src="' + escapeHtml(employee.photoUrl) + '" alt="' + escapeHtml(employee.name || "Employee photo") + '">';
  }

  return escapeHtml(buildInitials(employee && employee.name ? employee.name : "NA"));
}

function buildInitials(name) {
  const words = String(name || "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2);

  if (!words.length) {
    return "NA";
  }

  return words.map(function (word) {
    return word.charAt(0).toUpperCase();
  }).join("");
}

function findFieldMetaDeep(payload, candidates) {
  const candidateSet = candidates.map(function (item) {
    return normalizeKey(item);
  });
  const seen = [];
  let found = null;

  walk(payload);
  return found;

  function walk(node) {
    if (found || node === null || node === undefined || typeof node !== "object" || seen.indexOf(node) >= 0) {
      return;
    }

    seen.push(node);

    if (Array.isArray(node)) {
      node.forEach(walk);
      return;
    }

    const key = resolveComponentKey(node);
    if (key && candidateSet.indexOf(normalizeKey(key)) >= 0) {
      found = {
        key: key,
        label: resolveComponentLabel(node, key),
        options: normalizeOptions(node.Options || node.options || node.pickList || node.picklist)
      };
      return;
    }

    Object.keys(node).forEach(function (itemKey) {
      walk(node[itemKey]);
    });
  }
}

function findTabularSectionMetaDeep(payload, candidates) {
  const candidateSet = candidates.map(function (item) {
    return normalizeKey(item);
  });
  const seen = [];
  let found = null;

  walk(payload);
  return found;

  function walk(node) {
    if (found || node === null || node === undefined || typeof node !== "object" || seen.indexOf(node) >= 0) {
      return;
    }

    seen.push(node);

    if (Array.isArray(node)) {
      node.forEach(walk);
      return;
    }

    Object.keys(node).forEach(function (key) {
      if (found) {
        return;
      }

      const normalizedKey = normalizeKey(key);
      const sectionLabel = normalizeKey(pickValueFromSources([node], [
        "labelName",
        "label",
        "displayName",
        "name",
        "sectionName",
        "section_label"
      ]));
      const looksLikeCandidate = candidateSet.indexOf(normalizedKey) >= 0 ||
        candidateSet.indexOf(sectionLabel) >= 0 ||
        candidateSet.indexOf(normalizeKey(normalizeSectionApiName(key))) >= 0;

      if (Array.isArray(node[key]) && looksLikeCandidate) {
        found = {
          key: key,
          sectionId: resolveSectionId(node),
          fields: node[key].map(function (fieldNode) {
            const fieldKey = resolveComponentKey(fieldNode);
            if (!fieldKey) {
              return null;
            }

            return {
              key: fieldKey,
              label: resolveComponentLabel(fieldNode, fieldKey)
            };
          }).filter(Boolean)
        };
        return;
      }

      walk(node[key]);
    });
  }
}

function resolveSectionId(node) {
  if (!node || typeof node !== "object") {
    return "";
  }

  const direct = pickValueFromSources([node], [
    "sectionId",
    "sectionID",
    "sectionid",
    "section_id",
    "formcomponentid",
    "formComponentId",
    "form_component_id",
    "componentId",
    "componentID",
    "component_id",
    "id",
    "ID"
  ]);
  if (direct) {
    return String(direct);
  }

  const nested = pickValueFromSources([node], [
    "tabular.sectionId",
    "tabular.id",
    "meta.sectionId",
    "meta.id",
    "section.sectionId",
    "section.id"
  ]);
  if (nested) {
    return String(nested);
  }

  // Fallback: scan nested objects/arrays for the first section-id like value.
  const stack = [node];
  const seen = [];
  while (stack.length) {
    const current = stack.pop();
    if (!current || typeof current !== "object" || seen.indexOf(current) >= 0) {
      continue;
    }
    seen.push(current);

    const candidate = pickValueFromSources([current], [
      "sectionId",
      "sectionID",
      "sectionid",
      "section_id",
      "formcomponentid",
      "formComponentId",
      "form_component_id",
      "componentId",
      "componentID",
      "component_id",
      "tabular.sectionId",
      "tabular.id",
      "id",
      "ID"
    ]);
    if (candidate && /^\d+$/.test(String(candidate).trim())) {
      return String(candidate).trim();
    }

    if (Array.isArray(current)) {
      current.forEach(function (item) {
        stack.push(item);
      });
    } else {
      Object.keys(current).forEach(function (key) {
        stack.push(current[key]);
      });
    }
  }

  return "";
}

function resolveComponentKey(node) {
  if (!node || typeof node !== "object") {
    return "";
  }

  return node.fieldname || node.labelName || node.labelname || node.apiName || node.name || node.value || "";
}

function resolveComponentLabel(node, fallback) {
  if (!node || typeof node !== "object") {
    return humanizeKey(fallback);
  }

  return node.displayName || node.displayname || node.fieldLabel || humanizeKey(fallback);
}

function normalizeOptions(rawOptions) {
  if (!rawOptions) {
    return [];
  }

  if (Array.isArray(rawOptions)) {
    return rawOptions.map(function (option) {
      if (typeof option === "string") {
        return { value: option, label: option };
      }

      return {
        value: String(option.value || option.id || option.ID || option.key || option.label || option.name || ""),
        label: String(option.label || option.displayValue || option.name || option.Value || option.value || option.id || option.ID || "")
      };
    }).filter(function (option) {
      return option.label;
    });
  }

  if (typeof rawOptions === "object") {
    return Object.keys(rawOptions).map(function (key) {
      const option = rawOptions[key];
      if (option && typeof option === "object") {
        return {
          value: String(option.Id || option.id || key),
          label: String(option.Value || option.value || option.label || key)
        };
      }

      return {
        value: String(key),
        label: String(option)
      };
    }).filter(function (option) {
      return option.label;
    });
  }

  return [];
}

function normalizeCurrentUser(payload) {
  const payloadRoot = payload && payload.response && payload.response.result ? payload.response.result : payload;
  const root = flattenSectionRecord(getDetailRoot(payloadRoot));
  const adminValue = pickDisplayValue(root, CURRENT_USER_ADMIN_CANDIDATES);
  const roleValue = pickValueFromSources([root, payloadRoot], CURRENT_USER_ROLE_CANDIDATES.concat(ZOHO_ROLE_CANDIDATES));
  const derivedName = joinNonEmpty([
    pickDisplayValue(root, ["firstName", "FirstName", "firstname"]),
    pickDisplayValue(root, ["lastName", "LastName", "lastname"])
  ], " ");
  const isAdmin = isTruthy(adminValue) || isAdminRoleValue(roleValue);
  const isManager = isManagerRoleValue(roleValue);

  return {
    employeeId: pickValueFromSources([root], CURRENT_USER_ID_CANDIDATES) || "",
    name: pickValueFromSources([root], CURRENT_USER_NAME_CANDIDATES) || derivedName || "",
    email: pickValueFromSources([root], CURRENT_USER_EMAIL_CANDIDATES) || "",
    role: roleValue || "",
    isAdmin: isAdmin,
    isManager: isAdmin ? true : isManager,
    raw: root
  };
}

function isAdminRoleValue(value) {
  const normalized = normalizeKey(value);
  return normalized.indexOf("admin") >= 0 || normalized.indexOf("superadmin") >= 0 || normalized.indexOf("administrator") >= 0;
}

function isManagerRoleValue(value) {
  const normalized = normalizeKey(value);
  return normalized.indexOf("manager") >= 0 ||
    normalized.indexOf("director") >= 0 ||
    normalized.indexOf("teamlead") >= 0 ||
    normalized.indexOf("lead") >= 0;
}

function extractOrganizationId(payload) {
  const root = flattenSectionRecord(getDetailRoot(payload && payload.response && payload.response.result ? payload.response.result : payload));
  return pickValueFromSources([root], [
    "portalId",
    "PortalId",
    "portalID",
    "organizationId",
    "OrganizationId",
    "OrgId",
    "orgId",
    "id",
    "ID"
  ]) || "";
}

function summarizeWorkflowState(records) {
  const completionStatuses = uniqueValues(records.map(function (record) {
    return normalizeFormCompletionStatus(record.formCompletionStatus);
  }).filter(Boolean));
  const approvalStatuses = uniqueValues(records.map(function (record) {
    return normalizeApprovalStatus(record.approvalStatus, record.formCompletionStatus);
  }).filter(Boolean));
  const normalizedApprovalKeys = approvalStatuses.map(normalizeKey);

  let approvalStatus = APPROVAL_STATES.draft;
  if (normalizedApprovalKeys.indexOf(normalizeKey(APPROVAL_STATES.pending)) >= 0) {
    approvalStatus = APPROVAL_STATES.pending;
  } else if (normalizedApprovalKeys.indexOf(normalizeKey(APPROVAL_STATES.rejected)) >= 0) {
    approvalStatus = APPROVAL_STATES.rejected;
  } else if (normalizedApprovalKeys.indexOf(normalizeKey(APPROVAL_STATES.approved)) >= 0) {
    approvalStatus = APPROVAL_STATES.approved;
  }

  return {
    formCompletionStatus: completionStatuses.length ? completionStatuses[0] : FORM_COMPLETION_OPTIONS[0],
    approvalStatus: approvalStatus,
    formCompletionFieldKey: records.find(function (record) {
      return !!record.formCompletionFieldKey;
    }) ? records.find(function (record) {
      return !!record.formCompletionFieldKey;
    }).formCompletionFieldKey : state.formMeta.formCompletionFieldKey,
    approvalFieldKey: records.find(function (record) {
      return !!record.approvalFieldKey;
    }) ? records.find(function (record) {
      return !!record.approvalFieldKey;
    }).approvalFieldKey : state.formMeta.approvalFieldKey
  };
}

function normalizeFormCompletionStatus(value) {
  const normalized = normalizeKey(value);
  if (normalized.indexOf("completed") >= 0) {
    return "Completed";
  }

  if (normalized.indexOf("inprogress") >= 0) {
    return "In progress";
  }

  return "Not Started";
}

function normalizeApprovalStatus(value, completionStatus) {
  const normalized = normalizeKey(value);
  if (normalized.indexOf("approved") >= 0) {
    return APPROVAL_STATES.approved;
  }

  if (normalized.indexOf("rejected") >= 0) {
    return APPROVAL_STATES.rejected;
  }

  if (normalized.indexOf("pending") >= 0) {
    return APPROVAL_STATES.pending;
  }

  return APPROVAL_STATES.draft;
}

function resolveEffectiveApprovalStatus(summary) {
  if (!summary) {
    return APPROVAL_STATES.draft;
  }

  return normalizeApprovalStatus(
    summary.employeeApprovalStatus || summary.approvalStatus,
    summary.formCompletionStatus
  );
}

function hasSubmittedForApproval(target) {
  const summary = target && target.summary ? target.summary : target;
  if (!summary) {
    return false;
  }

  return resolveEffectiveApprovalStatus(summary) !== APPROVAL_STATES.draft;
}

function buildRankOptionsFromRecords(records) {
  return uniqueValues(records.map(function (record) {
    return record.rank;
  }).filter(Boolean));
}

function detectHistorySectionKey(source) {
  if (!source || !source.tabularSections || typeof source.tabularSections !== "object") {
    return "";
  }

  const keys = Object.keys(source.tabularSections);
  for (let index = 0; index < keys.length; index += 1) {
    const normalizedKey = normalizeKey(keys[index]);
    if (HISTORY_SECTION_CANDIDATES.some(function (candidate) {
      return normalizeKey(candidate) === normalizedKey;
    })) {
      return keys[index];
    }
  }

  for (let index = 0; index < keys.length; index += 1) {
    if (normalizeKey(keys[index]).indexOf("employeerecord") >= 0) {
      return keys[index];
    }
  }

  return keys.length === 1 ? keys[0] : "";
}

function findExistingKeyFromCandidates(source, candidates) {
  for (let index = 0; index < candidates.length; index += 1) {
    const existingKey = findExistingKey(source, candidates[index]);
    if (existingKey) {
      return existingKey;
    }
  }

  return "";
}

function getHistorySectionRows(source, sectionKey) {
  if (!source || !source.tabularSections || typeof source.tabularSections !== "object") {
    return [];
  }

  if (sectionKey && Array.isArray(source.tabularSections[sectionKey])) {
    return source.tabularSections[sectionKey];
  }

  const detectedKey = detectHistorySectionKey(source);
  if (detectedKey && Array.isArray(source.tabularSections[detectedKey])) {
    return source.tabularSections[detectedKey];
  }

  return [];
}

function buildRankHistoryEntries(historyRows, fieldMap, context) {
  if (!Array.isArray(historyRows) || !fieldMap) {
    return [];
  }

  return dedupeHistoryEntries(historyRows.reduce(function (entries, row) {
    const timeValue = resolveHistoryTimeValue(row, fieldMap);
    const rankValue = resolveHistoryRank(row, fieldMap, "");
    if (!rankValue && !timeValue) {
      return entries;
    }

    const rowEmployeeName = fieldMap.employee ? pickDisplayValue(row, [fieldMap.employee]) : "";
    const rowEmployeeId = fieldMap.employee ? pickDisplayValue(row, [fieldMap.employee + ".ID", fieldMap.employee]) : "";
    const rowUpdatedByName = fieldMap.updatedBy ? pickDisplayValue(row, [fieldMap.updatedBy]) : "";
    const rowUpdatedById = fieldMap.updatedBy ? pickDisplayValue(row, [fieldMap.updatedBy + ".ID", fieldMap.updatedBy]) : "";
    const updatedBy = rowUpdatedByName || rowEmployeeName;
    const updatedById = rowUpdatedById || rowEmployeeId;
    const notesValue = pickDisplayValue(
      row,
      (fieldMap && fieldMap.notes ? [fieldMap.notes] : []).concat(HISTORY_NOTES_FIELD_CANDIDATES, NOTES_FIELD_CANDIDATES)
    );

    entries.push({
      key: [
        context && context.recordId ? context.recordId : "history",
        resolveHistoryRowId(row) || normalizeSubmissionValue(timeValue) || String(entries.length)
      ].join(":"),
      recordId: context && context.recordId ? context.recordId : "",
      employeeId: normalizeSubmissionValue(rowEmployeeId) || (context && context.employeeId ? context.employeeId : ""),
      employeeName: normalizeSubmissionValue(rowEmployeeName) || (context && context.employeeName ? context.employeeName : ""),
      department: context && context.department ? context.department : "",
      designation: context && context.designation ? context.designation : "",
      skill: context && context.skill ? context.skill : "",
      skillCategory: context && context.skillCategory ? context.skillCategory : "",
      skillType: context && context.skillType ? context.skillType : "",
      skillRankType: context && context.skillRankType ? context.skillRankType : "",
      rank: normalizeSubmissionValue(rankValue) || "None",
      notes: normalizeSubmissionValue(notesValue),
      updatedBy: updatedBy || (context && context.employeeName ? context.employeeName : ""),
      updatedById: updatedById || "",
      updatedAtRaw: timeValue || "",
      updatedAt: formatDate(timeValue),
      updatedStamp: getSortableTime(timeValue),
      rowId: resolveHistoryRowId(row),
      raw: row
    });
    return entries;
  }, [])).sort(compareHistoryEntries);
}

function collectRankHistoryEntries(records, subject) {
  const allEntries = (records || []).reduce(function (entries, record) {
    return entries.concat(record.historyEntries || []);
  }, []);

  const subjectId = normalizeSubmissionValue(subject && subject.employeeId);
  const subjectName = normalizeSubmissionValue(subject && subject.employeeName);
  const filteredEntries = (subjectId || subjectName)
    ? allEntries.filter(function (entry) {
        const entryEmployeeId = normalizeSubmissionValue(entry && entry.employeeId);
        const entryEmployeeName = normalizeSubmissionValue(entry && entry.employeeName);
        if (subjectId && entryEmployeeId && subjectId === entryEmployeeId) {
          return true;
        }
        if (subjectName && entryEmployeeName && namesLookEquivalent(subjectName, entryEmployeeName)) {
          return true;
        }
        return false;
      })
    : allEntries;

  return dedupeHistoryEntries(filteredEntries).sort(compareHistoryEntries);
}

function compareHistoryEntries(left, right) {
  const rightStamp = right && right.updatedStamp ? right.updatedStamp : 0;
  const leftStamp = left && left.updatedStamp ? left.updatedStamp : 0;
  if (rightStamp !== leftStamp) {
    return rightStamp - leftStamp;
  }

  if ((left.skill || "") !== (right.skill || "")) {
    return (left.skill || "").localeCompare(right.skill || "");
  }

  return (left.rank || "").localeCompare(right.rank || "");
}

function dedupeHistoryEntries(entries) {
  const seen = {};

  return (entries || []).filter(function (entry) {
    if (!entry) {
      return false;
    }

    const key = [
      normalizeSubmissionValue(entry.recordId),
      normalizeKey(entry.skill),
      normalizeKey(entry.skillCategory),
      normalizeKey(entry.skillType),
      normalizeKey(entry.skillRankType),
      normalizeSubmissionValue(entry.rank),
      normalizeSubmissionValue(entry.updatedById),
      normalizeKey(entry.updatedBy),
      normalizeSubmissionValue(entry.updatedAtRaw)
    ].join("|");

    if (!key.replace(/\|/g, "")) {
      return true;
    }

    if (seen[key]) {
      return false;
    }

    seen[key] = true;
    return true;
  });
}

function findHistoryRowForEmployee(historyRows, employeeId, employeeName, fieldMap) {
  for (let index = historyRows.length - 1; index >= 0; index -= 1) {
    const row = historyRows[index];
    if (historyRowMatchesEmployee(row, employeeId, employeeName, fieldMap)) {
      return row;
    }
  }

  return null;
}

function historyRowMatchesEmployee(row, employeeId, employeeName, fieldMap) {
  if (!row || typeof row !== "object") {
    return false;
  }

  const normalizedEmployeeId = normalizeSubmissionValue(employeeId);
  const normalizedEmployeeName = normalizeKey(employeeName);
  const rowEmployeeId = fieldMap && fieldMap.employee
    ? pickDisplayValue(row, [fieldMap.employee + ".ID"])
    : "";
  const rowEmployeeName = fieldMap && fieldMap.employee
    ? pickDisplayValue(row, [fieldMap.employee])
    : "";

  if (normalizedEmployeeId && rowEmployeeId && normalizeSubmissionValue(rowEmployeeId) === normalizedEmployeeId) {
    return true;
  }

  if (normalizedEmployeeName && rowEmployeeName && normalizeKey(rowEmployeeName) === normalizedEmployeeName) {
    return true;
  }

  if (employeeName && rowEmployeeName && namesLookEquivalent(employeeName, rowEmployeeName)) {
    return true;
  }

  return false;
}

function resolveHistoryRank(historyRow, fieldMap, fallbackRank) {
  const historyValue = historyRow && fieldMap && fieldMap.rank
    ? pickDisplayValue(historyRow, [fieldMap.rank])
    : "";

  return historyValue || fallbackRank || "";
}

function resolveHistoryTime(historyRow, fieldMap, fallbackTime) {
  const historyValue = resolveHistoryTimeValue(historyRow, fieldMap);
  return formatDate(historyValue || fallbackTime);
}

function resolveHistoryTimeValue(historyRow, fieldMap) {
  if (!historyRow || !fieldMap || !fieldMap.time) {
    return "";
  }

  return pickDisplayValue(historyRow, [fieldMap.time]);
}

function resolveHistoryRowId(historyRow) {
  if (!historyRow || typeof historyRow !== "object") {
    return "";
  }

  return pickDisplayValue(historyRow, ["tabular.ROWID", "ROWID", "rowId", "rowid"]);
}

function resolveHistoryFieldMap(source, historyMeta, sectionKey) {
  const sampleRow = getHistorySectionRows(source, sectionKey || (historyMeta && historyMeta.key)).find(function (row) {
    return row && typeof row === "object" && Object.keys(row).some(function (key) {
      return key !== "tabular.ROWID";
    });
  }) || {};

  return {
    employee: resolveHistoryFieldKey(sampleRow, historyMeta ? historyMeta.fields : [], HISTORY_EMPLOYEE_FIELD_CANDIDATES),
    rank: resolveHistoryFieldKey(sampleRow, historyMeta ? historyMeta.fields : [], HISTORY_RANK_FIELD_CANDIDATES),
    time: resolveHistoryFieldKey(sampleRow, historyMeta ? historyMeta.fields : [], HISTORY_TIME_FIELD_CANDIDATES),
    updatedBy: resolveHistoryFieldKey(sampleRow, historyMeta ? historyMeta.fields : [], HISTORY_UPDATED_BY_FIELD_CANDIDATES),
    notes: resolveHistoryFieldKey(sampleRow, historyMeta ? historyMeta.fields : [], HISTORY_NOTES_FIELD_CANDIDATES)
  };
}

function resolveHistoryFieldKey(sampleRow, metaFields, candidates) {
  const metaList = Array.isArray(metaFields) ? metaFields : [];

  // Prefer exact keys from form metadata. These are authoritative for updateFormData.
  for (let candidateIndex = 0; candidateIndex < candidates.length; candidateIndex += 1) {
    const normalizedCandidate = normalizeKey(candidates[candidateIndex]);
    for (let metaIndex = 0; metaIndex < metaList.length; metaIndex += 1) {
      const metaKey = metaList[metaIndex] && metaList[metaIndex].key ? String(metaList[metaIndex].key) : "";
      if (metaKey && normalizeKey(metaKey) === normalizedCandidate) {
        return metaKey;
      }
    }
  }

  // Fallback to keys visible on existing rows.
  for (let index = 0; index < candidates.length; index += 1) {
    const existingKey = findExistingKey(sampleRow, candidates[index]);
    if (existingKey) {
      return existingKey;
    }
  }

  return "";
}

function formatUpgradeTimestamp(date) {
  const value = date instanceof Date ? date : new Date(date);
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return [
    pad2(value.getDate()),
    monthNames[value.getMonth()],
    value.getFullYear()
  ].join("-") + " " + [
    pad2(value.getHours()),
    pad2(value.getMinutes()),
    pad2(value.getSeconds())
  ].join(":");
}

function pad2(value) {
  return String(value).padStart(2, "0");
}

function compareSkillRecords(left, right) {
  const leftCategory = normalizeValue(left && left.skillCategory);
  const rightCategory = normalizeValue(right && right.skillCategory);
  const leftType = normalizeValue(left && left.skillType);
  const rightType = normalizeValue(right && right.skillType);
  const leftSkill = normalizeValue(left && left.skill);
  const rightSkill = normalizeValue(right && right.skill);

  if (leftCategory !== rightCategory) {
    return leftCategory.localeCompare(rightCategory);
  }

  if (leftType !== rightType) {
    return leftType.localeCompare(rightType);
  }

  return leftSkill.localeCompare(rightSkill);
}

function processWithLimit(items, limit, worker) {
  const queue = items.slice();
  const runners = [];
  const count = Math.max(1, limit || 1);

  for (let index = 0; index < count; index += 1) {
    runners.push(runNext());
  }

  return Promise.all(runners);

  function runNext() {
    if (!queue.length) {
      return Promise.resolve();
    }

    const item = queue.shift();
    return Promise.resolve(worker(item)).then(runNext);
  }
}

function getEmployeeRelatedFields(source) {
  return getFirstObject(source, ["Employee1_RelatedFields", "Employee_RelatedFields"]);
}

function findExistingKey(source, candidate) {
  if (!source || typeof source !== "object") {
    return "";
  }

  const normalizedCandidate = normalizeKey(candidate);
  const keys = Object.keys(source);

  for (let index = 0; index < keys.length; index += 1) {
    if (normalizeKey(keys[index]) === normalizedCandidate) {
      return keys[index];
    }
  }

  return "";
}

function normalizeKey(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function pickDisplayValue(source, keys) {
  if (!source || typeof source !== "object") {
    return "";
  }

  for (let index = 0; index < keys.length; index += 1) {
    const key = keys[index];
    if (source[key] !== undefined && source[key] !== null && source[key] !== "") {
      return String(source[key]);
    }

    if (typeof key === "string" && key.indexOf(".") >= 0) {
      const nested = getNestedValue(source, key.split("."));
      if (nested !== undefined && nested !== null && nested !== "") {
        return String(nested);
      }
    }

    const resolvedKey = findExistingKey(source, key);
    if (resolvedKey && source[resolvedKey] !== undefined && source[resolvedKey] !== null && source[resolvedKey] !== "") {
      return String(source[resolvedKey]);
    }
  }

  return "";
}

function pickValueFromSources(sources, keys) {
  for (let sourceIndex = 0; sourceIndex < sources.length; sourceIndex += 1) {
    const source = sources[sourceIndex];
    if (!source || typeof source !== "object") {
      continue;
    }

    const value = pickDisplayValue(source, keys);
    if (value) {
      return value;
    }
  }

  return "";
}

function extractPhotoUrl(sources) {
  for (let sourceIndex = 0; sourceIndex < sources.length; sourceIndex += 1) {
    const source = sources[sourceIndex];
    if (!source || typeof source !== "object") {
      continue;
    }

    for (let index = 0; index < PHOTO_CANDIDATES.length; index += 1) {
      const candidate = PHOTO_CANDIDATES[index];
      const value = source[candidate] !== undefined ? source[candidate] : source[findExistingKey(source, candidate)];
      const url = normalizePhotoValue(value);
      if (url) {
        return url;
      }
    }
  }

  return "";
}

function normalizePhotoValue(value) {
  if (!value) {
    return "";
  }

  if (typeof value === "string") {
    const trimmed = value.trim();
    const imgMatch = trimmed.match(/src=["']([^"']+)["']/i);
    if (imgMatch && imgMatch[1]) {
      return imgMatch[1];
    }

    if (/^https?:\/\//i.test(trimmed) || /^data:image\//i.test(trimmed)) {
      return trimmed;
    }

    return "";
  }

  if (typeof value === "object") {
    return normalizePhotoValue(value.url || value.Url || value.href || value.link || value.value || value.photo);
  }

  return "";
}

function mergeLookupData(primary, fallback) {
  return Object.assign({}, fallback || {}, primary || {});
}

function getFirstObject(source, keys) {
  if (!source || typeof source !== "object") {
    return null;
  }

  for (let index = 0; index < keys.length; index += 1) {
    const value = source[keys[index]];
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return value;
    }
  }

  return null;
}

function getDetailRoot(payload) {
  if (Array.isArray(payload)) {
    if (!payload.length) {
      return {};
    }

    return getDetailRoot(payload[0]);
  }

  if (payload && typeof payload === "object") {
    const keys = Object.keys(payload);

    if (keys.length === 1 && Array.isArray(payload[keys[0]])) {
      return getDetailRoot(payload[keys[0]]);
    }

    return payload;
  }

  return {};
}

function flattenSectionRecord(source) {
  if (!source || typeof source !== "object" || Array.isArray(source)) {
    return source || {};
  }

  const keys = Object.keys(source);
  const flattened = {};
  let hasNestedSection = false;

  keys.forEach(function (key) {
    const value = source[key];
    if (value && typeof value === "object" && !Array.isArray(value)) {
      hasNestedSection = true;
      Object.keys(value).forEach(function (innerKey) {
        if (flattened[innerKey] === undefined) {
          flattened[innerKey] = value[innerKey];
        }
      });
      return;
    }

    flattened[key] = value;
  });

  return hasNestedSection ? flattened : source;
}

function extractRecordArray(payload) {
  if (Array.isArray(payload)) {
    return payload.reduce(function (result, item) {
      return result.concat(extractRecordArray(item));
    }, []);
  }

  if (payload && Array.isArray(payload.data)) {
    return extractRecordArray(payload.data);
  }

  if (payload && payload.response && Array.isArray(payload.response.result)) {
    return extractRecordArray(payload.response.result);
  }

  if (payload && typeof payload === "object") {
    const keys = Object.keys(payload);
    const looksLikeRecord = keys.some(function (key) {
      return [
        "Zoho_ID",
        "skill",
        "Skill",
        "AddedBy",
        "ModifiedBy",
        "CreatedTime",
        "ModifiedTime"
      ].indexOf(key) >= 0;
    });

    if (looksLikeRecord) {
      return [payload];
    }

    return keys.reduce(function (result, key) {
      return result.concat(extractRecordArray(payload[key]));
    }, []);
  }

  return [];
}

function resolveRecordId(record) {
  const candidates = ["Zoho_ID", "recordId", "recordid", "ID", "id"];

  for (let index = 0; index < candidates.length; index += 1) {
    const key = candidates[index];
    if (record && record[key] !== undefined && record[key] !== null && record[key] !== "") {
      return String(record[key]);
    }
  }

  return "";
}

function resolveSkillsetRecordId(record) {
  // Skillset rows must be updated by their own Zoho_ID. Never use generic ".id" metadata values.
  const zohoId = normalizeSubmissionValue(record && record.Zoho_ID);
  if (zohoId) {
    return zohoId;
  }

  const explicitRecordId = normalizeSubmissionValue(record && (record.recordId || record.recordid));
  if (explicitRecordId) {
    return explicitRecordId;
  }

  return "";
}

function uniqueValues(values) {
  const seen = {};
  return values.filter(function (value) {
    const key = String(value || "");
    if (!key || seen[key]) {
      return false;
    }
    seen[key] = true;
    return true;
  });
}

function joinNonEmpty(values, separator) {
  return values.filter(function (value) {
    return value && value !== "-";
  }).join(separator || " ");
}

function formatBannerMessage(value, isError) {
  if (value === null || value === undefined || value === "") {
    return isError
      ? "Zoho People rejected the update. Check the browser console for the full response."
      : "";
  }

  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed || trimmed === "[object Object]") {
      return isError
        ? "Zoho People rejected the update. Check the browser console for the full response."
        : "Changes saved successfully.";
    }
    return trimmed;
  }

  const nestedMessage = pickValueFromSources([value], [
    "text",
    "message",
    "response.message",
    "response.result.message",
    "content",
    "error.message",
    "details.message"
  ]);

  if (nestedMessage && nestedMessage !== value) {
    return formatBannerMessage(nestedMessage, isError);
  }

  try {
    const serialized = JSON.stringify(value);
    if (serialized && serialized !== "{}") {
      return isError
        ? serialized
        : "Changes saved successfully.";
    }
  } catch (error) {
    console.warn("[SkillSetDirectory] unable to format banner message", error);
  }

  return isError
    ? "Zoho People rejected the update. Check the browser console for the full response."
    : "Changes saved successfully.";
}

function normalizeSubmissionValue(value) {
  if (value === null || value === undefined) {
    return "";
  }

  return String(value).trim();
}

function isTruthy(value) {
  const normalized = normalizeKey(value);
  return normalized === "true" || normalized === "yes" || normalized === "1";
}

function normalizeValue(value) {
  if (value === null || value === undefined || value === "") {
    return "-";
  }

  return String(value);
}

function humanizeKey(value) {
  return String(value || "")
    .replace(/\./g, " ")
    .replace(/_/g, " ")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .replace(/^\w/, function (match) {
      return match.toUpperCase();
    })
    .trim();
}

function normalizePersonName(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/\b\d+\b/g, " ")
    .replace(/[^a-z]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function namesLookEquivalent(left, right) {
  const leftName = normalizePersonName(left);
  const rightName = normalizePersonName(right);
  const leftCompact = leftName.replace(/\s+/g, "");
  const rightCompact = rightName.replace(/\s+/g, "");

  if (!leftName || !rightName) {
    return false;
  }

  if (leftName === rightName) {
    return true;
  }

  if (leftCompact && leftCompact === rightCompact) {
    return true;
  }

  const leftTokens = leftName.split(" ").filter(Boolean);
  const rightTokens = rightName.split(" ").filter(Boolean);
  if (!leftTokens.length || !rightTokens.length) {
    return false;
  }

  return leftTokens.every(function (token) {
    return rightTokens.indexOf(token) >= 0;
  }) || rightTokens.every(function (token) {
    return leftTokens.indexOf(token) >= 0;
  });
}

function formatDate(value) {
  if (value === null || value === undefined || value === "") {
    return "-";
  }

  const raw = String(value).trim();
  if (/^\d+$/.test(raw)) {
    const date = new Date(Number(raw));
    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      });
    }
  }

  return raw;
}

function getSortableTime(value) {
  if (value === null || value === undefined || value === "") {
    return 0;
  }

  const raw = String(value).trim();
  if (/^\d+$/.test(raw)) {
    return Number(raw);
  }

  const parsed = Date.parse(raw);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function getNestedValue(source, path) {
  return path.reduce(function (current, key) {
    if (!current || typeof current !== "object") {
      return "";
    }
    return current[key];
  }, source);
}

function resolveErrorMessage(error) {
  if (typeof error === "string") {
    const parsedString = parseNestedErrorPayload(error) || tryParseJson(error);
    if (parsedString) {
      return resolveErrorMessage(parsedString);
    }
  }

  const parsedError = parseNestedErrorPayload(error);
  if (parsedError) {
    error = parsedError;
  }

  if (isThrottleResponse(error)) {
    return "Zoho People rate limit reached. Please wait about 5 minutes before trying save again.";
  }

  const directMessage = pickValueFromSources([error], [
    "message",
    "Message",
    "content",
    "response",
    "response.message",
    "response.errors.message",
    "response.error.message",
    "response.errors.0.message",
    "response.error.message",
    "response.errors.message",
    "response.errors.0.message",
    "response.data.message",
    "details.message",
    "error.message"
  ]);

  if (directMessage) {
    if (typeof directMessage === "string") {
      const reparsed = parseNestedErrorPayload(directMessage);
      if (reparsed) {
        return resolveErrorMessage(reparsed);
      }
      return directMessage;
    }

    try {
      const serializedMessage = JSON.stringify(directMessage);
      if (serializedMessage && serializedMessage !== "{}") {
        return serializedMessage;
      }
    } catch (error) {
      console.warn("[SkillSetDirectory] unable to serialize direct error message", error);
    }
  }

  if (error && error.variant) {
    return "Zoho People rejected the update for payload variant: " + error.variant;
  }

  try {
    const serialized = JSON.stringify(error);
    if (serialized && serialized !== "{}") {
      return serialized;
    }
  } catch (serializationError) {
    console.warn("[SkillSetDirectory] unable to serialize error", serializationError);
  }

  return "Zoho People rejected the update. Check the browser console for the full response.";
}

function parseNestedErrorPayload(value) {
  if (value === null || value === undefined) {
    return null;
  }

  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed.charAt(0) === "{") {
      try {
        return JSON.parse(trimmed);
      } catch (error) {
        return null;
      }
    }
    return null;
  }

  if (typeof value === "object") {
    const nested = pickDisplayValue(value, ["content", "response", "message", "error"]);
    if (nested && typeof nested === "string" && nested.trim().charAt(0) === "{") {
      try {
        return JSON.parse(nested);
      } catch (error) {
        return null;
      }
    }

    return null;
  }

  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed.charAt(0) === "{") {
      try {
        return JSON.parse(trimmed);
      } catch (error) {
        return null;
      }
    }
  }

  return null;
}

function tryParseJson(value) {
  try {
    return JSON.parse(String(value));
  } catch (error) {
    return null;
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}


