const list = document.getElementById("notesList");
const input = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");

async function loadNotes() {
  const res = await fetch("/api/notes");
  const notes = await res.json();

  list.innerHTML = "";
  notes.forEach(n => {
    const li = document.createElement("li");
    li.innerHTML = `
      <textarea>${n.text}</textarea>
      <button onclick="updateNote(${n.id}, this.previousElementSibling.value)">Update</button>
      <button onclick="deleteNote(${n.id})">Delete</button>
    `;
    list.appendChild(li);
  });
}

async function addNote() {
  await fetch("/api/notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: input.value })
  });
  input.value = "";
  loadNotes();
}

async function updateNote(id, text) {
  await fetch(`/api/notes/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });
  loadNotes();
}

async function deleteNote(id) {
  await fetch(`/api/notes/${id}`, { method: "DELETE" });
  loadNotes();
}

addBtn.onclick = addNote;
loadNotes();
