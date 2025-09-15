import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import UserCard from "../components/UserCard";
import UserForm from "../components/UserForm";
import "./Dashboard.css";

export default function Dashboard() {
  const { users } = useContext(UserContext);
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      <h1>User Dashboard</h1>
      
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="user-grid">
        {filteredUsers.map(user => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>

      <h2>Create New User</h2>
      <div className="user-form-container">
        <UserForm />
      </div>
    </div>
  );
}
