import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import "./UserDetails.css";

export default function UserDetails() {
  const { id } = useParams();
  const { users } = useContext(UserContext);
  const user = users.find(u => u.id === parseInt(id));

  if (!user) return <p className="user-not-found">User not found.</p>;

  return (
    <div className="user-details">
      <h2 className="user-name">{user.name}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Company:</strong> {user.company?.name}</p>
      <p><strong>Address:</strong> {user.address?.street}, {user.address?.city}</p>
      <p><strong>Geo:</strong> {user.address?.geo?.lat}, {user.address?.geo?.lng}</p>
      <Link to="/" className="back-link">⬅ Back</Link>
    </div>
    
  );
}
