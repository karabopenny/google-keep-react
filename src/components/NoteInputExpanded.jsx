import { useState } from "react";

const NoteInputExpanded = ({ close, createNote }) => {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const handleCreate = () => {
    if (title.trim() === "" && text.trim() === "") {
      return;
    }

    createNote({
      id: Date.now(),
      title,
      text,
      pinned: false,
    });

    setTitle("");
    setText("");

    close();
  };

  return (
    <div className="note-input-expanded">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Take a note..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div>
        <button onClick={close}>Close</button>

        <button onClick={handleCreate}>Create</button>
      </div>
    </div>
  );
};

export default NoteInputExpanded;