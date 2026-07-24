import Note from "./Note.jsx";

const NoteList = ({ listofNotes, onDelete, onPin }) => {
  return (
    <section className="note-list">
      {listofNotes.map((note) => (
        <Note
          key={note.id}
          title={note.title}
          text={note.text}
          pinned={note.pinned}
          onPin={() => onPin(note.id)}
          onDelete={() => onDelete(note.id)}
        />
      ))}
    </section>
  );
};

export default NoteList;