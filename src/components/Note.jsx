const Note = ({ title, text, onDelete, pinned, onPin }) => {
  return (
    <section className="note">
      <h3>{title}</h3>

      <p>{text}</p>

      <div className="note-actions">
        <button onClick={onPin}>
          {pinned ? "📍 Unpin" : "📌 Pin"}
        </button>

        <button onClick={onDelete}>
          Delete
        </button>
      </div>
    </section>
  );
};

export default Note;