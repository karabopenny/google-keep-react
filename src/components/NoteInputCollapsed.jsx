
const NoteInputCollapsed = ({ onExpand }) => {
  return (
    <div className="note-input-collapsed" onClick={onExpand}>
      <span>Take a note...</span>

      <div className="note-actions">
        <button>✓</button>
        <button>🖼</button>
        <button>📌</button>
      </div>
    </div>
  );
};

export default NoteInputCollapsed;