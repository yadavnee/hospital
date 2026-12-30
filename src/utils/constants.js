/**
 * constants.js — Application-wide constants and mock data
 *
 * @author Neeraj Yadav
 */

// ─── User Roles ───────────────────────────────────────────────────────────────
export const USER_ROLES = [
  { value: 'Admin',        label: 'Administrator',  color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' },
  { value: 'Doctor',       label: 'Doctor',          color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' },
  { value: 'Receptionist', label: 'Receptionist',    color: 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300' },
  { value: 'Patient',      label: 'Patient',         color: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300' },
];

// ─── Sidebar Navigation ───────────────────────────────────────────────────────
export const SIDEBAR_LINKS = [
  { path: '/dashboard',              label: 'Dashboard',    icon: 'LayoutDashboard' },
  { path: '/dashboard/patients',     label: 'Patients',     icon: 'Users' },
  { path: '/dashboard/doctors',      label: 'Doctors',      icon: 'Stethoscope' },
  { path: '/dashboard/appointments', label: 'Appointments', icon: 'CalendarDays' },
  { path: '/dashboard/reports',      label: 'Reports',      icon: 'FileBarChart' },
  { path: '/dashboard/settings',     label: 'Settings',     icon: 'Settings' },
  { path: '/dashboard/about',        label: 'About',        icon: 'Info' },
];

// ─── Mock Patients ─────────────────────────────────────────────────────────────
export const MOCK_PATIENTS = [
  { id: 'P001', name: 'Rahul Sharma',   age: 34, gender: 'Male',   blood: 'B+', phone: '9876543210', status: 'Active',    condition: 'Hypertension',    lastVisit: '2026-07-28' },
  { id: 'P002', name: 'Priya Verma',    age: 28, gender: 'Female', blood: 'A+', phone: '9123456780', status: 'Active',    condition: 'Diabetes Type 2', lastVisit: '2026-07-25' },
  { id: 'P003', name: 'Amit Kumar',     age: 45, gender: 'Male',   blood: 'O-', phone: '9234567891', status: 'Discharged',condition: 'Fracture (Arm)',  lastVisit: '2026-07-20' },
  { id: 'P004', name: 'Sunita Patel',   age: 52, gender: 'Female', blood: 'AB+',phone: '9345678902', status: 'Active',    condition: 'Arthritis',       lastVisit: '2026-07-29' },
  { id: 'P005', name: 'Vikram Singh',   age: 39, gender: 'Male',   blood: 'B-', phone: '9456789013', status: 'Critical',  condition: 'Cardiac Issue',   lastVisit: '2026-07-30' },
  { id: 'P006', name: 'Anjali Gupta',   age: 23, gender: 'Female', blood: 'A-', phone: '9567890124', status: 'Active',    condition: 'Migraine',        lastVisit: '2026-07-27' },
  { id: 'P007', name: 'Ravi Tiwari',    age: 60, gender: 'Male',   blood: 'O+', phone: '9678901235', status: 'Active',    condition: 'Asthma',          lastVisit: '2026-07-26' },
  { id: 'P008', name: 'Meena Joshi',    age: 31, gender: 'Female', blood: 'B+', phone: '9789012346', status: 'Discharged',condition: 'Appendicitis',    lastVisit: '2026-07-18' },
];

// ─── Mock Doctors ─────────────────────────────────────────────────────────────
export const MOCK_DOCTORS = [
  { id: 'D001', name: 'Dr. Priya Sharma',  specialty: 'Cardiologist',    experience: 12, availability: 'Available',   patients: 48, qualification: 'MBBS, MD (Cardiology)' },
  { id: 'D002', name: 'Dr. Arjun Mehta',   specialty: 'Orthopedic',      experience: 8,  availability: 'Busy',        patients: 35, qualification: 'MBBS, MS (Ortho)' },
  { id: 'D003', name: 'Dr. Kavya Nair',    specialty: 'Neurologist',     experience: 15, availability: 'Available',   patients: 29, qualification: 'MBBS, DM (Neurology)' },
  { id: 'D004', name: 'Dr. Suresh Reddy',  specialty: 'Pediatrician',    experience: 10, availability: 'On Leave',    patients: 62, qualification: 'MBBS, MD (Paediatrics)' },
  { id: 'D005', name: 'Dr. Neha Kapoor',   specialty: 'Dermatologist',   experience: 6,  availability: 'Available',   patients: 41, qualification: 'MBBS, DVD' },
  { id: 'D006', name: 'Dr. Rajiv Bose',    specialty: 'General Medicine', experience: 20, availability: 'Available',  patients: 75, qualification: 'MBBS, MD (General Medicine)' },
];

// ─── Mock Appointments ─────────────────────────────────────────────────────────
export const MOCK_APPOINTMENTS = [
  { id: 'A001', patient: 'Rahul Sharma',  doctor: 'Dr. Priya Sharma',  date: '2026-07-31', time: '10:00 AM', type: 'Follow-up',    status: 'Scheduled' },
  { id: 'A002', patient: 'Priya Verma',   doctor: 'Dr. Arjun Mehta',   date: '2026-07-31', time: '11:30 AM', type: 'Consultation', status: 'Scheduled' },
  { id: 'A003', patient: 'Amit Kumar',    doctor: 'Dr. Kavya Nair',    date: '2026-07-31', time: '02:00 PM', type: 'Check-up',     status: 'Completed' },
  { id: 'A004', patient: 'Sunita Patel',  doctor: 'Dr. Suresh Reddy',  date: '2026-07-30', time: '09:00 AM', type: 'Consultation', status: 'Completed' },
  { id: 'A005', patient: 'Vikram Singh',  doctor: 'Dr. Priya Sharma',  date: '2026-07-30', time: '03:30 PM', type: 'Emergency',    status: 'Completed' },
  { id: 'A006', patient: 'Anjali Gupta',  doctor: 'Dr. Neha Kapoor',   date: '2026-08-01', time: '10:30 AM', type: 'Follow-up',    status: 'Scheduled' },
  { id: 'A007', patient: 'Ravi Tiwari',   doctor: 'Dr. Rajiv Bose',    date: '2026-07-29', time: '04:00 PM', type: 'Check-up',     status: 'Cancelled' },
  { id: 'A008', patient: 'Meena Joshi',   doctor: 'Dr. Arjun Mehta',   date: '2026-08-01', time: '01:00 PM', type: 'Follow-up',    status: 'Scheduled' },
];

// ─── Dashboard Stats ──────────────────────────────────────────────────────────
export const DASHBOARD_STATS = [
  { label: 'Total Patients',  value: '1,284', change: '+12%', trend: 'up',   color: 'primary' },
  { label: 'Active Doctors',  value: '48',    change: '+2',   trend: 'up',   color: 'teal' },
  { label: "Today's Appointments", value: '23', change: '-3', trend: 'down', color: 'warning' },
  { label: 'Pending Reports', value: '9',     change: '-5',   trend: 'down', color: 'danger' },
];

// ─── Departments ──────────────────────────────────────────────────────────────
export const DEPARTMENTS = [
  'All Departments',
  'Cardiology',
  'Orthopedic',
  'Neurology',
  'Pediatrics',
  'Dermatology',
  'General Medicine',
  'Emergency',
];

// ─── Patient Status Colors ────────────────────────────────────────────────────
export const STATUS_COLORS = {
  Active:     'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  Discharged: 'bg-slate-100 text-slate-600 dark:bg-slate-700/50 dark:text-slate-300',
  Critical:   'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  Scheduled:  'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  Completed:  'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400',
  Cancelled:  'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
  Available:  'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  Busy:       'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  'On Leave': 'bg-slate-100 text-slate-600 dark:bg-slate-700/50 dark:text-slate-300',
};
