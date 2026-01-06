import React, { useEffect, useState } from "react";
import "./Home.css";

function Home() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("Employees")) || [];
    setEmployees(data);
  }, []);

  return (
    <div className="home">
      <h1 className="title">Employee Dashboard</h1>
      <p className="subtitle">Employee Management System</p>

      {employees.length === 0 ? (
        <p className="subtitle">No Employees Found</p>
      ) : (
        <div className="card-wrapper">
          {employees.map((emp) => (
            <div className="card" key={emp.id}>

              {emp.image ? (
                <img src={emp.image} alt={emp.ename} />
              ) : (
                <div
                  style={{
                    width: 110,
                    height: 110,
                    borderRadius: "50%",
                    background: "#1f2933",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#38bdf8",
                    fontSize: 32,
                    margin: "0 auto 15px"
                  }}
                >
                  {emp.ename?.charAt(0)}
                </div>
              )}

              <h3>{emp.ename}</h3>

              <div className="info">
                <span>{emp.designation}</span>
                <span>{emp.department}</span>
              </div>

              <p className="meta">{emp.email}</p>
              <p className="meta">{emp.phone}</p>

              <p className="meta">Salary: ₹{emp.salary}</p>

              <span
                className="status"
                style={{
                  borderColor: emp.status === "Active" ? "#22c55e" : "#f87171",
                  color: emp.status === "Active" ? "#22c55e" : "#f87171"
                }}
              >
                {emp.status}
              </span>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
