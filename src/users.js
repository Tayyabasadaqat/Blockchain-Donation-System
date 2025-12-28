// src/Users.js
import { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/users")
      .then((r) => r.json())
      .then((d) => {
        setUsers(d); // ✅ DIRECT ARRAY
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading users...</p>;

  return (
    <div className="form-card">
      <h2>Registered Users (Anonymous)</h2>

      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <ul>
          {users.map((u, index) => (
            <li key={index}>
              User {u.anon_id}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
