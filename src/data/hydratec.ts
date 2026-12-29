export const BRAND = {
  company: "Hydratec Solutions",
  product: "Hydratec Campus ERP",
  tagline: "Technology. Innovation. Solutions.",
  email: "info@hydratecsolutions.com",
  phone: "+91 87607 89864",
  phoneHref: "tel:+918760789864",
  whatsappHref: "https://wa.me/918760789864?text=Hello%20Hydratec%20Solutions%2C%20we%20would%20like%20to%20schedule%20a%20live%20demo%20of%20your%20School%20%26%20College%20ERP.",
} as const;

export interface RolePortal {
  id: string;
  label: string;
  shortLabel: string;
  badge: string;
  accent: string;
  badgeBg: string;
  badgeText: string;
  title: string;
  description: string;
  features: string[];
  previewTitle: string;
  previewAction: string;
  previewRows: {
    title: string;
    subtitle: string;
    status: string;
    tone: "emerald" | "blue" | "amber" | "violet";
  }[];
  previewStats: { label: string; value: string }[];
}

export const ROLE_PORTALS: RolePortal[] = [
  {
    id: "correspondent",
    label: "Correspondent / Trustee",
    shortLabel: "Correspondent",
    badge: "MULTI-CAMPUS OVERSIGHT",
    accent: "#7C3AED",
    badgeBg: "#F3E8FF",
    badgeText: "#6D28D9",
    title: "Executive Multi-School Oversight",
    description:
      "Switch across campuses in one click with strict read-only safeguards—track total fee collections, pending dues, staff directories, timetables, and feedback in real time.",
    features: [
      "Instant multi-school & college campus switcher",
      "Read-only oversight of tuition, sports & coaching fees",
      "Live student & faculty directory visibility",
      "Timetables, notices & academic calendar tracking",
      "Sports & coaching batch enrollment analytics",
      "Feedback & IT support request monitoring",
    ],
    previewTitle: "Campus Group Overview — 3 Branches",
    previewAction: "Switch Campus ▾",
    previewStats: [
      { label: "Total Campuses", value: "3 Active" },
      { label: "Combined Collection", value: "₹46.8L" },
    ],
    previewRows: [
      {
        title: "Main Campus — High School",
        subtitle: "1,420 Students • 96.4% Attendance Today",
        status: "92% Fees Paid",
        tone: "emerald",
      },
      {
        title: "City Junior College",
        subtitle: "860 Students • 94.8% Attendance Today",
        status: "89% Fees Paid",
        tone: "blue",
      },
      {
        title: "North Wing Academy",
        subtitle: "540 Students • 95.1% Attendance Today",
        status: "₹1.4L Dues Pending",
        tone: "amber",
      },
    ],
  },
  {
    id: "headmaster",
    label: "Headmaster / Principal",
    shortLabel: "Headmaster",
    badge: "PRINCIPAL COMMAND CENTER",
    accent: "#2563EB",
    badgeBg: "#DBEAFE",
    badgeText: "#1D4ED8",
    title: "Headmaster & Academic Control",
    description:
      "Manage students, faculty allocations, weekly timetables, fee structures, school notices, and identity-protected student feedback from one fast command center.",
    features: [
      "Add, edit, filter, search & promote students across grades",
      "Visual weekly timetable builder & teacher class allocation",
      "Custom fee structure setup & collection/dues tracking",
      "Notice board, academic calendar & birthday reminders",
      "Anonymous student feedback inbox (identity protected)",
      "Provision Login IDs & passwords across all 5 portals",
    ],
    previewTitle: "Students & Fee Status — Grade 10",
    previewAction: "Export Excel (.xlsx)",
    previewStats: [
      { label: "Active Students", value: "1,420" },
      { label: "Pending Feedback", value: "2 Reviewed" },
    ],
    previewRows: [
      {
        title: "Aarav Sharma • HYD-1042",
        subtitle: "Attendance 97.5% • Section A",
        status: "Term 2 Paid",
        tone: "emerald",
      },
      {
        title: "Diya Nair • HYD-1043",
        subtitle: "Attendance 94.2% • Section A",
        status: "Term 2 Paid",
        tone: "emerald",
      },
      {
        title: "Rohan Verma • HYD-1044",
        subtitle: "Attendance 91.0% • Section B",
        status: "₹4,500 Due • SMS Sent",
        tone: "amber",
      },
      {
        title: "Meera Krishnan • HYD-1045",
        subtitle: "Attendance 98.8% • Athletics Batch",
        status: "Paid + Sports Batch",
        tone: "blue",
      },
    ],
  },
  {
    id: "office",
    label: "Office & Accounts",
    shortLabel: "Office & Accounts",
    badge: "BILLING & ADMISSIONS",
    accent: "#059669",
    badgeBg: "#D1FAE5",
    badgeText: "#047857",
    title: "Zero-Leakage Fee & Admissions Desk",
    description:
      "Configure One-Time, Monthly, Quarterly, Half-Yearly, or Annual fee schedules, track sports and coaching batch billing, and export formatted Excel ledgers anytime.",
    features: [
      "Fee collection & due amount tracking per class & term",
      "One-Time, Monthly, Quarterly & Annual billing plans",
      "Dedicated Sports & Coaching program fee ledgers",
      "Streamlined student admissions & profile updates",
      "Instant SMS reminders for upcoming or overdue fees",
      "One-click formatted Excel (.xlsx) accounting exports",
    ],
    previewTitle: "Today's Fee Ledger & Activity Billing",
    previewAction: "Download Ledger (.xlsx)",
    previewStats: [
      { label: "Collected Today", value: "₹1,42,500" },
      { label: "Active Plans", value: "5 Frequencies" },
    ],
    previewRows: [
      {
        title: "Quarterly Tuition — Grade 9-B",
        subtitle: "Receipt #4082 • UPI / Bank Transfer",
        status: "₹12,500 Verified",
        tone: "emerald",
      },
      {
        title: "IIT / NEET Coaching Batch",
        subtitle: "Receipt #4083 • Monthly Plan",
        status: "₹4,800 Verified",
        tone: "blue",
      },
      {
        title: "Annual Sports & Athletics Fee",
        subtitle: "18 Students Pending Reminder",
        status: "Auto SMS Queued",
        tone: "amber",
      },
    ],
  },
  {
    id: "teacher",
    label: "Teacher & Faculty",
    shortLabel: "Teacher",
    badge: "FACULTY & CLASSROOM",
    accent: "#D97706",
    badgeBg: "#FEF3C7",
    badgeText: "#B45309",
    title: "One-Tap Classroom & Exam Workspace",
    description:
      "Mark entire classes present or absent in seconds, publish digital homework with due dates, enter exam marks, and track pending faculty tasks effortlessly.",
    features: [
      "One-tap batch attendance marking with quick toggles",
      "My Tasks workspace with Pending & Overdue tracker",
      "Publish class homework & assignment deadlines",
      "Enter subject-wise exam marks & view class results",
      "Personal weekly teaching timetable at a glance",
      "Direct school notices & IT support ticket requests",
    ],
    previewTitle: "Class 10-A — Morning Attendance & Tasks",
    previewAction: "Mark All Present",
    previewStats: [
      { label: "Class Present", value: "42 / 44" },
      { label: "Pending Tasks", value: "2 Due Today" },
    ],
    previewRows: [
      {
        title: "Period 1 — Mathematics (10-A)",
        subtitle: "Batch attendance submitted • 2 absent SMS sent",
        status: "Completed",
        tone: "emerald",
      },
      {
        title: "Publish Homework: Quadratic Equations",
        subtitle: "Due Tomorrow • Push notification sent to parents",
        status: "Published",
        tone: "blue",
      },
      {
        title: "Mid-Term Exam Marks Entry",
        subtitle: "Physics & Chemistry • 44 Students",
        status: "In Progress",
        tone: "amber",
      },
    ],
  },
  {
    id: "student",
    label: "Student & Parent PWA",
    shortLabel: "Student & Parent",
    badge: "INSTALLABLE MOBILE PWA",
    accent: "#0284C7",
    badgeBg: "#E0F2FE",
    badgeText: "#0369A1",
    title: "Mobile-First Family & Student App",
    description:
      "Installable directly on Android, iOS, and Desktop without app-store delays—giving families live attendance rings, subject marks, homework, fee history, and push alerts.",
    features: [
      "Home dashboard with live attendance ring & trends",
      "Monthly attendance calendar & downloadable Excel report",
      "Subject-wise exam marks, grades & performance charts",
      "Daily homework list & live weekly class timetable",
      "Tuition & sports fee summary with payment history",
      "School notices & anonymous safety feedback channel",
    ],
    previewTitle: "Student & Parent PWA — Mobile Feed",
    previewAction: "Install PWA App",
    previewStats: [
      { label: "Term Attendance", value: "96.8%" },
      { label: "Pending Homework", value: "2 Subjects" },
    ],
    previewRows: [
      {
        title: "Attendance Update • Present Today",
        subtitle: "88 of 91 school days attended this term",
        status: "96.8% On Track",
        tone: "emerald",
      },
      {
        title: "Term 2 Tuition & Sports Receipt",
        subtitle: "Receipt #408 • Paid via Office Desk",
        status: "Cleared",
        tone: "blue",
      },
      {
        title: "Notice: Annual Science Expo",
        subtitle: "Web Push & SMS delivered • View circular",
        status: "New Circular",
        tone: "violet",
      },
    ],
  },
];

