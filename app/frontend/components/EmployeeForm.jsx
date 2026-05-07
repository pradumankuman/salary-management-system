import React, { useState } from "react";
import axios from "axios";

export default function EmployeeForm() {
  const [form, setForm] = useState({
    full_name: "",
    job_title: "",
    country: "",
    salary: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("/api/v1/employees", {
      employee: form
    });

    alert("Employee created!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Employee</h2>

      <input
        placeholder="Full Name"
        onChange={(e) =>
          setForm({ ...form, full_name: e.target.value })
        }
      />

      <br /><br />

      <input
        placeholder="Job Title"
        onChange={(e) =>
          setForm({ ...form, job_title: e.target.value })
        }
      />

      <br /><br />

      <input
        placeholder="Country"
        onChange={(e) =>
          setForm({ ...form, country: e.target.value })
        }
      />

      <br /><br />

      <input
        placeholder="Salary"
        onChange={(e) =>
          setForm({ ...form, salary: e.target.value })
        }
      />

      <br /><br />

      <button type="submit">
        Save
      </button>
    </form>
  );
}
