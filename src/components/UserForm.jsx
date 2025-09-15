import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";
import "./UserForm.css";

export default function UserForm() {
  const { addUser } = useContext(UserContext);
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: { name: "" } });

  const handleSubmit = (e) => {
    e.preventDefault();
    addUser(form);
    setForm({ name: "", email: "", phone: "", company: { name: "" } });
  };

  return (
    <form onSubmit={handleSubmit} className="user-form">
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />
      <input
        placeholder="Company Name"
        value={form.company.name}
        onChange={(e) => setForm({ ...form, company: { name: e.target.value } })}
      />
      <button type="submit">Add User</button>
    </form>
  );
}
