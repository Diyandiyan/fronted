const API_URL = 'https://notes-backend-344609541672.asia-southeast2.run.app/'; 

const noteForm = document.getElementById('noteForm');
const notesList = document.getElementById('notesList');
const noteIdInput = document.getElementById('noteId');
const judulInput = document.getElementById('judul');
const isiInput = document.getElementById('isi');
const saveBtn = document.getElementById('saveBtn');
const cancelBtn = document.getElementById('cancelBtn');

document.addEventListener('DOMContentLoaded', () => {
    if(API_URL) fetchNotes();
});

async function fetchNotes() {
    try {
        const response = await fetch(API_URL);
        const notes = await response.json();
        notesList.innerHTML = '';
        notes.forEach(note => {
            const date = new Date(note.tanggal_dibuat).toLocaleString('id-ID');
            notesList.innerHTML += `
                <div class="note-card">
                    <h3>${note.judul}</h3>
                    <p>${note.isi}</p>
                    <small>Dibuat: ${date}</small>
                    <div class="note-actions">
                        <button class="btn-edit" onclick="editNote(${note.id}, '${note.judul}', '${note.isi.replace(/\n/g, '\\n')}')">Edit</button>
                        <button class="btn-delete" onclick="deleteNote(${note.id})">Hapus</button>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        console.error('Error fetching notes:', error);
    }
}

noteForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = noteIdInput.value;
    const judul = judulInput.value;
    const isi = isiInput.value;

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/${id}` : API_URL;

    try {
        await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ judul, isi })
        });
        resetForm();
        fetchNotes();
    } catch (error) {
        console.error('Error saving note:', error);
    }
});

function editNote(id, judul, isi) {
    noteIdInput.value = id;
    judulInput.value = judul;
    isiInput.value = isi;
    saveBtn.textContent = 'Perbarui Catatan';
    cancelBtn.style.display = 'block';
    window.scrollTo(0, 0);
}

cancelBtn.addEventListener('click', resetForm);

function resetForm() {
    noteIdInput.value = '';
    noteForm.reset();
    saveBtn.textContent = 'Simpan Catatan';
    cancelBtn.style.display = 'none';
}

async function deleteNote(id) {
    if (confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
        try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            fetchNotes();
        } catch (error) {
            console.error('Error deleting note:', error);
        }
    }
}