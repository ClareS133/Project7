import express from "express";
import fs from "fs";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

const DATA_FILE = "./data.json";

// Read notes
function readNotes() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

// Write notes
function writeNotes(notes) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(notes, null, 2));
}

// GET all notes
app.get("/api/notes", (req, res) => {
  res.json(readNotes());
});

// POST create note
app.post("/api/notes", (req, res) => {
  const notes = readNotes();
  const newNote = { id: Date.now(), text: req.body.text };
  notes.push(newNote);
  writeNotes(notes);
  res.json(newNote);
});

// PUT update note
app.put("/api/notes/:id", (req, res) => {
  const notes = readNotes();
  const id = Number(req.params.id);

  const updated = notes.map(n =>
    n.id === id ? { ...n, text: req.body.text } : n
  );

  writeNotes(updated);
  res.json({ message: "Updated" });
});

// DELETE note
app.delete("/api/notes/:id", (req, res) => {
  const notes = readNotes();
  const id = Number(req.params.id);

  const filtered = notes.filter(n => n.id !== id);
  writeNotes(filtered);

  res.json({ message: "Deleted" });
});

app.listen(PORT, () => console.log(`Server running on ${PORT}`));
