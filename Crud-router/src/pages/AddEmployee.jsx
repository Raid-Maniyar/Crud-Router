import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./AddEmployee.css";

function AddEmployee() {
  const navigate = useNavigate();
  const location = useLocation();

  const isEditMode = Boolean(location.state?.editEmp);

  const [emp, setEmp] = useState({
    eid: "",
    ename: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    status: "Active",
    image: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (location.state?.editEmp) {
      setEmp(location.state.editEmp);
    }
  }, [location.state]);

  const handleChange = (e) => {
    setEmp({ ...emp, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleImage = (e) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setEmp({ ...emp, image: reader.result });
    };
    reader.readAsDataURL(e.target.files[0]);
  };

  const validate = () => {
    let newErrors = {};

    if (!emp.eid.trim()) newErrors.eid = "Employee ID is required";
    if (!emp.ename.trim()) newErrors.ename = "Employee name is required";

    if (!emp.email.trim()) newErrors.email = "Email is required";
    else if (!emp.email.includes("@")) newErrors.email = "Invalid email";

    if (!emp.phone.trim()) newErrors.phone = "Phone is required";
    else if (emp.phone.length !== 10) newErrors.phone = "Phone must be 10 digits";

    if (!emp.department.trim()) newErrors.department = "Department is required";
    if (!emp.designation.trim()) newErrors.designation = "Designation is required";
    if (!emp.salary.trim()) newErrors.salary = "Salary is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    let data = JSON.parse(localStorage.getItem("Employees")) || [];

    if (isEditMode) {
      data = data.map((e) => (e.id === emp.id ? emp : e));
    } else {
      data.push({ ...emp, id: Date.now() });
    }

    localStorage.setItem("Employees", JSON.stringify(data));
    navigate("/view");
  };

  return (
    <div className="add-page">
      <div className="add-card">
        <h1>{isEditMode ? "Edit Employee" : "Add Employee"}</h1>

        <form className="add-form" onSubmit={handleSubmit} noValidate>
          <div>
            <label>Employee ID</label>
            <input name="eid" value={emp.eid} onChange={handleChange} />
            {errors.eid && <span className="error">{errors.eid}</span>}
          </div>

          <div>
            <label>Employee Name</label>
            <input name="ename" value={emp.ename} onChange={handleChange} />
            {errors.ename && <span className="error">{errors.ename}</span>}
          </div>

          <div>
            <label>Email</label>
            <input type="email" name="email" value={emp.email} onChange={handleChange} />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>

          <div>
            <label>Phone</label>
            <input name="phone" value={emp.phone} onChange={handleChange} />
            {errors.phone && <span className="error">{errors.phone}</span>}
          </div>

          <div>
            <label>Department</label>
            <input name="department" value={emp.department} onChange={handleChange} />
            {errors.department && <span className="error">{errors.department}</span>}
          </div>

          <div>
            <label>Designation</label>
            <input name="designation" value={emp.designation} onChange={handleChange} />
            {errors.designation && <span className="error">{errors.designation}</span>}
          </div>

          <div>
            <label>Salary</label>
            <input name="salary" value={emp.salary} onChange={handleChange} />
            {errors.salary && <span className="error">{errors.salary}</span>}
          </div>

          <div>
            <label>Status</label>
            <select name="status" value={emp.status} onChange={handleChange}>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>

          <div>
            <label>Employee Image</label>
            <input type="file" onChange={handleImage} />
          </div>

          <button className="add-btn">
            {isEditMode ? "Update Employee" : "Add Employee"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddEmployee;
