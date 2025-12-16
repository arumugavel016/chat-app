import { useState } from "react";

export default function UsernameInput({ onJoin }) {
  const [name, setName] = useState("");

  return (
    <div style={{ padding: 20 }}>
      <h2>Enter Username</h2>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Username"
      />
      <button onClick={() => onJoin(name)}>Join</button>
    </div>
  );
}
