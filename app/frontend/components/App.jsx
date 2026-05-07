import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import EmployeeList from "./EmployeeList";
import EmployeeForm from "./EmployeeForm";
import Insights from "./Insights";

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: "20px" }}>
        <h1>Salary Management System</h1>

        <nav>
          <Link to="/">Employees</Link> |{" "}
          <Link to="/add">Add Employee</Link> |{" "}
          <Link to="/insights">Insights</Link>
        </nav>

        <hr />

        <Routes>
          <Route path="/" element={<EmployeeList />} />
          <Route path="/add" element={<EmployeeForm />} />
          <Route path="/insights" element={<Insights />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
