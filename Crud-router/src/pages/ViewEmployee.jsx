import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "./ViewEmployee.css";

function ViewEmployee() {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [deptFilter, setDeptFilter] = useState("All");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    setEmployees(JSON.parse(localStorage.getItem("Employees")) || []);
  }, []);

  const deleteEmp = (id) => {
    if (!confirm("Are you sure you want to delete this employee?")) return;

    const updatedEmp = employees.filter(emp => emp.id !== id);
    setEmployees(updatedEmp);
    localStorage.setItem("Employees", JSON.stringify(updatedEmp));
  };

  const filteredEmployees = useMemo(() => {
    let data = [...employees];

    if (search) {
      data = data.filter(emp =>
        emp.ename.toLowerCase().includes(search.toLowerCase()) ||
        emp.email.toLowerCase().includes(search.toLowerCase()) ||
        emp.department.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (statusFilter !== "All") {
      data = data.filter(emp => emp.status === statusFilter);
    }

    if (deptFilter !== "All") {
      data = data.filter(emp => emp.department === deptFilter);
    }

    if (sortBy === "name-asc")
      data.sort((a, b) => a.ename.localeCompare(b.ename));

    if (sortBy === "name-desc")
      data.sort((a, b) => b.ename.localeCompare(a.ename));

    if (sortBy === "salary-asc")
      data.sort((a, b) => a.salary - b.salary);

    if (sortBy === "salary-desc")
      data.sort((a, b) => b.salary - a.salary);

    if (sortBy === "id-desc")
      data.sort((a, b) => b.id - a.id);

    return data;
  }, [employees, search, statusFilter, deptFilter, sortBy]);

  return (
    <div className="view-page">
      <h1 className="view-title">View Employees</h1>

      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search by name, email, department"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <select onChange={(e) => setDeptFilter(e.target.value)}>
          <option value="All">All Departments</option>
          {[...new Set(employees.map(e => e.department))].map(dep => (
            <option key={dep}>{dep}</option>
          ))}
        </select>

        <select onChange={(e) => setSortBy(e.target.value)}>
          <option value="">Sort By</option>
          <option value="name-asc">Name (A–Z)</option>
          <option value="name-desc">Name (Z–A)</option>
          <option value="salary-asc">Salary (Low → High)</option>
          <option value="salary-desc">Salary (High → Low)</option>
          <option value="id-desc">Latest First</option>
        </select>
      </div>

      {filteredEmployees.length === 0 ? (
        <p className="empty">No Employees Found</p>
      ) : (
        <div className="table-wrapper">
          <table className="emp-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Image</th>
                <th>Name</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Salary</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map(emp => (
                <tr key={emp.id}>
                  <td>{emp.eid}</td>

                  <td>
                    {emp.image ? (
                      <img src={emp.image} alt={emp.ename} className="emp-img" />
                    ) : "—"}
                  </td>

                  <td>{emp.ename}</td>
                  <td>{emp.department}</td>
                  <td>{emp.designation}</td>
                  <td>₹{emp.salary}</td>
                  <td>{emp.email}</td>
                  <td>{emp.phone}</td>

                  <td>
                    <span className={`status ${emp.status === "Active" ? "active" : "inactive"}`}>
                      {emp.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="action-btn edit-btn"
                      onClick={() => navigate("/add", { state: { editEmp: emp } })}
                    >
                      Edit
                    </button>

                    <button
                      className="action-btn delete-btn"
                      onClick={() => deleteEmp(emp.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ViewEmployee;