export const ONBOARDING_STEPS = [
  {
    step: "STEP 01",
    title: "Campus & Fee Setup",
    description:
      "White-label the portal with your school or college name and badge, define academic years, classes, sections, and tuition, sports, or coaching fee plans.",
  },
  {
    step: "STEP 02",
    title: "Import & Provision IDs",
    description:
      "Onboard students, teachers, and office staff quickly and issue dedicated Login IDs and role-isolated permissions across all five portals.",
  },
  {
    step: "STEP 03",
    title: "Launch PWA & Instant Alerts",
    description:
      "Students, parents, and faculty install the PWA in one tap on Android, iOS, or Desktop and start receiving real-time Web Push and SMS alerts.",
  },
] as const;

export const ERP_MODULES = [
  {
    id: "admissions",
    title: "Admissions & Student SIS",
    description:
      "Complete student profiles, class promotions, bulk onboarding, and automated Login ID credential provisioning.",
    icon: "users",
  },
  {
    id: "attendance",
    title: "Smart Attendance & Excel",
    description:
      "One-tap batch marking for teachers, monthly attendance calendars, visual trend charts, and formatted .xlsx exports.",
    icon: "check",
  },
  {
    id: "fees",
    title: "Tuition, Sports & Coaching Fees",
    description:
      "One-time, monthly, quarterly, half-yearly, and annual fee structures plus dedicated sports and coaching fee ledgers.",
    icon: "wallet",
  },
  {
    id: "exams",
    title: "Exams, Marks & Analytics",
    description:
      "Enter subject-wise exam marks, calculate grades, and give students and parents clear academic progress insights.",
    icon: "award",
  },
  {
    id: "homework",
    title: "Homework & Timetables",
    description:
      "Publish class assignments with due dates and keep teachers and students synced with visual weekly schedules.",
    icon: "calendar",
  },
  {
    id: "alerts",
    title: "Web Push & SMS Alerts",
    description:
      "Deliver instant background Web Push notifications and automated TextBee SMS alerts for notices, attendance, and fee dues.",
    icon: "bell",
  },
  {
    id: "multibranch",
    title: "Multi-Campus White-Label",
    description:
      "Run single institutions or multi-branch school and college groups under your own branding with instant campus switching.",
    icon: "building",
  },
  {
    id: "feedback",
    title: "Anonymous Student Feedback",
    description:
      "Identity-stripped feedback routed privately to the Headmaster and leadership to build a safer, responsive campus.",
    icon: "shield",
  },
] as const;

