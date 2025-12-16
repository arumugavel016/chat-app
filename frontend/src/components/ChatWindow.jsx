import { useEffect, useState } from "react";
import { socket } from "../socket";
import MessageInput from "./MessageInput";
import UserList from "./UserList";

export default function ChatWindow({ username }) {
  const [messages, setMessages] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [text, setText] = useState("");
  const [receiver, setReceiver] = useState("");

  useEffect(() => {
    socket.on("message", msg => {
      setMessages(prev => [...prev, msg]);
    });

    socket.on("online-users", users => {
      setOnlineUsers(users.filter(u => u !== username));
    });

    return () => {
      socket.off("message");
      socket.off("online-users");
    };
  }, [username]);

  const sendMessage = () => {
    if (!receiver) return alert("Select receiver");

    socket.emit("send-message", {
      sender: username,
      receiver,
      content: text
    });

    setMessages(prev => [...prev, {
      sender: username,
      content: text
    }]);

    setText("");
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <UserList users={onlineUsers} />

      <div style={{ flex: 1, padding: 10 }}>
        <h3>Chat</h3>

        <select onChange={e => setReceiver(e.target.value)}>
          <option value="">Select User</option>
          {onlineUsers.map(u => (
            <option key={u} value={u}>{u}</option>
          ))}
        </select>

        <div style={{ height: 300, overflowY: "auto", border: "1px solid #ccc" }}>
          {messages.map((m, i) => (
            <div key={i}>
              <b>{m.sender}</b>: {m.content}
            </div>
          ))}
        </div>

        <MessageInput text={text} setText={setText} onSend={sendMessage} />
      </div>
    </div>
  );
}
