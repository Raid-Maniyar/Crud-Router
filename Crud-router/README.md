# 👨‍💼 Employee Management System (React)

A **professional Employee Management System** built using **React + React Router + LocalStorage**, featuring a modern **dark UI dashboard**, employee CRUD operations, filtering, sorting, and responsive design.

---

## 🚀 Features

* ➕ Add Employee
* ✏️ Edit Employee
* ❌ Delete Employee
* 👀 View Employees in Table
* 🔍 Search (Name / Email / Department)
* 🟢 Filter by Status & Department
* ↕ Sort by Name / Salary / Latest
* 🖼 Upload Employee Image (Base64)
* 💾 Persistent Storage using LocalStorage
* 🎨 Premium Dark UI (HR Dashboard Style)

---

## 🛠 Tech Stack

* **Frontend:** React (Vite)
* **Routing:** React Router DOM
* **State Management:** useState / useEffect / useMemo
* **Storage:** Browser LocalStorage
* **Styling:** Pure CSS (Dark Gradient Theme)

---

## 📂 Project Structure

```text
src/
│── components/
│   ├── Navbar.jsx
│
│── pages/
│   ├── Home.jsx
│   ├── AddEmployee.jsx
│   ├── EditEmployee.jsx
│   ├── ViewEmployee.jsx
│
│── styles/
│   ├── Navbar.css
│   ├── Home.css
│   ├── AddEmployee.css
│   ├── ViewEmployee.css
│
│── App.jsx
│── main.jsx
```

---

## 📸 Screenshots

### 🏠 Dashboard (Home Page)

![Dashboard](screenshots/Dashboard.png)

---

### ➕ Add Employee

![Add Employee](screenshots/Add-employee.png)

---

### ✏️ Edit Employee

![Edit Employee](screenshots/Edit-employee.png)

---

### 👀 View Employees (Filter & Sort)

![View Employee](screenshots/View-employee.png)

---

## 🧠 Core Pages Explanation

### 🏠 Home Page

* Displays employee cards
* Shows initials if image is not uploaded
* Status badge (Active / Inactive)
* Clean dashboard layout

### ➕ Add / ✏️ Edit Employee

* Controlled form with validation
* Image upload using FileReader
* Same form reused for Edit Mode
* Auto-fill data while editing

### 👀 View Employee

* Tabular view of employees
* Search, filter, and sort options
* Edit & Delete actions
* Sticky table header

---

## ▶️ How to Run the Project

```bash
npm install
npm run dev
```

Open browser at:

```
http://localhost:5173
```

---

## 💡 Future Enhancements

* 📊 Dashboard Analytics
* 📄 Pagination
* 📥 Export to Excel / PDF
* 🔐 Authentication (Admin / User roles)
* 🌗 Dark / Light Mode Toggle

---

## 👨‍💻 Author

**RAID MANIYAR**
Frontend Developer | React Enthusiast


