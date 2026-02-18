import React, { useState, useEffect } from "react";

/**
 * MINIMALIST REACT DIARY APP
 * Features: Add, Edit, Delete, Auto-Date, LocalStorage Persistence
 */

export default function App() {
  // --- STATE ---
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [editId, setEditId] = useState(null);

  // --- PERSISTENCE ---
  // Load notes from LocalStorage on first run
  useEffect(() => {
    const saved = localStorage.getItem("react_diary_v1");
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  // Save to LocalStorage whenever notes change
  useEffect(() => {
    localStorage.setItem("react_diary_v1", JSON.stringify(notes));
  }, [notes]);

  // --- ACTIONS ---
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !desc.trim()) return;

    if (editId) {
      // Update Mode
      setNotes(notes.map(n => n.id === editId ? { ...n, title, desc } : n));
      setEditId(null);
    } else {
      // Create Mode
      const newNote = {
        id: Date.now(),
        title,
        desc,
        date: new Date().toLocaleDateString('en-US', { 
          month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
        })
      };
      setNotes([newNote, ...notes]);
    }

    // Reset Form
    setTitle("");
    setDesc("");
  };

  const deleteNote = (id) => {
    if (window.confirm("Delete this note?")) {
      setNotes(notes.filter(n => n.id !== id));
    }
  };

  const startEdit = (note) => {
    setTitle(note.title);
    setDesc(note.desc);
    setEditId(note.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- UI COMPONENTS ---
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>Quick Notes</h1>
          <p style={styles.subtitle}>Your digital pocket diary</p>
        </header>

        {/* Input Section */}
        <form onSubmit={handleSubmit} style={styles.formCard}>
          <input
            style={styles.input}
            type="text"
            placeholder="Note Title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            style={{ ...styles.input, ...styles.textarea }}
            placeholder="Write your thoughts..."
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            required
          />
          <button type="submit" style={styles.submitBtn}>
            {editId ? "💾 Update Note" : "➕ Add to Diary"}
          </button>
          {editId && (
            <button 
              type="button" 
              onClick={() => { setEditId(null); setTitle(""); setDesc(""); }}
              style={styles.cancelBtn}
            >
              Cancel
            </button>
          )}
        </form>

        {/* Notes List */}
        <div style={styles.list}>
          {notes.length === 0 ? (
            <p style={styles.emptyMsg}>No notes saved yet. Start writing!</p>
          ) : (
            notes.map((note) => (
              <div key={note.id} style={styles.noteCard}>
                <div style={styles.noteHeader}>
                  <span style={styles.noteDate}>{note.date}</span>
                  <div style={styles.actions}>
                    <button onClick={() => startEdit(note)} style={styles.actionBtn}>✏️</button>
                    <button onClick={() => deleteNote(note.id)} style={styles.actionBtn}>🗑️</button>
                  </div>
                </div>
                <h3 style={styles.noteTitle}>{note.title}</h3>
                <p style={styles.noteDesc}>{note.desc}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// --- STYLES ---
const styles = {
  page: { minHeight: "100vh", backgroundColor: "#f0f2f5", padding: "20px" },
  container: { maxWidth: "600px", margin: "0 auto", fontFamily: "'Segoe UI', Tahoma, sans-serif" },
  header: { textAlign: "center", marginBottom: "30px" },
  title: { margin: 0, color: "#1a1a1a", fontSize: "2rem" },
  subtitle: { color: "#65676b", marginTop: "5px" },
  formCard: { 
    background: "#ffffff", padding: "20px", borderRadius: "12px", 
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)", marginBottom: "30px" 
  },
  input: { 
    width: "100%", padding: "12px", marginBottom: "12px", border: "1px solid #ddd", 
    borderRadius: "8px", fontSize: "1rem", boxSizing: "border-box", outlineColor: "#4F46E5" 
  },
  textarea: { height: "100px", resize: "vertical" },
  submitBtn: { 
    width: "100%", padding: "12px", backgroundColor: "#4F46E5", color: "white", 
    border: "none", borderRadius: "8px", fontSize: "1rem", fontWeight: "600", cursor: "pointer" 
  },
  cancelBtn: {
    width: "100%", marginTop: "8px", background: "none", border: "none", 
    color: "#65676b", textDecoration: "underline", cursor: "pointer"
  },
  list: { display: "flex", flexDirection: "column", gap: "15px" },
  noteCard: { 
    background: "white", padding: "20px", borderRadius: "12px", 
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)", borderLeft: "5px solid #4F46E5" 
  },
  noteHeader: { display: "flex", justifyContent: "space-between", marginBottom: "10px" },
  noteDate: { fontSize: "0.8rem", color: "#888" },
  noteTitle: { margin: "0 0 8px 0", color: "#1a1a1a" },
  noteDesc: { margin: 0, color: "#4b4b4b", lineHeight: "1.5", whiteSpace: "pre-wrap" },
  actionBtn: { background: "none", border: "none", cursor: "pointer", fontSize: "1.1rem", marginLeft: "5px" },
  emptyMsg: { textAlign: "center", color: "#888", marginTop: "40px" }
};
