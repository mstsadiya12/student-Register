(function () {
  "use strict";

  /* ========================================================================
     Constants & Domain Catalog
     ======================================================================== */

  const STORAGE_KEY = "northbridge_students_v1";
  const THEME_KEY = "northbridge_theme_v1";
  const ARCHIVED_STATUSES = new Set(["Graduated", "Deferred", "Withdrawn"]);
  const DIRECTORY_STATUSES = new Set(["Active", "Pending", "Waitlisted"]);
  const MAX_COURSES = 6;

  const DEPARTMENT_CATALOG = {
    "Computer Science": [
      { code: "CS-101", title: "Foundations of Programming", credits: 4 },
      { code: "CS-204", title: "Data Structures & Algorithms", credits: 4 },
      { code: "CS-240", title: "Computer Systems", credits: 4 },
      { code: "CS-310", title: "Database Engineering", credits: 3 },
      { code: "CS-355", title: "Operating Systems", credits: 4 },
      { code: "CS-412", title: "Distributed Networks", credits: 3 },
    ],
    "Electrical Engineering": [
      { code: "EE-102", title: "Circuit Analysis", credits: 4 },
      { code: "EE-210", title: "Digital Logic Design", credits: 3 },
      { code: "EE-245", title: "Signals & Systems", credits: 4 },
      { code: "EE-318", title: "Power Electronics", credits: 3 },
      { code: "EE-340", title: "Embedded Microcontrollers", credits: 4 },
      { code: "EE-405", title: "Control Systems", credits: 3 },
    ],
    Mathematics: [
      { code: "MATH-110", title: "Calculus I & II", credits: 4 },
      { code: "MATH-215", title: "Linear Algebra", credits: 3 },
      { code: "MATH-240", title: "Multivariable Calculus", credits: 4 },
      { code: "MATH-305", title: "Probability & Statistics", credits: 3 },
      { code: "MATH-330", title: "Real Analysis", credits: 4 },
      { code: "MATH-362", title: "Numerical Methods", credits: 3 },
    ],
    Physics: [
      { code: "PHYS-105", title: "Classical Mechanics", credits: 4 },
      { code: "PHYS-208", title: "Electromagnetism", credits: 4 },
      { code: "PHYS-260", title: "Thermodynamics", credits: 3 },
      { code: "PHYS-312", title: "Quantum Mechanics I", credits: 4 },
      { code: "PHYS-345", title: "Optics & Photonics", credits: 3 },
      { code: "PHYS-401", title: "Experimental Physics Lab", credits: 3 },
    ],
    Economics: [
      { code: "ECON-101", title: "Microeconomic Theory", credits: 3 },
      { code: "ECON-102", title: "Macroeconomic Policy", credits: 3 },
      { code: "ECON-220", title: "Applied Econometrics", credits: 4 },
      { code: "ECON-304", title: "International Trade", credits: 3 },
      { code: "ECON-318", title: "Monetary Economics", credits: 3 },
      { code: "ECON-390", title: "Development Economics", credits: 3 },
    ],
    Psychology: [
      { code: "PSY-100", title: "Introduction to Psychology", credits: 3 },
      { code: "PSY-212", title: "Cognitive Science", credits: 3 },
      { code: "PSY-230", title: "Research Methods", credits: 4 },
      { code: "PSY-308", title: "Developmental Psychology", credits: 3 },
      { code: "PSY-340", title: "Behavioral Neuroscience", credits: 4 },
      { code: "PSY-375", title: "Social Psychology", credits: 3 },
    ],
    Biology: [
      { code: "BIO-104", title: "Cell & Molecular Biology", credits: 4 },
      { code: "BIO-210", title: "Genetics & Genomics", credits: 4 },
      { code: "BIO-255", title: "Ecology & Evolution", credits: 3 },
      { code: "BIO-302", title: "Biochemistry", credits: 4 },
      { code: "BIO-338", title: "Microbiology", credits: 3 },
      { code: "BIO-410", title: "Human Physiology", credits: 4 },
    ],
    Architecture: [
      { code: "ARCH-101", title: "Architectural Studio I", credits: 5 },
      { code: "ARCH-140", title: "History of Built Form", credits: 3 },
      { code: "ARCH-215", title: "Structural Systems", credits: 4 },
      { code: "ARCH-260", title: "Environmental Design", credits: 3 },
      { code: "ARCH-310", title: "Urbanism & Public Space", credits: 3 },
      { code: "ARCH-380", title: "Materials & Fabrication", credits: 4 },
    ],
  };

  const DEPARTMENTS = Object.keys(DEPARTMENT_CATALOG);
  const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year", "Graduate"];
  const PROGRAMS = ["B.Sc.", "B.A.", "B.Eng.", "M.Sc.", "Ph.D."];
  const SEMESTERS = ["Fall 2026", "Spring 2027", "Summer 2027"];
  const ALL_STATUSES = ["Active", "Pending", "Waitlisted", "Deferred", "Graduated", "Withdrawn"];
  const YEAR_ORDER = Object.fromEntries(YEARS.map((y, i) => [y, i]));
  const STATUS_ORDER = { Active: 0, Pending: 1, Waitlisted: 2, Deferred: 3, Graduated: 4, Withdrawn: 5 };

  // Flat lookup map for course info by code
  const COURSE_LOOKUP = {};
  DEPARTMENTS.forEach((dept) => {
    DEPARTMENT_CATALOG[dept].forEach((c) => {
      COURSE_LOOKUP[c.code] = { ...c, department: dept };
    });
  });

  function createSampleStudents() {
    return [
      {
        id: "STU-2026-0001",
        fullName: "Nadia Rahman",
        email: "nadia.rahman@northbridge.edu",
        phone: "+1 (555) 214-8832",
        dob: "2004-03-14",
        gender: "Female",
        department: "Computer Science",
        program: "B.Sc.",
        year: "3rd Year",
        semester: "Fall 2026",
        status: "Active",
        gpa: 3.84,
        credits: 78,
        advisor: "Dr. Hannah Lindqvist",
        address: "418 Alder Street, Apt 3B, Portland, OR 97204",
        guardianName: "Tariq Rahman (Father)",
        guardianPhone: "+1 (555) 214-1190",
        notes: "Dean's List 2024–2026. Undergraduate teaching assistant for CS-204.",
        courses: ["CS-240", "CS-310", "CS-355", "MATH-215"],
        registeredAt: "2026-08-19T10:15:00.000Z",
        updatedAt: "2026-09-02T14:20:00.000Z",
      },
      {
        id: "STU-2026-0002",
        fullName: "David Okafor",
        email: "david.okafor@northbridge.edu",
        phone: "+1 (555) 392-4410",
        dob: "2005-07-22",
        gender: "Male",
        department: "Electrical Engineering",
        program: "B.Eng.",
        year: "2nd Year",
        semester: "Fall 2026",
        status: "Active",
        gpa: 3.62,
        credits: 44,
        advisor: "Prof. Kenji Takahashi",
        address: "902 Hawthorne Blvd, Portland, OR 97214",
        guardianName: "Chioma Okafor (Mother)",
        guardianPhone: "+1 (555) 392-7704",
        notes: "Member of the robotics hardware workshop.",
        courses: ["EE-210", "EE-245", "MATH-240", "PHYS-208"],
        registeredAt: "2026-08-21T09:40:00.000Z",
        updatedAt: "2026-08-29T11:05:00.000Z",
      },
      {
        id: "STU-2026-0003",
        fullName: "Sofia Alvarez",
        email: "sofia.alvarez@northbridge.edu",
        phone: "+1 (555) 488-2931",
        dob: "2003-11-05",
        gender: "Female",
        department: "Architecture",
        program: "B.A.",
        year: "4th Year",
        semester: "Fall 2026",
        status: "Active",
        gpa: 3.91,
        credits: 108,
        advisor: "Prof. Martin Berg",
        address: "1270 NW Flanders St, Portland, OR 97209",
        guardianName: "Elena Alvarez (Mother)",
        guardianPhone: "+1 (555) 488-0092",
        notes: "Senior thesis focuses on timber modular housing.",
        courses: ["ARCH-310", "ARCH-380", "ARCH-260"],
        registeredAt: "2026-08-14T13:10:00.000Z",
        updatedAt: "2026-09-05T16:45:00.000Z",
      },
      {
        id: "STU-2026-0004",
        fullName: "Liam McAllister",
        email: "liam.mcallister@northbridge.edu",
        phone: "+1 (555) 607-1182",
        dob: "2006-01-30",
        gender: "Male",
        department: "Economics",
        program: "B.A.",
        year: "1st Year",
        semester: "Spring 2027",
        status: "Pending",
        gpa: null,
        credits: 0,
        advisor: "Dr. Priya Nair",
        address: "75 SE 28th Ave, Portland, OR 97214",
        guardianName: "Claire McAllister (Mother)",
        guardianPhone: "+1 (555) 607-4420",
        notes: "Awaiting final secondary school transcript verification.",
        courses: ["ECON-101", "ECON-102", "MATH-110"],
        registeredAt: "2026-09-12T15:30:00.000Z",
        updatedAt: "2026-09-12T15:30:00.000Z",
      },
      {
        id: "STU-2026-0005",
        fullName: "Mei-Ling Zhou",
        email: "meiling.zhou@northbridge.edu",
        phone: "+1 (555) 742-6509",
        dob: "2001-05-18",
        gender: "Female",
        department: "Biology",
        program: "M.Sc.",
        year: "Graduate",
        semester: "Fall 2026",
        status: "Active",
        gpa: 3.76,
        credits: 24,
        advisor: "Dr. Samuel Boateng",
        address: "3115 SW Moody Ave, Portland, OR 97239",
        guardianName: "Wei Zhou (Father)",
        guardianPhone: "+1 (555) 742-8812",
        notes: "Graduate fellowship recipient in molecular genetics lab.",
        courses: ["BIO-210", "BIO-302", "BIO-338"],
        registeredAt: "2026-08-18T11:20:00.000Z",
        updatedAt: "2026-09-01T10:00:00.000Z",
      },
      {
        id: "STU-2026-0006",
        fullName: "Hannah Petrov",
        email: "hannah.petrov@northbridge.edu",
        phone: "+1 (555) 831-0477",
        dob: "2004-09-02",
        gender: "Female",
        department: "Psychology",
        program: "B.Sc.",
        year: "3rd Year",
        semester: "Fall 2026",
        status: "Waitlisted",
        gpa: 3.48,
        credits: 66,
        advisor: "Dr. Rachel Kim",
        address: "554 NE Broadway St, Portland, OR 97232",
        guardianName: "Viktor Petrov (Father)",
        guardianPhone: "+1 (555) 831-0478",
        notes: "Waitlisted for PSY-340 lab section due to seat cap.",
        courses: ["PSY-212", "PSY-230", "PSY-308", "PSY-375"],
        registeredAt: "2026-09-08T08:50:00.000Z",
        updatedAt: "2026-09-10T12:15:00.000Z",
      },
      {
        id: "STU-2026-0007",
        fullName: "Tomasz Zielinski",
        email: "tomasz.zielinski@northbridge.edu",
        phone: "+1 (555) 265-9134",
        dob: "2003-04-09",
        gender: "Male",
        department: "Physics",
        program: "B.Sc.",
        year: "4th Year",
        semester: "Fall 2026",
        status: "Active",
        gpa: 3.69,
        credits: 102,
        advisor: "Dr. Grace Gallagher",
        address: "2140 NW Glisan St, Portland, OR 97210",
        guardianName: "Marek Zielinski (Father)",
        guardianPhone: "+1 (555) 265-2045",
        notes: "Completing optical instrumentation capstone.",
        courses: ["PHYS-312", "PHYS-345", "PHYS-401", "MATH-330"],
        registeredAt: "2026-08-22T14:05:00.000Z",
        updatedAt: "2026-08-30T17:10:00.000Z",
      },
      {
        id: "STU-2026-0008",
        fullName: "Amara Mensah",
        email: "amara.mensah@northbridge.edu",
        phone: "+1 (555) 919-3308",
        dob: "2005-12-11",
        gender: "Female",
        department: "Mathematics",
        program: "B.Sc.",
        year: "2nd Year",
        semester: "Fall 2026",
        status: "Active",
        gpa: 3.95,
        credits: 48,
        advisor: "Prof. Owen Callahan",
        address: "640 SW Montgomery St, Portland, OR 97201",
        guardianName: "Kwame Mensah (Father)",
        guardianPhone: "+1 (555) 919-3301",
        notes: "Cross-registered in one upper-division algorithms course.",
        courses: ["MATH-215", "MATH-240", "MATH-305", "CS-204"],
        registeredAt: "2026-08-25T16:40:00.000Z",
        updatedAt: "2026-09-03T09:30:00.000Z",
      },
      {
        id: "STU-2026-0009",
        fullName: "Noah Goldstein",
        email: "noah.goldstein@northbridge.edu",
        phone: "+1 (555) 304-7782",
        dob: "2005-02-27",
        gender: "Non-binary",
        department: "Computer Science",
        program: "B.Sc.",
        year: "2nd Year",
        semester: "Spring 2027",
        status: "Pending",
        gpa: 3.21,
        credits: 32,
        advisor: "Dr. Hannah Lindqvist",
        address: "1812 SE Division St, Portland, OR 97202",
        guardianName: "Miriam Goldstein (Mother)",
        guardianPhone: "+1 (555) 304-1129",
        notes: "Transfer credit evaluation in progress (12 credits from community college).",
        courses: ["CS-204", "CS-240", "MATH-215"],
        registeredAt: "2026-09-14T11:10:00.000Z",
        updatedAt: "2026-09-15T09:20:00.000Z",
      },
      {
        id: "STU-2026-0010",
        fullName: "Farah Al-Khatib",
        email: "farah.alkhatib@northbridge.edu",
        phone: "+1 (555) 510-6642",
        dob: "2000-08-19",
        gender: "Female",
        department: "Economics",
        program: "M.Sc.",
        year: "Graduate",
        semester: "Fall 2026",
        status: "Graduated",
        gpa: 3.88,
        credits: 36,
        advisor: "Dr. Priya Nair",
        address: "770 NW 23rd Ave, Portland, OR 97210",
        guardianName: "Karim Al-Khatib (Brother)",
        guardianPhone: "+1 (555) 510-6600",
        notes: "Conferred M.Sc. in Applied Economics with distinction.",
        courses: ["ECON-220", "ECON-304", "ECON-318"],
        registeredAt: "2024-08-15T09:00:00.000Z",
        updatedAt: "2026-06-18T15:00:00.000Z",
      },
      {
        id: "STU-2026-0011",
        fullName: "Daniel Cho",
        email: "daniel.cho@northbridge.edu",
        phone: "+1 (555) 643-2291",
        dob: "2004-10-03",
        gender: "Male",
        department: "Electrical Engineering",
        program: "B.Eng.",
        year: "3rd Year",
        semester: "Summer 2027",
        status: "Deferred",
        gpa: 3.35,
        credits: 62,
        advisor: "Prof. Kenji Takahashi",
        address: "4210 NE Fremont St, Portland, OR 97213",
        guardianName: "Sun-Hee Cho (Mother)",
        guardianPhone: "+1 (555) 643-8802",
        notes: "Approved two-term deferral for industrial engineering co-op.",
        courses: ["EE-318", "EE-340"],
        registeredAt: "2026-07-09T12:25:00.000Z",
        updatedAt: "2026-08-11T10:15:00.000Z",
      },
      {
        id: "STU-2026-0012",
        fullName: "Camille Laurent",
        email: "camille.laurent@northbridge.edu",
        phone: "+1 (555) 778-5412",
        dob: "2005-06-15",
        gender: "Female",
        department: "Psychology",
        program: "B.A.",
        year: "1st Year",
        semester: "Fall 2026",
        status: "Withdrawn",
        gpa: 3.12,
        credits: 15,
        advisor: "Dr. Rachel Kim",
        address: "1050 SW Columbia St, Portland, OR 97201",
        guardianName: "Luc Laurent (Father)",
        guardianPhone: "+1 (555) 778-0014",
        notes: "Relocated out of state; eligible for readmission.",
        courses: ["PSY-100"],
        registeredAt: "2026-01-12T10:00:00.000Z",
        updatedAt: "2026-05-28T13:40:00.000Z",
      },
    ];
  }

  /* ========================================================================
     Application State
     ======================================================================== */

  const state = {
    students: [],
    view: "directory",
    editingId: null, // original ID when editing
    activeDrawerId: null,
    selectedIds: new Set(),
    pendingImport: null,
    filters: {
      search: "",
      status: "all",
      department: "all",
      year: "all",
      archiveStatus: "all",
    },
    sort: {
      field: "registeredAt",
      dir: "desc",
    },
    pagination: {
      page: 1,
      pageSize: 8,
    },
    touchedFields: new Set(),
    lastFocusedElement: null,
    toastTimer: null,
  };

  /* ========================================================================
     DOM References
     ======================================================================== */

  const dom = {
    storageBanner: document.getElementById("storage-banner"),
    storageBannerText: document.getElementById("storage-banner-text"),
    storageBannerDismiss: document.getElementById("storage-banner-dismiss"),
    navLinks: document.querySelectorAll("[data-nav]"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    mobileNav: document.getElementById("mobile-nav"),
    headerRegisterBtn: document.getElementById("header-register-btn"),
    themeToggleBtn: document.getElementById("theme-toggle-btn"),
    views: {
      directory: document.getElementById("view-directory"),
      register: document.getElementById("view-register"),
      departments: document.getElementById("view-departments"),
      archive: document.getElementById("view-archive"),
    },

    // Metrics
    metricTotal: document.getElementById("metric-total"),
    metricTotalNote: document.getElementById("metric-total-note"),
    metricActive: document.getElementById("metric-active"),
    metricActiveNote: document.getElementById("metric-active-note"),
    metricPending: document.getElementById("metric-pending"),
    metricPendingNote: document.getElementById("metric-pending-note"),
    metricGpa: document.getElementById("metric-gpa"),
    metricGpaNote: document.getElementById("metric-gpa-note"),

    // Directory toolbar
    searchInput: document.getElementById("search-input"),
    searchClearBtn: document.getElementById("search-clear-btn"),
    statusFilterBtns: document.querySelectorAll("[data-status-filter]"),
    filterDepartment: document.getElementById("filter-department"),
    filterYear: document.getElementById("filter-year"),
    clearFiltersBtn: document.getElementById("clear-filters-btn"),
    exportCsvBtn: document.getElementById("export-csv-btn"),

    // Bulk bar
    bulkBar: document.getElementById("bulk-bar"),
    bulkCount: document.getElementById("bulk-count"),
    bulkActiveBtn: document.getElementById("bulk-active-btn"),
    bulkPendingBtn: document.getElementById("bulk-pending-btn"),
    bulkArchiveBtn: document.getElementById("bulk-archive-btn"),
    bulkExportBtn: document.getElementById("bulk-export-btn"),
    bulkDeleteBtn: document.getElementById("bulk-delete-btn"),
    bulkClearBtn: document.getElementById("bulk-clear-btn"),

    // Table
    selectAllCheckbox: document.getElementById("select-all-checkbox"),
    sortBtns: document.querySelectorAll("[data-sort]"),
    tableWrap: document.getElementById("table-wrap"),
    studentsTbody: document.getElementById("students-tbody"),
    directoryEmpty: document.getElementById("directory-empty"),
    directoryEmptyTitle: document.getElementById("directory-empty-title"),
    directoryEmptyText: document.getElementById("directory-empty-text"),
    emptyRegisterBtn: document.getElementById("empty-register-btn"),
    emptyClearFiltersBtn: document.getElementById("empty-clear-filters-btn"),
    emptyRestoreSampleBtn: document.getElementById("empty-restore-sample-btn"),
    tableFooter: document.getElementById("table-footer"),
    paginationInfo: document.getElementById("pagination-info"),
    pageSizeSelect: document.getElementById("page-size-select"),
    paginationControls: document.getElementById("pagination-controls"),
    prevPageBtn: document.getElementById("prev-page-btn"),
    nextPageBtn: document.getElementById("next-page-btn"),
    pageIndicator: document.getElementById("page-indicator"),

    // Form
    registerHeading: document.getElementById("register-heading"),
    registerSubtitle: document.getElementById("register-subtitle"),
    cancelEditBtn: document.getElementById("cancel-edit-btn"),
    form: document.getElementById("student-form"),
    formAlert: document.getElementById("form-alert"),
    formAlertTitle: document.getElementById("form-alert-title"),
    formAlertList: document.getElementById("form-alert-list"),
    regenIdBtn: document.getElementById("regen-id-btn"),
    courseSelector: document.getElementById("course-selector"),
    selectedCoursesCount: document.getElementById("selected-courses-count"),
    errorCourses: document.getElementById("error-courses"),
    formResetBtn: document.getElementById("form-reset-btn"),
    formCancelBtn: document.getElementById("form-cancel-btn"),
    formSubmitBtn: document.getElementById("form-submit-btn"),
    fields: {
      id: document.getElementById("field-id"),
      fullName: document.getElementById("field-fullName"),
      email: document.getElementById("field-email"),
      phone: document.getElementById("field-phone"),
      dob: document.getElementById("field-dob"),
      gender: document.getElementById("field-gender"),
      address: document.getElementById("field-address"),
      department: document.getElementById("field-department"),
      program: document.getElementById("field-program"),
      year: document.getElementById("field-year"),
      semester: document.getElementById("field-semester"),
      status: document.getElementById("field-status"),
      advisor: document.getElementById("field-advisor"),
      gpa: document.getElementById("field-gpa"),
      credits: document.getElementById("field-credits"),
      guardianName: document.getElementById("field-guardianName"),
      guardianPhone: document.getElementById("field-guardianPhone"),
      notes: document.getElementById("field-notes"),
    },

    // Departments
    deptRegisterBtn: document.getElementById("dept-register-btn"),
    deptSummaryCaption: document.getElementById("dept-summary-caption"),
    deptBreakdownList: document.getElementById("dept-breakdown-list"),
    yearBreakdownList: document.getElementById("year-breakdown-list"),
    programBreakdownList: document.getElementById("program-breakdown-list"),

    // Archive & Data
    archiveCountLabel: document.getElementById("archive-count-label"),
    archiveFilterBtns: document.querySelectorAll("[data-archive-filter]"),
    archiveTableWrap: document.getElementById("archive-table-wrap"),
    archiveTbody: document.getElementById("archive-tbody"),
    archiveEmpty: document.getElementById("archive-empty"),
    storageUsageLabel: document.getElementById("storage-usage-label"),
    archiveExportCsvBtn: document.getElementById("archive-export-csv-btn"),
    exportJsonBtn: document.getElementById("export-json-btn"),
    importJsonBtn: document.getElementById("import-json-btn"),
    importJsonInput: document.getElementById("import-json-input"),
    restoreSampleBtn: document.getElementById("restore-sample-btn"),
    clearAllBtn: document.getElementById("clear-all-btn"),

    // Footer
    footerRecordCount: document.getElementById("footer-record-count"),

    // Drawer
    drawerBackdrop: document.getElementById("drawer-backdrop"),
    drawer: document.getElementById("student-drawer"),
    drawerStudentId: document.getElementById("drawer-student-id"),
    drawerStudentName: document.getElementById("drawer-student-name"),
    drawerCloseBtn: document.getElementById("drawer-close-btn"),
    drawerBody: document.getElementById("drawer-body"),
    drawerStatusSelect: document.getElementById("drawer-status-select"),
    drawerPrintBtn: document.getElementById("drawer-print-btn"),
    drawerEditBtn: document.getElementById("drawer-edit-btn"),
    drawerDeleteBtn: document.getElementById("drawer-delete-btn"),

    // Confirm modal
    confirmBackdrop: document.getElementById("confirm-backdrop"),
    confirmTitle: document.getElementById("confirm-title"),
    confirmMessage: document.getElementById("confirm-message"),
    confirmCancelBtn: document.getElementById("confirm-cancel-btn"),
    confirmOkBtn: document.getElementById("confirm-ok-btn"),

    // Import modal
    importBackdrop: document.getElementById("import-backdrop"),
    importSummary: document.getElementById("import-summary"),
    importCancelBtn: document.getElementById("import-cancel-btn"),
    importMergeBtn: document.getElementById("import-merge-btn"),
    importReplaceBtn: document.getElementById("import-replace-btn"),

    // Toast & Print
    toastRegion: document.getElementById("toast-region"),
    printSlip: document.getElementById("print-slip"),
  };

  /* ========================================================================
     Utilities & Sanitization
     ======================================================================== */

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showStorageWarning(message) {
    dom.storageBannerText.textContent = message;
    dom.storageBanner.hidden = false;
  }

  function formatDate(iso) {
    if (!iso) return "—";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  }

  function formatDateFull(dateStr) {
    if (!dateStr) return "—";
    const parts = dateStr.split("-").map(Number);
    if (parts.length !== 3) return dateStr;
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    if (Number.isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  }

  function formatGpa(gpa) {
    if (gpa === null || gpa === undefined || gpa === "" || Number.isNaN(Number(gpa))) {
      return "—";
    }
    return Number(gpa).toFixed(2);
  }

  function statusClass(status) {
    return "status-label status-" + String(status || "").toLowerCase();
  }

  function generateNextId() {
    const year = "2026";
    let maxNum = 0;
    const pattern = /^STU-\d{4}-(\d+)$/i;
    state.students.forEach((s) => {
      const m = String(s.id || "").match(pattern);
      if (m) {
        const n = parseInt(m[1], 10);
        if (n > maxNum) maxNum = n;
      }
    });
    let candidate;
    do {
      maxNum += 1;
      candidate = `STU-${year}-${String(maxNum).padStart(4, "0")}`;
    } while (state.students.some((s) => s.id.toLowerCase() === candidate.toLowerCase()));
    return candidate;
  }

  function csvCell(value) {
    let str = String(value ?? "");
    // Mitigate spreadsheet formula injection when opened in Excel/Sheets
    if (/^[=+\-@\t\r]/.test(str)) {
      str = "'" + str;
    }
    if (/[",\n\r]/.test(str)) {
      str = '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function sanitizeRecord(raw) {
    if (!raw || typeof raw !== "object") return null;
    const id = String(raw.id || "").trim();
    const fullName = String(raw.fullName || "").trim();
    const email = String(raw.email || "").trim().toLowerCase();
    const dob = String(raw.dob || "").trim();
    const department = DEPARTMENTS.includes(raw.department) ? raw.department : "";
    if (!id || !fullName || !email || !dob || !department) return null;

    const gpaVal =
      raw.gpa === null || raw.gpa === undefined || raw.gpa === ""
        ? null
        : Math.max(0, Math.min(4, Number(raw.gpa)));
    const creditsVal =
      raw.credits === null || raw.credits === undefined || raw.credits === ""
        ? null
        : Math.max(0, Math.min(200, Math.round(Number(raw.credits))));

    const nowIso = new Date().toISOString();
    return {
      id: id.slice(0, 24),
      fullName: fullName.slice(0, 80),
      email: email.slice(0, 120),
      phone: String(raw.phone || "").trim().slice(0, 28),
      dob,
      gender: ["Prefer not to say", "Female", "Male", "Non-binary"].includes(raw.gender)
        ? raw.gender
        : "Prefer not to say",
      department,
      program: PROGRAMS.includes(raw.program) ? raw.program : "B.Sc.",
      year: YEARS.includes(raw.year) ? raw.year : "1st Year",
      semester: SEMESTERS.includes(raw.semester) ? raw.semester : "Fall 2026",
      status: ALL_STATUSES.includes(raw.status) ? raw.status : "Active",
      gpa: Number.isNaN(gpaVal) ? null : gpaVal,
      credits: Number.isNaN(creditsVal) ? null : creditsVal,
      advisor: String(raw.advisor || "").trim().slice(0, 80),
      address: String(raw.address || "").trim().slice(0, 180),
      guardianName: String(raw.guardianName || "").trim().slice(0, 80),
      guardianPhone: String(raw.guardianPhone || "").trim().slice(0, 28),
      notes: String(raw.notes || "").trim().slice(0, 600),
      courses: Array.isArray(raw.courses)
        ? Array.from(new Set(raw.courses.map((c) => String(c).trim()).filter(Boolean))).slice(0, MAX_COURSES)
        : [],
      registeredAt: typeof raw.registeredAt === "string" && raw.registeredAt ? raw.registeredAt : nowIso,
      updatedAt: typeof raw.updatedAt === "string" && raw.updatedAt ? raw.updatedAt : nowIso,
    };
  }

  /* ========================================================================
     Local Storage Persistence
     ======================================================================== */

  function loadStudents() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === null) {
        const seeded = createSampleStudents();
        state.students = seeded;
        saveStudents();
        return;
      }
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        state.students = parsed.map(sanitizeRecord).filter(Boolean);
      } else {
        throw new Error("Stored data is not an array.");
      }
    } catch (err) {
      state.students = createSampleStudents();
      showStorageWarning(
        "Browser Local Storage could not be read. Changes may not persist after closing this tab."
      );
    }
  }

  function saveStudents() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.students));
    } catch (err) {
      showStorageWarning(
        "Unable to save changes to browser Local Storage (storage may be disabled or full)."
      );
    }
  }

  function getStorageUsageKb() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || "";
      const bytes = new Blob([raw]).size;
      return (bytes / 1024).toFixed(1) + " KB used";
    } catch {
      return "Unavailable";
    }
  }

  function loadTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "dark" || saved === "light") {
        applyTheme(saved);
        return;
      }
    } catch {
      // ignore storage errors
    }
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    dom.themeToggleBtn.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }

  /* ========================================================================
     Toast Notifications (with optional Undo)
     ======================================================================== */

  function showToast(message, options = {}) {
    if (state.toastTimer) {
      clearTimeout(state.toastTimer);
      state.toastTimer = null;
    }
    dom.toastRegion.innerHTML = "";

    const toast = document.createElement("div");
    toast.className = "toast" + (options.error ? " is-error" : "");

    const text = document.createElement("span");
    text.textContent = message;
    toast.appendChild(text);

    if (typeof options.onUndo === "function") {
      const undoBtn = document.createElement("button");
      undoBtn.type = "button";
      undoBtn.className = "toast-undo";
      undoBtn.textContent = "Undo";
      undoBtn.addEventListener("click", () => {
        options.onUndo();
        toast.remove();
        if (state.toastTimer) clearTimeout(state.toastTimer);
      });
      toast.appendChild(undoBtn);
    }

    dom.toastRegion.appendChild(toast);
    state.toastTimer = setTimeout(() => {
      toast.remove();
    }, options.duration || (options.onUndo ? 6000 : 3400));
  }

  /* ========================================================================
     Confirmation Modal
     ======================================================================== */

  let confirmCallback = null;

  function openConfirm({ title, message, confirmLabel = "Confirm", danger = true, onConfirm }) {
    state.lastFocusedElement = document.activeElement;
    dom.confirmTitle.textContent = title;
    dom.confirmMessage.textContent = message;
    dom.confirmOkBtn.textContent = confirmLabel;
    dom.confirmOkBtn.className = danger ? "btn btn-danger" : "btn btn-primary";
    confirmCallback = onConfirm;
    dom.confirmBackdrop.hidden = false;
    dom.confirmCancelBtn.focus();
  }

  function closeConfirm() {
    dom.confirmBackdrop.hidden = true;
    confirmCallback = null;
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
      state.lastFocusedElement = null;
    }
  }

  /* ========================================================================
     Navigation & Views
     ======================================================================== */

  function switchView(viewName, options = {}) {
    if (!dom.views[viewName]) viewName = "directory";
    state.view = viewName;

    Object.entries(dom.views).forEach(([key, el]) => {
      const active = key === viewName;
      el.hidden = !active;
      el.classList.toggle("is-active", active);
    });

    dom.navLinks.forEach((link) => {
      const isMatch = link.getAttribute("data-nav") === viewName;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    // Close mobile menu
    dom.mobileNav.hidden = true;
    dom.mobileMenuBtn.setAttribute("aria-expanded", "false");

    if (!options.keepHash) {
      const targetHash = "#" + viewName;
      if (window.location.hash !== targetHash) {
        history.replaceState(null, "", targetHash);
      }
    }

    if (viewName === "register" && !options.editing) {
      resetFormToCreate();
    }

    renderAll();

    if (options.focusSearch) {
      dom.searchInput.focus();
    } else if (viewName === "register" && !options.skipFocus) {
      setTimeout(() => dom.fields.fullName.focus(), 40);
    } else if (!options.skipScroll) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  /* ========================================================================
     Filtering & Sorting
     ======================================================================== */

  function getDirectoryStudents() {
    return state.students.filter((s) => DIRECTORY_STATUSES.has(s.status));
  }

  function getArchivedStudents() {
    return state.students.filter((s) => ARCHIVED_STATUSES.has(s.status));
  }

  function hasActiveDirectoryFilters() {
    return (
      state.filters.search.trim() !== "" ||
      state.filters.status !== "all" ||
      state.filters.department !== "all" ||
      state.filters.year !== "all"
    );
  }

  function getFilteredDirectoryStudents() {
    const query = state.filters.search.trim().toLowerCase();
    const list = getDirectoryStudents().filter((s) => {
      if (state.filters.status !== "all" && s.status !== state.filters.status) return false;
      if (state.filters.department !== "all" && s.department !== state.filters.department) return false;
      if (state.filters.year !== "all" && s.year !== state.filters.year) return false;
      if (query) {
        const courseText = (s.courses || [])
          .map((code) => {
            const c = COURSE_LOOKUP[code];
            return c ? `${c.code} ${c.title}` : code;
          })
          .join(" ");
        const haystack = [
          s.id,
          s.fullName,
          s.email,
          s.department,
          s.program,
          s.year,
          s.advisor,
          s.status,
          courseText,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const { field, dir } = state.sort;
    const factor = dir === "asc" ? 1 : -1;

    list.sort((a, b) => {
      let cmp = 0;
      if (field === "gpa") {
        const av = a.gpa === null ? -1 : a.gpa;
        const bv = b.gpa === null ? -1 : b.gpa;
        cmp = av - bv;
      } else if (field === "year") {
        cmp = (YEAR_ORDER[a.year] ?? 99) - (YEAR_ORDER[b.year] ?? 99);
      } else if (field === "status") {
        cmp = (STATUS_ORDER[a.status] ?? 99) - (STATUS_ORDER[b.status] ?? 99);
      } else if (field === "registeredAt") {
        cmp = new Date(a.registeredAt).getTime() - new Date(b.registeredAt).getTime();
      } else {
        cmp = String(a[field] || "").localeCompare(String(b[field] || ""), undefined, {
          numeric: true,
          sensitivity: "base",
        });
      }
      return cmp * factor;
    });

    return list;
  }

  /* ========================================================================
     Render Functions
     ======================================================================== */

  function renderAll() {
    renderMetrics();
    renderDirectoryTable();
    renderDepartmentsView();
    renderArchiveView();
    dom.footerRecordCount.textContent = `${state.students.length} total ${state.students.length === 1 ? "record" : "records"}`;
    dom.storageUsageLabel.textContent = getStorageUsageKb();
  }

  function renderMetrics() {
    const directory = getDirectoryStudents();
    const archived = getArchivedStudents();
    const activeCount = directory.filter((s) => s.status === "Active").length;
    const pendingCount = directory.filter((s) => s.status === "Pending" || s.status === "Waitlisted").length;
    const graded = directory.filter((s) => s.gpa !== null && !Number.isNaN(Number(s.gpa)));
    const meanGpa =
      graded.length > 0
        ? (graded.reduce((sum, s) => sum + Number(s.gpa), 0) / graded.length).toFixed(2)
        : "—";
    const activePct = directory.length > 0 ? Math.round((activeCount / directory.length) * 100) : 0;

    dom.metricTotal.textContent = String(directory.length);
    dom.metricTotalNote.textContent =
      archived.length > 0 ? `${archived.length} archived separately` : "Current enrollment list";

    dom.metricActive.textContent = String(activeCount);
    dom.metricActiveNote.textContent = `${activePct}% of active directory`;

    dom.metricPending.textContent = String(pendingCount);
    dom.metricPendingNote.textContent =
      pendingCount === 0 ? "No pending clearances" : "Awaiting final clearance";

    dom.metricGpa.textContent = meanGpa;
    dom.metricGpaNote.textContent =
      graded.length > 0
        ? `Across ${graded.length} graded ${graded.length === 1 ? "student" : "students"}`
        : "No GPA entries yet";
  }

  function renderDirectoryTable() {
    const directoryAll = getDirectoryStudents();
    const filtered = getFilteredDirectoryStudents();
    const filtersOn = hasActiveDirectoryFilters();

    // Update filter UI states
    dom.searchClearBtn.hidden = dom.searchInput.value.length === 0;
    dom.clearFiltersBtn.hidden = !filtersOn;

    dom.statusFilterBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-status-filter") === state.filters.status);
    });

    // Update sort aria indicators
    document.querySelectorAll("#students-table thead th[aria-sort]").forEach((th) => {
      const btn = th.querySelector("[data-sort]");
      if (btn && btn.getAttribute("data-sort") === state.sort.field) {
        th.setAttribute("aria-sort", state.sort.dir === "asc" ? "ascending" : "descending");
      } else {
        th.setAttribute("aria-sort", "none");
      }
    });

    // Clean up selected IDs that are no longer in directory
    const validIds = new Set(directoryAll.map((s) => s.id));
    for (const id of state.selectedIds) {
      if (!validIds.has(id)) state.selectedIds.delete(id);
    }

    // Pagination calculation
    const pageSize = state.pagination.pageSize;
    const totalFiltered = filtered.length;
    const totalPages = pageSize === Infinity ? 1 : Math.max(1, Math.ceil(totalFiltered / pageSize));
    if (state.pagination.page > totalPages) state.pagination.page = totalPages;
    if (state.pagination.page < 1) state.pagination.page = 1;

    const startIdx = pageSize === Infinity ? 0 : (state.pagination.page - 1) * pageSize;
    const pageRows = pageSize === Infinity ? filtered : filtered.slice(startIdx, startIdx + pageSize);

    // Handle empty states
    if (totalFiltered === 0) {
      dom.tableWrap.hidden = true;
      dom.tableFooter.hidden = true;
      dom.directoryEmpty.hidden = false;

      if (directoryAll.length === 0) {
        dom.directoryEmptyTitle.textContent = "No active students registered";
        dom.directoryEmptyText.textContent =
          "Register a new student to begin building the academic directory, or load the sample roster.";
        dom.emptyRegisterBtn.hidden = false;
        dom.emptyClearFiltersBtn.hidden = true;
        dom.emptyRestoreSampleBtn.hidden = false;
      } else {
        dom.directoryEmptyTitle.textContent = "No matching records";
        dom.directoryEmptyText.textContent =
          "No students match the current search and filter criteria. Adjust or clear filters to see all records.";
        dom.emptyRegisterBtn.hidden = true;
        dom.emptyClearFiltersBtn.hidden = false;
        dom.emptyRestoreSampleBtn.hidden = true;
      }
      renderBulkBar();
      return;
    }

    dom.tableWrap.hidden = false;
    dom.tableFooter.hidden = false;
    dom.directoryEmpty.hidden = true;

    // Build rows safely with escaped values
    const rowsHtml = pageRows
      .map((s) => {
        const isSelected = state.selectedIds.has(s.id);
        return `
          <tr class="${isSelected ? "is-selected" : ""}" data-student-row="${escapeHtml(s.id)}">
            <td class="col-check">
              <input type="checkbox" class="row-checkbox" data-select-id="${escapeHtml(s.id)}" aria-label="Select ${escapeHtml(s.fullName)}" ${isSelected ? "checked" : ""} />
            </td>
            <td class="col-id tabular">${escapeHtml(s.id)}</td>
            <td class="col-name">
              <button type="button" class="student-name-btn" data-action="view" data-id="${escapeHtml(s.id)}">${escapeHtml(s.fullName)}</button>
              <span class="cell-sub">${escapeHtml(s.email)}</span>
            </td>
            <td class="col-dept">
              <span>${escapeHtml(s.department)}</span>
              <span class="cell-sub">${escapeHtml(s.program)} · ${escapeHtml(s.semester)}</span>
            </td>
            <td class="col-year">${escapeHtml(s.year)}</td>
            <td class="col-num tabular">${escapeHtml(formatGpa(s.gpa))}</td>
            <td class="col-status">
              <span class="${statusClass(s.status)}">${escapeHtml(s.status)}</span>
            </td>
            <td class="col-date tabular">${escapeHtml(formatDate(s.registeredAt))}</td>
            <td class="col-actions">
              <div class="row-actions">
                <button type="button" class="row-action-btn" data-action="edit" data-id="${escapeHtml(s.id)}">Edit</button>
                <button type="button" class="row-action-btn is-danger" data-action="delete" data-id="${escapeHtml(s.id)}">Delete</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");

    dom.studentsTbody.innerHTML = rowsHtml;

    // Header select-all checkbox state
    const allVisibleSelected = pageRows.length > 0 && pageRows.every((s) => state.selectedIds.has(s.id));
    const someVisibleSelected = pageRows.some((s) => state.selectedIds.has(s.id));
    dom.selectAllCheckbox.checked = allVisibleSelected;
    dom.selectAllCheckbox.indeterminate = !allVisibleSelected && someVisibleSelected;

    // Pagination footer
    const endIdx = Math.min(startIdx + pageRows.length, totalFiltered);
    dom.paginationInfo.textContent = `Showing ${startIdx + 1}–${endIdx} of ${totalFiltered}`;
    dom.pageIndicator.textContent = `Page ${state.pagination.page} of ${totalPages}`;
    dom.prevPageBtn.disabled = state.pagination.page <= 1;
    dom.nextPageBtn.disabled = state.pagination.page >= totalPages;
    dom.paginationControls.hidden = pageSize === Infinity || totalPages <= 1;

    renderBulkBar();
  }

  function renderBulkBar() {
    const count = state.selectedIds.size;
    dom.bulkBar.hidden = count === 0;
    dom.bulkCount.textContent = `${count} ${count === 1 ? "student" : "students"} selected`;
  }

  function renderDepartmentsView() {
    const all = state.students;
    const directory = getDirectoryStudents();
    dom.deptSummaryCaption.textContent = `${directory.length} active-directory ${directory.length === 1 ? "student" : "students"} across ${DEPARTMENTS.length} departments`;

    const maxDeptCount = Math.max(
      1,
      ...DEPARTMENTS.map((dept) => directory.filter((s) => s.department === dept).length)
    );

    const deptHtml = DEPARTMENTS.map((dept) => {
      const members = directory.filter((s) => s.department === dept);
      const active = members.filter((s) => s.status === "Active").length;
      const pending = members.length - active;
      const graded = members.filter((s) => s.gpa !== null);
      const avgGpa =
        graded.length > 0
          ? (graded.reduce((sum, s) => sum + Number(s.gpa), 0) / graded.length).toFixed(2)
          : "—";
      const pct = Math.round((members.length / maxDeptCount) * 100);
      const courseCount = DEPARTMENT_CATALOG[dept].length;

      return `
        <button type="button" class="dept-row" data-jump-dept="${escapeHtml(dept)}">
          <div>
            <span class="dept-row-name">${escapeHtml(dept)}</span>
            <span class="dept-row-sub">${courseCount} offered courses · ${active} active, ${pending} pending</span>
          </div>
          <div class="bar-track" aria-hidden="true">
            <div class="bar-fill" style="width: ${pct}%"></div>
          </div>
          <div class="dept-stat">
            <span class="dept-stat-val tabular">${members.length}</span>
            <span class="dept-stat-lbl">Students</span>
          </div>
          <div class="dept-stat">
            <span class="dept-stat-val tabular">${avgGpa}</span>
            <span class="dept-stat-lbl">Mean GPA</span>
          </div>
          <div class="dept-stat">
            <span class="dept-stat-val tabular">${directory.length ? Math.round((members.length / directory.length) * 100) : 0}%</span>
            <span class="dept-stat-lbl">Share</span>
          </div>
        </button>
      `;
    }).join("");

    dom.deptBreakdownList.innerHTML = deptHtml;

    // Academic standing breakdown (directory)
    const maxYear = Math.max(1, ...YEARS.map((y) => directory.filter((s) => s.year === y).length));
    dom.yearBreakdownList.innerHTML = YEARS.map((year) => {
      const count = directory.filter((s) => s.year === year).length;
      const pct = Math.round((count / maxYear) * 100);
      return `
        <div>
          <div class="bar-item-head">
            <span class="bar-item-label">${escapeHtml(year)}</span>
            <span class="bar-item-value tabular">${count} ${count === 1 ? "student" : "students"}</span>
          </div>
          <div class="bar-track" aria-hidden="true">
            <div class="bar-fill bar-fill-alt" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    }).join("");

    // Degree program breakdown (all records)
    const maxProg = Math.max(1, ...PROGRAMS.map((p) => all.filter((s) => s.program === p).length));
    dom.programBreakdownList.innerHTML = PROGRAMS.map((prog) => {
      const count = all.filter((s) => s.program === prog).length;
      const pct = Math.round((count / maxProg) * 100);
      return `
        <div>
          <div class="bar-item-head">
            <span class="bar-item-label">${escapeHtml(prog)}</span>
            <span class="bar-item-value tabular">${count} total</span>
          </div>
          <div class="bar-track" aria-hidden="true">
            <div class="bar-fill" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderArchiveView() {
    const allArchived = getArchivedStudents();
    const filter = state.filters.archiveStatus;
    const filtered = allArchived
      .filter((s) => filter === "all" || s.status === filter)
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

    dom.archiveFilterBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-archive-filter") === filter);
    });

    dom.archiveCountLabel.textContent = `${filtered.length} ${filtered.length === 1 ? "record" : "records"}`;

    if (filtered.length === 0) {
      dom.archiveTableWrap.hidden = true;
      dom.archiveEmpty.hidden = false;
      return;
    }

    dom.archiveTableWrap.hidden = false;
    dom.archiveEmpty.hidden = true;

    dom.archiveTbody.innerHTML = filtered
      .map(
        (s) => `
        <tr>
          <td class="col-id tabular">${escapeHtml(s.id)}</td>
          <td class="col-name">
            <button type="button" class="student-name-btn" data-action="view" data-id="${escapeHtml(s.id)}">${escapeHtml(s.fullName)}</button>
            <span class="cell-sub">${escapeHtml(s.email)}</span>
          </td>
          <td class="col-dept">${escapeHtml(s.department)}</td>
          <td class="col-year">${escapeHtml(s.year)}</td>
          <td class="col-status"><span class="${statusClass(s.status)}">${escapeHtml(s.status)}</span></td>
          <td class="col-date tabular">${escapeHtml(formatDate(s.updatedAt))}</td>
          <td class="col-actions">
            <div class="row-actions">
              <button type="button" class="row-action-btn" data-action="restore" data-id="${escapeHtml(s.id)}">Restore</button>
              <button type="button" class="row-action-btn is-danger" data-action="delete" data-id="${escapeHtml(s.id)}">Delete</button>
            </div>
          </td>
        </tr>
      `
      )
      .join("");
  }

  /* ========================================================================
     Registration Form & Validation
     ======================================================================== */

  let selectedCourses = [];

  function populateDepartmentSelects() {
    const filterOpts = ['<option value="all">All Departments</option>'];
    const formOpts = ['<option value="">Select department…</option>'];
    DEPARTMENTS.forEach((dept) => {
      filterOpts.push(`<option value="${escapeHtml(dept)}">${escapeHtml(dept)}</option>`);
      formOpts.push(`<option value="${escapeHtml(dept)}">${escapeHtml(dept)}</option>`);
    });
    dom.filterDepartment.innerHTML = filterOpts.join("");
    dom.fields.department.innerHTML = formOpts.join("");
  }

  function renderCourseSelector() {
    const dept = dom.fields.department.value;
    const deptCourses = DEPARTMENT_CATALOG[dept] || [];

    // Include any already-selected courses from other departments so editing never silently drops them
    const extraCourses = selectedCourses
      .filter((code) => !deptCourses.some((c) => c.code === code))
      .map((code) => COURSE_LOOKUP[code] || { code, title: "Elective Course", credits: 3 });

    const allOptions = [...deptCourses, ...extraCourses];

    if (allOptions.length === 0) {
      dom.courseSelector.innerHTML =
        '<p class="muted-text" style="grid-column: 1 / -1;">Choose a department above to view available term courses.</p>';
      dom.selectedCoursesCount.textContent = `0 of ${MAX_COURSES} courses selected`;
      return;
    }

    dom.courseSelector.innerHTML = allOptions
      .map((c) => {
        const checked = selectedCourses.includes(c.code);
        return `
          <label class="course-option ${checked ? "is-checked" : ""}">
            <input type="checkbox" value="${escapeHtml(c.code)}" ${checked ? "checked" : ""} />
            <span>
              <span class="course-code">${escapeHtml(c.code)}</span>
              <span class="course-title">${escapeHtml(c.title)}</span>
              <span class="course-credits">${c.credits} credits</span>
            </span>
          </label>
        `;
      })
      .join("");

    const totalCredits = selectedCourses.reduce((sum, code) => {
      const info = COURSE_LOOKUP[code];
      return sum + (info ? info.credits : 3);
    }, 0);
    dom.selectedCoursesCount.textContent = `${selectedCourses.length} of ${MAX_COURSES} courses selected · ${totalCredits} credits`;
  }

  function clearFormErrors() {
    state.touchedFields.clear();
    dom.formAlert.hidden = true;
    dom.formAlertList.innerHTML = "";
    dom.errorCourses.textContent = "";
    Object.keys(dom.fields).forEach((name) => {
      dom.fields[name].removeAttribute("aria-invalid");
      const errEl = document.getElementById("error-" + name);
      if (errEl) errEl.textContent = "";
    });
  }

  function resetFormToCreate() {
    state.editingId = null;
    dom.form.reset();
    selectedCourses = [];
    clearFormErrors();
    dom.registerHeading.textContent = "New Student Registration";
    dom.registerSubtitle.textContent =
      "Complete the enrollment record below. Required fields are marked with an asterisk.";
    dom.formSubmitBtn.textContent = "Save Registration";
    dom.formResetBtn.textContent = "Reset Form";
    dom.fields.id.value = generateNextId();
    dom.fields.status.value = "Active";
    dom.fields.program.value = "B.Sc.";
    dom.fields.year.value = "1st Year";
    dom.fields.semester.value = "Fall 2026";
    dom.fields.gender.value = "Prefer not to say";
    renderCourseSelector();
  }

  function openFormForEdit(studentId) {
    const student = state.students.find((s) => s.id === studentId);
    if (!student) return;
    closeDrawer();
    state.editingId = student.id;
    clearFormErrors();

    dom.registerHeading.textContent = `Edit Student — ${student.fullName}`;
    dom.registerSubtitle.textContent = `Updating record ${student.id}. Registered ${formatDate(student.registeredAt)}.`;
    dom.formSubmitBtn.textContent = "Update Record";
    dom.formResetBtn.textContent = "Revert Changes";

    Object.keys(dom.fields).forEach((key) => {
      const val = student[key];
      dom.fields[key].value = val === null || val === undefined ? "" : String(val);
    });

    selectedCourses = Array.isArray(student.courses) ? [...student.courses] : [];
    renderCourseSelector();
    switchView("register", { editing: true });
  }

  function validateField(name) {
    const el = dom.fields[name];
    if (!el) return "";
    const val = el.value.trim();

    if (name === "id") {
      if (!val) return "Student ID is required.";
      if (!/^[A-Za-z0-9][A-Za-z0-9-]{2,23}$/.test(val)) {
        return "Use 3–24 letters, numbers, or hyphens (e.g., STU-2026-0013).";
      }
      const duplicate = state.students.some(
        (s) => s.id.toLowerCase() === val.toLowerCase() && s.id !== state.editingId
      );
      if (duplicate) return `Student ID ${val} is already assigned to another student.`;
    }

    if (name === "fullName") {
      if (!val) return "Full name is required.";
      if (val.length < 2) return "Enter at least 2 characters.";
    }

    if (name === "email") {
      if (!val) return "Email address is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
        return "Enter a valid email address (e.g., name@northbridge.edu).";
      }
      const duplicate = state.students.some(
        (s) => s.email.toLowerCase() === val.toLowerCase() && s.id !== state.editingId
      );
      if (duplicate) return "Another student is already registered with this email address.";
    }

    if (name === "phone" || name === "guardianPhone") {
      if (val) {
        if (!/^[+\d()\s.-]+$/.test(val)) return "Use digits, spaces, parentheses, +, or hyphens only.";
        const digits = val.replace(/\D/g, "");
        if (digits.length < 7 || digits.length > 15) return "Phone number should contain 7 to 15 digits.";
      }
    }

    if (name === "dob") {
      if (!val) return "Date of birth is required.";
      const d = new Date(val + "T00:00:00");
      if (Number.isNaN(d.getTime())) return "Enter a valid date.";
      const today = new Date();
      let age = today.getFullYear() - d.getFullYear();
      const m = today.getMonth() - d.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < d.getDate())) age -= 1;
      if (d > today) return "Date of birth cannot be in the future.";
      if (age < 14 || age > 100) return "Student age must be between 14 and 100 years.";
    }

    if (name === "department" && !val) return "Select an academic department.";
    if (name === "program" && !val) return "Select a degree program.";
    if (name === "year" && !val) return "Select academic standing.";
    if (name === "semester" && !val) return "Select an entry term.";
    if (name === "status" && !val) return "Select an enrollment status.";

    if (name === "gpa" && val !== "") {
      const n = Number(val);
      if (Number.isNaN(n) || n < 0 || n > 4) return "GPA must be a number between 0.00 and 4.00.";
    }

    if (name === "credits" && val !== "") {
      const n = Number(val);
      if (Number.isNaN(n) || !Number.isInteger(n) || n < 0 || n > 200) {
        return "Completed credits must be a whole number between 0 and 200.";
      }
    }

    return "";
  }

  function applyFieldError(name, message) {
    const el = dom.fields[name];
    const errEl = document.getElementById("error-" + name);
    if (message) {
      el.setAttribute("aria-invalid", "true");
      if (errEl) errEl.textContent = message;
    } else {
      el.removeAttribute("aria-invalid");
      if (errEl) errEl.textContent = "";
    }
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    const fieldNames = Object.keys(dom.fields);
    const errors = [];

    fieldNames.forEach((name) => {
      state.touchedFields.add(name);
      const msg = validateField(name);
      applyFieldError(name, msg);
      if (msg) errors.push({ name, msg });
    });

    if (selectedCourses.length > MAX_COURSES) {
      dom.errorCourses.textContent = `Select no more than ${MAX_COURSES} courses.`;
      errors.push({ name: "courses", msg: `Select no more than ${MAX_COURSES} courses.` });
    } else {
      dom.errorCourses.textContent = "";
    }

    if (errors.length > 0) {
      dom.formAlertTitle.textContent = `Please fix ${errors.length} ${errors.length === 1 ? "issue" : "issues"} before saving:`;
      dom.formAlertList.innerHTML = errors.map((e) => `<li>${escapeHtml(e.msg)}</li>`).join("");
      dom.formAlert.hidden = false;
      const firstField = dom.fields[errors[0].name];
      if (firstField) {
        firstField.scrollIntoView({ behavior: "smooth", block: "center" });
        firstField.focus();
      }
      return;
    }

    dom.formAlert.hidden = true;
    const nowIso = new Date().toISOString();
    const existing = state.editingId
      ? state.students.find((s) => s.id === state.editingId)
      : null;

    const record = {
      id: dom.fields.id.value.trim(),
      fullName: dom.fields.fullName.value.trim(),
      email: dom.fields.email.value.trim().toLowerCase(),
      phone: dom.fields.phone.value.trim(),
      dob: dom.fields.dob.value.trim(),
      gender: dom.fields.gender.value,
      address: dom.fields.address.value.trim(),
      department: dom.fields.department.value,
      program: dom.fields.program.value,
      year: dom.fields.year.value,
      semester: dom.fields.semester.value,
      status: dom.fields.status.value,
      advisor: dom.fields.advisor.value.trim(),
      gpa: dom.fields.gpa.value.trim() === "" ? null : Number(Number(dom.fields.gpa.value).toFixed(2)),
      credits: dom.fields.credits.value.trim() === "" ? null : Math.round(Number(dom.fields.credits.value)),
      guardianName: dom.fields.guardianName.value.trim(),
      guardianPhone: dom.fields.guardianPhone.value.trim(),
      notes: dom.fields.notes.value.trim(),
      courses: [...selectedCourses],
      registeredAt: existing ? existing.registeredAt : nowIso,
      updatedAt: nowIso,
    };

    if (existing) {
      const idx = state.students.findIndex((s) => s.id === state.editingId);
      if (idx !== -1) state.students[idx] = record;
      if (state.selectedIds.has(state.editingId) && state.editingId !== record.id) {
        state.selectedIds.delete(state.editingId);
        state.selectedIds.add(record.id);
      }
      saveStudents();
      showToast(`Updated ${record.fullName} (${record.id}).`);
    } else {
      state.students.unshift(record);
      saveStudents();
      showToast(`Registered ${record.fullName} (${record.id}).`);
    }

    const destination = ARCHIVED_STATUSES.has(record.status) ? "archive" : "directory";
    state.editingId = null;
    switchView(destination);
  }

  /* ========================================================================
     Student Detail Drawer & Printable Slip
     ======================================================================== */

  function openDrawer(studentId) {
    const s = state.students.find((item) => item.id === studentId);
    if (!s) return;
    state.lastFocusedElement = document.activeElement;
    state.activeDrawerId = s.id;

    dom.drawerStudentId.textContent = s.id;
    dom.drawerStudentName.textContent = s.fullName;
    dom.drawerStatusSelect.value = s.status;

    const courseItems = (s.courses || []).map((code) => {
      const c = COURSE_LOOKUP[code];
      return c
        ? `<div class="detail-course-row"><span><strong class="tabular">${escapeHtml(c.code)}</strong> · ${escapeHtml(c.title)}</span><span class="muted-text tabular">${c.credits} cr</span></div>`
        : `<div class="detail-course-row"><span class="tabular">${escapeHtml(code)}</span><span class="muted-text">Course</span></div>`;
    });

    const totalCredits = (s.courses || []).reduce((sum, code) => {
      const c = COURSE_LOOKUP[code];
      return sum + (c ? c.credits : 3);
    }, 0);

    dom.drawerBody.innerHTML = `
      <div>
        <h3 class="detail-section-title">Academic Summary</h3>
        <div class="detail-grid">
          <div>
            <span class="detail-label">Enrollment Status</span>
            <span class="detail-value ${statusClass(s.status)}">${escapeHtml(s.status)}</span>
          </div>
          <div>
            <span class="detail-label">Department</span>
            <span class="detail-value">${escapeHtml(s.department)}</span>
          </div>
          <div>
            <span class="detail-label">Degree Program</span>
            <span class="detail-value">${escapeHtml(s.program)}</span>
          </div>
          <div>
            <span class="detail-label">Standing &amp; Term</span>
            <span class="detail-value">${escapeHtml(s.year)} · ${escapeHtml(s.semester)}</span>
          </div>
          <div>
            <span class="detail-label">Cumulative GPA</span>
            <span class="detail-value tabular">${escapeHtml(formatGpa(s.gpa))}</span>
          </div>
          <div>
            <span class="detail-label">Completed Credits</span>
            <span class="detail-value tabular">${s.credits === null || s.credits === undefined ? "—" : escapeHtml(s.credits)}</span>
          </div>
          <div class="detail-item-full">
            <span class="detail-label">Faculty Advisor</span>
            <span class="detail-value">${escapeHtml(s.advisor || "Unassigned")}</span>
          </div>
        </div>
      </div>

      <div>
        <h3 class="detail-section-title">Enrolled Courses (${(s.courses || []).length} · ${totalCredits} credits)</h3>
        <div class="detail-courses">
          ${
            courseItems.length > 0
              ? courseItems.join("")
              : '<span class="muted-text">No courses selected for this term.</span>'
          }
        </div>
      </div>

      <div>
        <h3 class="detail-section-title">Contact &amp; Personal Information</h3>
        <div class="detail-grid">
          <div class="detail-item-full">
            <span class="detail-label">Email Address</span>
            <span class="detail-value">${escapeHtml(s.email)}</span>
          </div>
          <div>
            <span class="detail-label">Phone Number</span>
            <span class="detail-value">${escapeHtml(s.phone || "—")}</span>
          </div>
          <div>
            <span class="detail-label">Date of Birth</span>
            <span class="detail-value">${escapeHtml(formatDateFull(s.dob))}</span>
          </div>
          <div>
            <span class="detail-label">Gender</span>
            <span class="detail-value">${escapeHtml(s.gender || "Prefer not to say")}</span>
          </div>
          <div>
            <span class="detail-label">Registered</span>
            <span class="detail-value tabular">${escapeHtml(formatDate(s.registeredAt))}</span>
          </div>
          <div class="detail-item-full">
            <span class="detail-label">Residential Address</span>
            <span class="detail-value">${escapeHtml(s.address || "—")}</span>
          </div>
        </div>
      </div>

      <div>
        <h3 class="detail-section-title">Emergency Contact &amp; Notes</h3>
        <div class="detail-grid">
          <div>
            <span class="detail-label">Emergency Contact</span>
            <span class="detail-value">${escapeHtml(s.guardianName || "—")}</span>
          </div>
          <div>
            <span class="detail-label">Contact Phone</span>
            <span class="detail-value">${escapeHtml(s.guardianPhone || "—")}</span>
          </div>
          <div class="detail-item-full">
            <span class="detail-label">Registrar Notes</span>
            <span class="detail-value">${escapeHtml(s.notes || "No remarks recorded.")}</span>
          </div>
        </div>
      </div>
    `;

    dom.drawerBackdrop.hidden = false;
    dom.drawer.hidden = false;
    document.body.style.overflow = "hidden";
    dom.drawerCloseBtn.focus();
  }

  function closeDrawer() {
    if (dom.drawer.hidden) return;
    dom.drawerBackdrop.hidden = true;
    dom.drawer.hidden = true;
    document.body.style.overflow = "";
    state.activeDrawerId = null;
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
      state.lastFocusedElement = null;
    }
  }

  function printStudentSlip(studentId) {
    const s = state.students.find((item) => item.id === studentId);
    if (!s) return;

    const courseRows = (s.courses || [])
      .map((code) => {
        const c = COURSE_LOOKUP[code];
        return c
          ? `<tr><td>${escapeHtml(c.code)}</td><td>${escapeHtml(c.title)}</td><td>${c.credits}</td></tr>`
          : `<tr><td>${escapeHtml(code)}</td><td>Enrolled Course</td><td>3</td></tr>`;
      })
      .join("");

    const totalCredits = (s.courses || []).reduce((sum, code) => {
      const c = COURSE_LOOKUP[code];
      return sum + (c ? c.credits : 3);
    }, 0);

    dom.printSlip.innerHTML = `
      <div class="slip-header">
        <div>
          <div class="slip-title">Northbridge Registrar</div>
          <div class="slip-subtitle">Official Student Registration Confirmation</div>
        </div>
        <div style="text-align: right;">
          <div class="slip-label">Student ID</div>
          <div class="slip-value">${escapeHtml(s.id)}</div>
        </div>
      </div>

      <div class="slip-grid">
        <div><span class="slip-label">Full Name</span><span class="slip-value">${escapeHtml(s.fullName)}</span></div>
        <div><span class="slip-label">Enrollment Status</span><span class="slip-value">${escapeHtml(s.status)}</span></div>
        <div><span class="slip-label">Email Address</span><span class="slip-value">${escapeHtml(s.email)}</span></div>
        <div><span class="slip-label">Date of Birth</span><span class="slip-value">${escapeHtml(formatDateFull(s.dob))}</span></div>
        <div><span class="slip-label">Department</span><span class="slip-value">${escapeHtml(s.department)}</span></div>
        <div><span class="slip-label">Degree Program</span><span class="slip-value">${escapeHtml(s.program)}</span></div>
        <div><span class="slip-label">Academic Standing</span><span class="slip-value">${escapeHtml(s.year)}</span></div>
        <div><span class="slip-label">Entry Term</span><span class="slip-value">${escapeHtml(s.semester)}</span></div>
        <div><span class="slip-label">Faculty Advisor</span><span class="slip-value">${escapeHtml(s.advisor || "Unassigned")}</span></div>
        <div><span class="slip-label">GPA / Completed Credits</span><span class="slip-value">${escapeHtml(formatGpa(s.gpa))} / ${s.credits ?? "—"}</span></div>
      </div>

      <div>
        <div class="slip-label">Registered Courses (${totalCredits} credits)</div>
        ${
          courseRows
            ? `<table class="slip-courses"><thead><tr><th>Code</th><th>Title</th><th>Credits</th></tr></thead><tbody>${courseRows}</tbody></table>`
            : `<p style="margin-top: 8px; font-size: 13px;">No courses currently assigned.</p>`
        }
      </div>

      <div class="slip-footer">
        <span>Issued locally: ${escapeHtml(new Date().toLocaleDateString())}</span>
        <span>Record registered: ${escapeHtml(formatDate(s.registeredAt))}</span>
      </div>
    `;
    window.print();
  }

  /* ========================================================================
     Record Mutations (Delete, Status Change, Bulk, Undo)
     ======================================================================== */

  function deleteStudentsByIds(ids, labelText) {
    const idSet = new Set(ids);
    const snapshot = state.students.map((s) => ({ ...s, courses: [...(s.courses || [])] }));
    const removedCount = state.students.filter((s) => idSet.has(s.id)).length;
    if (removedCount === 0) return;

    state.students = state.students.filter((s) => !idSet.has(s.id));
    ids.forEach((id) => state.selectedIds.delete(id));
    if (state.activeDrawerId && idSet.has(state.activeDrawerId)) closeDrawer();

    saveStudents();
    renderAll();

    showToast(labelText || `Deleted ${removedCount} ${removedCount === 1 ? "record" : "records"}.`, {
      onUndo: () => {
        state.students = snapshot;
        saveStudents();
        renderAll();
        showToast("Deletion undone.");
      },
    });
  }

  function updateStatusForIds(ids, newStatus, toastMessage) {
    const idSet = new Set(ids);
    const snapshot = state.students.map((s) => ({ ...s, courses: [...(s.courses || [])] }));
    const nowIso = new Date().toISOString();
    let changed = 0;

    state.students.forEach((s) => {
      if (idSet.has(s.id) && s.status !== newStatus) {
        s.status = newStatus;
        s.updatedAt = nowIso;
        changed += 1;
      }
    });

    if (changed === 0) return;
    if (ARCHIVED_STATUSES.has(newStatus)) {
      ids.forEach((id) => state.selectedIds.delete(id));
    }
    saveStudents();
    renderAll();

    if (state.activeDrawerId && idSet.has(state.activeDrawerId)) {
      openDrawer(state.activeDrawerId);
    }

    showToast(toastMessage || `Updated ${changed} ${changed === 1 ? "record" : "records"} to ${newStatus}.`, {
      onUndo: () => {
        state.students = snapshot;
        saveStudents();
        renderAll();
        showToast("Status change undone.");
      },
    });
  }

  /* ========================================================================
     Export & Import (CSV / JSON)
     ======================================================================== */

  function exportStudentsToCsv(list, filenamePrefix) {
    if (list.length === 0) {
      showToast("No records available to export.", { error: true });
      return;
    }
    const headers = [
      "Student ID",
      "Full Name",
      "Email",
      "Phone",
      "Date of Birth",
      "Gender",
      "Department",
      "Program",
      "Standing",
      "Entry Term",
      "Status",
      "GPA",
      "Completed Credits",
      "Advisor",
      "Courses",
      "Address",
      "Emergency Contact",
      "Emergency Phone",
      "Notes",
      "Registered At",
      "Updated At",
    ];
    const rows = [headers.map(csvCell).join(",")];
    list.forEach((s) => {
      rows.push(
        [
          s.id,
          s.fullName,
          s.email,
          s.phone,
          s.dob,
          s.gender,
          s.department,
          s.program,
          s.year,
          s.semester,
          s.status,
          s.gpa === null ? "" : s.gpa.toFixed(2),
          s.credits === null ? "" : s.credits,
          s.advisor,
          (s.courses || []).join("; "),
          s.address,
          s.guardianName,
          s.guardianPhone,
          s.notes,
          s.registeredAt,
          s.updatedAt,
        ]
          .map(csvCell)
          .join(",")
      );
    });
    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(`${filenamePrefix}-${stamp}.csv`, "\uFEFF" + rows.join("\r\n"), "text/csv;charset=utf-8;");
    showToast(`Exported ${list.length} ${list.length === 1 ? "record" : "records"} to CSV.`);
  }

  function exportJsonBackup() {
    const payload = {
      app: "Northbridge Registrar",
      version: 1,
      exportedAt: new Date().toISOString(),
      students: state.students,
    };
    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(
      `northbridge-backup-${stamp}.json`,
      JSON.stringify(payload, null, 2),
      "application/json;charset=utf-8;"
    );
    showToast(`Saved JSON backup (${state.students.length} records).`);
  }

  function handleImportFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const arr = Array.isArray(parsed) ? parsed : parsed && Array.isArray(parsed.students) ? parsed.students : null;
        if (!arr) throw new Error("Unrecognized backup structure.");
        const valid = arr.map(sanitizeRecord).filter(Boolean);
        if (valid.length === 0) throw new Error("No valid student records found in this file.");
        state.pendingImport = valid;
        const skipped = arr.length - valid.length;
        dom.importSummary.textContent =
          `Found ${valid.length} valid student ${valid.length === 1 ? "record" : "records"}` +
          (skipped > 0 ? ` (${skipped} invalid entries skipped). ` : ". ") +
          `Choose whether to merge with your current ${state.students.length} records or replace everything.`;
        dom.importBackdrop.hidden = false;
        dom.importMergeBtn.focus();
      } catch (err) {
        showToast("Could not import file: " + (err.message || "Invalid JSON."), { error: true });
      } finally {
        dom.importJsonInput.value = "";
      }
    };
    reader.onerror = () => {
      showToast("Failed to read the selected file.", { error: true });
      dom.importJsonInput.value = "";
    };
    reader.readAsText(file);
  }

  function executeImport(mode) {
    if (!state.pendingImport) return;
    const incoming = state.pendingImport;
    state.pendingImport = null;
    dom.importBackdrop.hidden = true;

    if (mode === "replace") {
      state.students = incoming;
      state.selectedIds.clear();
      saveStudents();
      renderAll();
      showToast(`Replaced directory with ${incoming.length} imported records.`);
      return;
    }

    // Merge: update matching IDs, append new unique ones
    const byId = new Map(state.students.map((s) => [s.id.toLowerCase(), s]));
    let added = 0;
    let updated = 0;
    incoming.forEach((rec) => {
      const key = rec.id.toLowerCase();
      if (byId.has(key)) {
        byId.set(key, rec);
        updated += 1;
      } else {
        byId.set(key, rec);
        added += 1;
      }
    });
    state.students = Array.from(byId.values());
    saveStudents();
    renderAll();
    showToast(`Merged backup: ${added} added, ${updated} updated.`);
  }

  /* ========================================================================
     Event Binding
     ======================================================================== */

  function bindEvents() {
    // Storage banner dismiss
    dom.storageBannerDismiss.addEventListener("click", () => {
      dom.storageBanner.hidden = true;
    });

    // Navigation links
    dom.navLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        switchView(link.getAttribute("data-nav"));
      });
    });

    dom.headerRegisterBtn.addEventListener("click", () => {
      switchView("register");
    });

    dom.mobileMenuBtn.addEventListener("click", () => {
      const expanded = dom.mobileMenuBtn.getAttribute("aria-expanded") === "true";
      dom.mobileMenuBtn.setAttribute("aria-expanded", String(!expanded));
      dom.mobileNav.hidden = expanded;
    });

    // Theme toggle
    dom.themeToggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });

    // Search & Filters
    dom.searchInput.addEventListener("input", () => {
      state.filters.search = dom.searchInput.value;
      state.pagination.page = 1;
      renderDirectoryTable();
    });

    dom.searchClearBtn.addEventListener("click", () => {
      dom.searchInput.value = "";
      state.filters.search = "";
      state.pagination.page = 1;
      renderDirectoryTable();
      dom.searchInput.focus();
    });

    dom.statusFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filters.status = btn.getAttribute("data-status-filter");
        state.pagination.page = 1;
        renderDirectoryTable();
      });
    });

    dom.filterDepartment.addEventListener("change", () => {
      state.filters.department = dom.filterDepartment.value;
      state.pagination.page = 1;
      renderDirectoryTable();
    });

    dom.filterYear.addEventListener("change", () => {
      state.filters.year = dom.filterYear.value;
      state.pagination.page = 1;
      renderDirectoryTable();
    });

    function clearAllDirectoryFilters() {
      state.filters.search = "";
      state.filters.status = "all";
      state.filters.department = "all";
      state.filters.year = "all";
      dom.searchInput.value = "";
      dom.filterDepartment.value = "all";
      dom.filterYear.value = "all";
      state.pagination.page = 1;
      renderDirectoryTable();
    }

    dom.clearFiltersBtn.addEventListener("click", clearAllDirectoryFilters);
    dom.emptyClearFiltersBtn.addEventListener("click", clearAllDirectoryFilters);
    dom.emptyRegisterBtn.addEventListener("click", () => switchView("register"));
    dom.emptyRestoreSampleBtn.addEventListener("click", () => {
      state.students = createSampleStudents();
      saveStudents();
      renderAll();
      showToast("Sample student roster loaded.");
    });

    // CSV export (current filtered directory)
    dom.exportCsvBtn.addEventListener("click", () => {
      exportStudentsToCsv(getFilteredDirectoryStudents(), "northbridge-directory");
    });

    // Sort buttons
    dom.sortBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const field = btn.getAttribute("data-sort");
        if (state.sort.field === field) {
          state.sort.dir = state.sort.dir === "asc" ? "desc" : "asc";
        } else {
          state.sort.field = field;
          state.sort.dir = field === "gpa" || field === "registeredAt" ? "desc" : "asc";
        }
        renderDirectoryTable();
      });
    });

    // Select all visible
    dom.selectAllCheckbox.addEventListener("change", () => {
      const filtered = getFilteredDirectoryStudents();
      const pageSize = state.pagination.pageSize;
      const startIdx = pageSize === Infinity ? 0 : (state.pagination.page - 1) * pageSize;
      const visible = pageSize === Infinity ? filtered : filtered.slice(startIdx, startIdx + pageSize);

      if (dom.selectAllCheckbox.checked) {
        visible.forEach((s) => state.selectedIds.add(s.id));
      } else {
        visible.forEach((s) => state.selectedIds.delete(s.id));
      }
      renderDirectoryTable();
    });

    // Directory table delegated events
    dom.studentsTbody.addEventListener("change", (e) => {
      const checkbox = e.target.closest(".row-checkbox");
      if (!checkbox) return;
      const id = checkbox.getAttribute("data-select-id");
      if (checkbox.checked) {
        state.selectedIds.add(id);
      } else {
        state.selectedIds.delete(id);
      }
      renderDirectoryTable();
    });

    dom.studentsTbody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.getAttribute("data-action");
      const id = btn.getAttribute("data-id");
      if (action === "view") openDrawer(id);
      if (action === "edit") openFormForEdit(id);
      if (action === "delete") {
        const s = state.students.find((item) => item.id === id);
        if (!s) return;
        openConfirm({
          title: "Delete Student Record",
          message: `Permanently remove ${s.fullName} (${s.id}) from the directory? You can undo immediately afterward.`,
          confirmLabel: "Delete Record",
          danger: true,
          onConfirm: () => deleteStudentsByIds([id], `Deleted ${s.fullName} (${s.id}).`),
        });
      }
    });

    // Pagination
    dom.pageSizeSelect.addEventListener("change", () => {
      const val = dom.pageSizeSelect.value;
      state.pagination.pageSize = val === "all" ? Infinity : Number(val);
      state.pagination.page = 1;
      renderDirectoryTable();
    });

    dom.prevPageBtn.addEventListener("click", () => {
      state.pagination.page -= 1;
      renderDirectoryTable();
    });

    dom.nextPageBtn.addEventListener("click", () => {
      state.pagination.page += 1;
      renderDirectoryTable();
    });

    // Bulk actions
    dom.bulkActiveBtn.addEventListener("click", () => {
      updateStatusForIds(Array.from(state.selectedIds), "Active");
    });
    dom.bulkPendingBtn.addEventListener("click", () => {
      updateStatusForIds(Array.from(state.selectedIds), "Pending");
    });
    dom.bulkArchiveBtn.addEventListener("click", () => {
      const ids = Array.from(state.selectedIds);
      updateStatusForIds(ids, "Withdrawn", `Moved ${ids.length} ${ids.length === 1 ? "record" : "records"} to Archive.`);
    });
    dom.bulkExportBtn.addEventListener("click", () => {
      const selected = state.students.filter((s) => state.selectedIds.has(s.id));
      exportStudentsToCsv(selected, "northbridge-selected");
    });
    dom.bulkDeleteBtn.addEventListener("click", () => {
      const ids = Array.from(state.selectedIds);
      openConfirm({
        title: `Delete ${ids.length} Selected ${ids.length === 1 ? "Record" : "Records"}`,
        message: "This will remove the selected students from browser storage. You will have a moment to undo.",
        confirmLabel: "Delete Selected",
        danger: true,
        onConfirm: () => deleteStudentsByIds(ids),
      });
    });
    dom.bulkClearBtn.addEventListener("click", () => {
      state.selectedIds.clear();
      renderDirectoryTable();
    });

    // Form events
    dom.form.addEventListener("submit", handleFormSubmit);
    dom.regenIdBtn.addEventListener("click", () => {
      dom.fields.id.value = generateNextId();
      if (state.touchedFields.has("id")) applyFieldError("id", validateField("id"));
    });

    dom.fields.department.addEventListener("change", () => {
      renderCourseSelector();
    });

    Object.keys(dom.fields).forEach((name) => {
      const el = dom.fields[name];
      el.addEventListener("blur", () => {
        state.touchedFields.add(name);
        applyFieldError(name, validateField(name));
      });
      el.addEventListener("input", () => {
        if (state.touchedFields.has(name)) {
          applyFieldError(name, validateField(name));
        }
      });
    });

    dom.courseSelector.addEventListener("change", (e) => {
      const checkbox = e.target;
      if (checkbox.type !== "checkbox") return;
      const code = checkbox.value;
      if (checkbox.checked) {
        if (selectedCourses.length >= MAX_COURSES) {
          checkbox.checked = false;
          dom.errorCourses.textContent = `Maximum of ${MAX_COURSES} courses per term.`;
          return;
        }
        if (!selectedCourses.includes(code)) selectedCourses.push(code);
      } else {
        selectedCourses = selectedCourses.filter((c) => c !== code);
      }
      dom.errorCourses.textContent = "";
      renderCourseSelector();
    });

    dom.formResetBtn.addEventListener("click", () => {
      if (state.editingId) {
        openFormForEdit(state.editingId);
      } else {
        resetFormToCreate();
      }
    });

    function cancelForm() {
      state.editingId = null;
      switchView("directory");
    }

    dom.formCancelBtn.addEventListener("click", cancelForm);
    dom.cancelEditBtn.addEventListener("click", cancelForm);

    // Departments view events
    dom.deptRegisterBtn.addEventListener("click", () => switchView("register"));
    dom.deptBreakdownList.addEventListener("click", (e) => {
      const row = e.target.closest("[data-jump-dept]");
      if (!row) return;
      const dept = row.getAttribute("data-jump-dept");
      state.filters.department = dept;
      state.filters.status = "all";
      state.filters.year = "all";
      state.filters.search = "";
      dom.searchInput.value = "";
      dom.filterDepartment.value = dept;
      dom.filterYear.value = "all";
      state.pagination.page = 1;
      switchView("directory");
    });

    // Archive view events
    dom.archiveFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filters.archiveStatus = btn.getAttribute("data-archive-filter");
        renderArchiveView();
      });
    });

    dom.archiveTbody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.getAttribute("data-action");
      const id = btn.getAttribute("data-id");
      const s = state.students.find((item) => item.id === id);
      if (!s) return;

      if (action === "view") openDrawer(id);
      if (action === "restore") {
        updateStatusForIds([id], "Active", `Restored ${s.fullName} to Active directory.`);
      }
      if (action === "delete") {
        openConfirm({
          title: "Delete Archived Record",
          message: `Permanently delete ${s.fullName} (${s.id}) from the archive?`,
          confirmLabel: "Delete Permanently",
          danger: true,
          onConfirm: () => deleteStudentsByIds([id], `Deleted ${s.fullName} (${s.id}).`),
        });
      }
    });

    dom.archiveExportCsvBtn.addEventListener("click", () => {
      exportStudentsToCsv(state.students, "northbridge-all-records");
    });
    dom.exportJsonBtn.addEventListener("click", exportJsonBackup);
    dom.importJsonBtn.addEventListener("click", () => dom.importJsonInput.click());
    dom.importJsonInput.addEventListener("change", () => {
      if (dom.importJsonInput.files && dom.importJsonInput.files[0]) {
        handleImportFile(dom.importJsonInput.files[0]);
      }
    });
    dom.restoreSampleBtn.addEventListener("click", () => {
      openConfirm({
        title: "Load Sample Roster",
        message: "Replace current records with the 12 default demonstration students? Consider exporting a JSON backup first.",
        confirmLabel: "Load Sample Data",
        danger: false,
        onConfirm: () => {
          state.students = createSampleStudents();
          state.selectedIds.clear();
          saveStudents();
          renderAll();
          showToast("Sample roster loaded.");
        },
      });
    });
    dom.clearAllBtn.addEventListener("click", () => {
      openConfirm({
        title: "Clear All Records",
        message: `Erase all ${state.students.length} student records from browser Local Storage?`,
        confirmLabel: "Clear All",
        danger: true,
        onConfirm: () => {
          const snapshot = state.students.map((s) => ({ ...s, courses: [...(s.courses || [])] }));
          state.students = [];
          state.selectedIds.clear();
          saveStudents();
          renderAll();
          showToast("All records cleared.", {
            onUndo: () => {
              state.students = snapshot;
              saveStudents();
              renderAll();
              showToast("Records restored.");
            },
          });
        },
      });
    });

    // Drawer events
    dom.drawerCloseBtn.addEventListener("click", closeDrawer);
    dom.drawerBackdrop.addEventListener("click", closeDrawer);
    dom.drawerStatusSelect.addEventListener("change", () => {
      if (!state.activeDrawerId) return;
      updateStatusForIds([state.activeDrawerId], dom.drawerStatusSelect.value);
    });
    dom.drawerPrintBtn.addEventListener("click", () => {
      if (state.activeDrawerId) printStudentSlip(state.activeDrawerId);
    });
    dom.drawerEditBtn.addEventListener("click", () => {
      if (state.activeDrawerId) openFormForEdit(state.activeDrawerId);
    });
    dom.drawerDeleteBtn.addEventListener("click", () => {
      if (!state.activeDrawerId) return;
      const s = state.students.find((item) => item.id === state.activeDrawerId);
      if (!s) return;
      openConfirm({
        title: "Delete Student Record",
        message: `Remove ${s.fullName} (${s.id}) permanently?`,
        confirmLabel: "Delete Record",
        danger: true,
        onConfirm: () => deleteStudentsByIds([s.id], `Deleted ${s.fullName} (${s.id}).`),
      });
    });

    // Confirm modal events
    dom.confirmCancelBtn.addEventListener("click", closeConfirm);
    dom.confirmBackdrop.addEventListener("click", (e) => {
      if (e.target === dom.confirmBackdrop) closeConfirm();
    });
    dom.confirmOkBtn.addEventListener("click", () => {
      const cb = confirmCallback;
      closeConfirm();
      if (typeof cb === "function") cb();
    });

    // Import modal events
    dom.importCancelBtn.addEventListener("click", () => {
      state.pendingImport = null;
      dom.importBackdrop.hidden = true;
    });
    dom.importBackdrop.addEventListener("click", (e) => {
      if (e.target === dom.importBackdrop) {
        state.pendingImport = null;
        dom.importBackdrop.hidden = true;
      }
    });
    dom.importMergeBtn.addEventListener("click", () => executeImport("merge"));
    dom.importReplaceBtn.addEventListener("click", () => executeImport("replace"));

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!dom.confirmBackdrop.hidden) {
          closeConfirm();
        } else if (!dom.importBackdrop.hidden) {
          state.pendingImport = null;
          dom.importBackdrop.hidden = true;
        } else if (!dom.drawer.hidden) {
          closeDrawer();
        } else if (!dom.mobileNav.hidden) {
          dom.mobileNav.hidden = true;
          dom.mobileMenuBtn.setAttribute("aria-expanded", "false");
        }
        return;
      }

      if (e.key === "/" && state.view === "directory" && dom.drawer.hidden && dom.confirmBackdrop.hidden) {
        const tag = (document.activeElement && document.activeElement.tagName) || "";
        if (!["INPUT", "TEXTAREA", "SELECT"].includes(tag)) {
          e.preventDefault();
          dom.searchInput.focus();
        }
      }
    });

    // Hash routing sync
    window.addEventListener("hashchange", () => {
      const h = window.location.hash.replace("#", "");
      if (dom.views[h] && h !== state.view) {
        switchView(h, { keepHash: true, skipScroll: false });
      }
    });
  }

  /* ========================================================================
     Initialization
     ======================================================================== */

  function init() {
    loadTheme();
    populateDepartmentSelects();
    loadStudents();
    bindEvents();

    const initialHash = window.location.hash.replace("#", "");
    const initialView = dom.views[initialHash] ? initialHash : "directory";
    switchView(initialView, { keepHash: true, skipFocus: true, skipScroll: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
