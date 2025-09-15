import { Link } from "react-router-dom";
import "./UserCard.css";

export default function UserCard({ user }) {
  return (
    <div className="user-card">
      <div className="user-avatar">
        {user.name?.charAt(0)}
      </div>
      <div className="user-info">
        <h3 className="user-names">{user.name}</h3>
        <p className="user-email">{user.email}</p>
        <p className="user-phone">{user.phone}</p>
        <p className="user-company">{user.company?.name}</p>

        <Link to={`/user/${user.id}`} className="user-btn">
          View Details
        </Link>
      </div>
    </div>
  );
}
