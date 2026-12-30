# Hospital & Clinic Management System

A professional frontend for a Hospital & Clinic Management System built with React + Vite + Tailwind CSS.

## 👨‍💻 Developer
**Neeraj Yadav** — B.Sc. Computer Science Project, Thakur College of Science & Commerce, Mumbai  
[GitHub](https://github.com/yadavnee) · [LinkedIn](https://www.linkedin.com/in/neeraj-yadav-a53a84458/) · [neerajjyadavv11@gmail.com](mailto:neerajjyadavv11@gmail.com)

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/        # AuthCard, PasswordStrengthMeter
│   ├── layout/      # Sidebar, Navbar, DashboardLayout
│   ├── shared/      # ThemeToggle
│   └── ui/          # Button, Input, Card, Badge, Select, Spinner
├── context/
│   ├── AuthContext.jsx   # JWT-ready auth state
│   └── ThemeContext.jsx  # Dark/Light mode
├── pages/
│   ├── Welcome.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── ForgotPassword.jsx
│   ├── OTPVerification.jsx
│   ├── ResetPassword.jsx
│   └── dashboard/
│       ├── Dashboard.jsx
│       ├── Patients.jsx
│       ├── Doctors.jsx
│       ├── Appointments.jsx
│       ├── Reports.jsx
│       ├── Settings.jsx
│       └── About.jsx
├── utils/
│   ├── cn.js         # Class merging utility
│   ├── constants.js  # Mock data & app constants
│   └── validators.js # Form validators
├── App.jsx
└── main.jsx
```

---

## 🔐 Demo Credentials

| Role          | Email                       | Password     |
|---------------|-----------------------------|--------------|
| Admin         | admin@hospital.com          | Admin@123    |
| Doctor        | doctor@hospital.com         | Doctor@123   |
| Receptionist  | reception@hospital.com      | Recep@123    |
| Patient       | patient@hospital.com        | Patient@123  |

---

## 🛠 Tech Stack

- **React 18** — UI library
- **Vite** — Build tool
- **Tailwind CSS v3** — Utility-first styling
- **React Router v6** — Client-side routing
- **Framer Motion** — Subtle animations
- **Lucide React** — Icons
- **React Hot Toast** — Notifications

---

## ✅ Features

- [x] Welcome / Landing page
- [x] Login with role selection + demo credentials
- [x] Registration with password strength meter
- [x] Forgot Password → OTP Verification → Reset Password flow
- [x] Dark / Light mode with system preference detection
- [x] Protected and public route guards
- [x] Dashboard with stats, recent appointments, quick actions
- [x] Patients table with search & filter
- [x] Doctors card grid with specialty filter
- [x] Appointments with status tracking
- [x] Reports with visual chart placeholder
- [x] Settings — profile, password, notifications, appearance
- [x] About page — project info & developer credit

---

*Hospital & Clinic Management System · Developed by Neeraj Yadav*
