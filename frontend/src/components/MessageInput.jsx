export default function MessageInput({ text, setText, onSend }) {
  return (
    <div>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type message..."
      />
      <button onClick={onSend}>Send</button>
    </div>
  );
}
