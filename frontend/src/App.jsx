import { useState } from "react";
import { socket } from "./socket";
import UsernameInput from "./components/UsernameInput";
import ChatWindow from "./components/ChatWindow";

function App() {
  const [username, setUsername] = useState(null);

  const joinChat = (name) => {
    setUsername(name);
    socket.emit("join", name);
  };

  return (
    <>
      {!username
        ? <UsernameInput onJoin={joinChat} />
        : <ChatWindow username={username} />
      }
    </>
  );
}

export default App;