export const COMPARISON_ROWS = [
  {
    workflow: "Daily Attendance",
    traditional: "Paper registers & slow manual monthly totals",
    hydratec: "One-tap batch marking, live % & instant Excel export",
  },
  {
    workflow: "Fee & Activity Billing",
    traditional: "Scattered receipt books & manual fee follow-ups",
    hydratec: "Flexible fee plans, sports/coaching ledgers & SMS reminders",
  },
  {
    workflow: "Parent Communication",
    traditional: "Printed circulars & noisy unorganized chat groups",
    hydratec: "Targeted Web Push, automated SMS & Notice Board",
  },
  {
    workflow: "Multi-Branch Oversight",
    traditional: "Delayed weekly spreadsheets & phone updates",
    hydratec: "Live multi-campus switcher in Correspondent portal",
  },
] as const;

export const OTHER_SERVICES = [
  {
    title: "CRM Solutions",
    badge: "SALES & ADMISSION PIPELINES",
    description:
      "Capture enquiries, track follow-ups, automate reminders, and monitor team conversion analytics from lead to closed deal.",
  },
  {
    title: "Business Management Systems",
    badge: "OPERATIONS & BILLING",
    description:
      "Centralize billing, inventory, staff operations, multi-branch reporting, and daily approval workflows in one reliable system.",
  },
  {
    title: "Custom Software Development",
    badge: "WEB, MOBILE PWA & CLOUD APIS",
    description:
      "Tailored full-stack platforms built on Next.js, React, TypeScript, cloud databases, and custom SMS or payment integrations.",
  },
] as const;
