import { useState } from "react";

function App() {
  const [notes, setNotes] = useState([]);
  const [noteText, setNoteText] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleAddNote = () => {
    if (!noteText.trim()) return;

    if (editIndex !== null) {
      const updatedNotes = [...notes];
      updatedNotes[editIndex] = noteText;
      setNotes(updatedNotes);
      setEditIndex(null);
    } else {
      setNotes([...notes, noteText]);
    }
    setNoteText("");
  };

  const handleEditNote = (index) => {
    setNoteText(notes[index]);
    setEditIndex(index);
  };

  const handleDeleteNote = (index) => {
    const filteredNotes = notes.filter((_, i) => i !== index);
    setNotes(filteredNotes);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAddNote();
    }
  };

  return (
    <div className="container">
      <h1 className="title">📝Notes App</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Write a note..."
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          onKeyDown={handleKeyPress}
          className="input"
        />
        <button onClick={handleAddNote} className="button">
          {editIndex !== null ? "Update Note" : "Add Note"}
        </button>
      </div>

      <ul className="list">
        {notes.map((note, index) => (
          <li key={index} className="list-item">
            <span className="note-text">{note}</span>
            <div>
              <button onClick={() => handleEditNote(index)} className="edit">
                Edit
              </button>
              <button onClick={() => handleDeleteNote(index)} className="delete">
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;