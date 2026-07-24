import { useEffect, useState } from "react";
import "./App.css";

import Navigation from "./components/Navigation";
import Sidebar from "./components/Sidebar";
import NoteInputExpanded from "./components/NoteInputExpanded";
import NoteInputCollapsed from "./components/NoteInputCollapsed";
import NoteList from "./components/NoteList";

function App() {
  const [expanded, setExpanded] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const createNote = (note) => {
    setNotes((prevNotes) => [...prevNotes, note]);
  };

  const deleteNote = (id) => {
    setNotes((prevNotes) =>
      prevNotes.filter((note) => note.id !== id)
    );
  };

  const togglePin = (id) => {
  setNotes((prevNotes) =>
    prevNotes.map((note) =>
      note.id === id
        ? { ...note, pinned: !note.pinned }
        : note
    )
  );
};

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const filteredNotes = notes
  .filter(
    (note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.text.toLowerCase().includes(searchTerm.toLowerCase())
  )
  .sort((a, b) => Number(b.pinned) - Number(a.pinned));
  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Navigation
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
  darkMode={darkMode}
  setDarkMode={setDarkMode}
/>

      <div className="main">
        <Sidebar />

        <div className="notes">
          {expanded ? (
            <NoteInputExpanded
              close={() => setExpanded(false)}
              createNote={createNote}
            />
          ) : (
            <NoteInputCollapsed
              onExpand={() => setExpanded(true)}
            />
          )}

          <NoteList
  listofNotes={filteredNotes}
  onDelete={deleteNote}
  onPin={togglePin}
/>
        </div>
      </div>
    </div>
  );
}

export default App;