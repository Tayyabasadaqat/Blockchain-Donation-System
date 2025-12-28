import { useEffect, useState } from "react";
import axios from "axios";

export default function UsersManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/admin/users")
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading users...</p>;

  return (
    <div className="users-management">
      <h2>All Users</h2>
      <table>
        <thead>
          <tr>
            <th>Username</th>
            <th>Anon ID</th>
            <th>Total Donations</th>
            <th>Number of Donations</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.username}</td>
              <td>{u.anon_id}</td>
              <td>Rs. {u.total_amount}</td>
              <td>{u.donation_count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
