import React, { useState } from "react";
import CompanyForm from "./forms/CompanyForm";
import BookForm from "./forms/BookForm";
import JobForm from "./forms/JobForm";

function App() {
  const [form, setForm] = useState<"company" | "book" | "job" | null>(null);

  return (
    <div style={{ padding: 20 }}>
      <h1>Forms App</h1>
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setForm("company")}>Company Form</button>
        <button onClick={() => setForm("book")}>Book Form</button>
        <button onClick={() => setForm("job")}>Job Form</button>
      </div>

      {form === "company" && <CompanyForm />}
      {form === "book" && <BookForm />}
      {form === "job" && <JobForm />}
    </div>
  );
}

export default App;
