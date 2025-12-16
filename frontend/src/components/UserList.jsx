export default function UserList({ users }) {
  return (
    <div style={{ borderRight: "1px solid #ccc", padding: 10 }}>
      <h3>Online Users</h3>
      {users.map(u => (
        <div key={u}>{u}</div>
      ))}
    </div>
  );
}
