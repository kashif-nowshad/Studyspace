
// Get HTML elements

const notesContainer =
    document.getElementById("notesContainer");

const totalNotes =
    document.getElementById("totalNotes");

const totalSubjects =
    document.getElementById("totalSubjects");

const searchInput =
    document.getElementById("searchInput");

const noteModal =
    document.getElementById("noteModal");

const noteTitle =
    document.getElementById("noteTitle");

const noteSubject =
    document.getElementById("noteSubject");

const noteContent =
    document.getElementById("noteContent");

const addNoteButton =
    document.getElementById("addNoteButton");

const saveNoteButton =
    document.getElementById("saveNoteButton");

const closeModalButton =
    document.getElementById("closeModalButton");

const filterButtons =
    document.querySelectorAll(".filter");


// Load saved notes from browser storage

let notes = JSON.parse(
    localStorage.getItem("studySpaceNotes") || "[]"
);

let selectedSubject = "All";


// Save notes in browser storage

function saveNotes() {

    localStorage.setItem(
        "studySpaceNotes",
        JSON.stringify(notes)
    );

}


// Update dashboard numbers

function updateStatistics() {

    totalNotes.textContent = notes.length;

    const subjects = new Set(
        notes.map(note => note.subject)
    );

    totalSubjects.textContent = subjects.size;

}


// Display notes

function displayNotes() {

    notesContainer.innerHTML = "";

    const searchText =
        searchInput.value.toLowerCase();

    const filteredNotes = notes.filter(note => {

        const matchesSubject =
            selectedSubject === "All" ||
            note.subject === selectedSubject;

        const matchesSearch =
            note.title.toLowerCase().includes(searchText) ||
            note.content.toLowerCase().includes(searchText) ||
            note.subject.toLowerCase().includes(searchText);

        return matchesSubject && matchesSearch;

    });


    if (filteredNotes.length === 0) {

        notesContainer.innerHTML =
            '<p class="empty-message">No notes found. Add your first note! 📚</p>';

    }


    filteredNotes.forEach(note => {

        const noteCard =
            document.createElement("div");

        noteCard.className = "note-card";


        const title = document.createElement("h3");
        title.textContent = note.title;

        const subject = document.createElement("span");
        subject.className = "subject-label";
        subject.textContent = note.subject;

        const content = document.createElement("p");
        content.textContent = note.content;

        const deleteButton =
            document.createElement("button");

        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete Note";

        deleteButton.addEventListener("click", () => {

            deleteNote(note.id);

        });


        noteCard.appendChild(subject);
        noteCard.appendChild(title);
        noteCard.appendChild(content);
        noteCard.appendChild(deleteButton);

        notesContainer.appendChild(noteCard);

    });


    updateStatistics();

}


// Add a new note

function addNote() {

    const title = noteTitle.value.trim();
    const subject = noteSubject.value;
    const content = noteContent.value.trim();

    if (!title || !content) {

        alert("Please enter both title and content!");

        return;

    }


    const newNote = {

        id: Date.now(),

        title: title,

        subject: subject,

        content: content

    };


    notes.unshift(newNote);

    saveNotes();

    displayNotes();

    noteTitle.value = "";
    noteContent.value = "";

    noteModal.style.display = "none";

}


// Delete a note

function deleteNote(noteId) {

    const confirmed =
        confirm("Are you sure you want to delete this note?");

    if (!confirmed) return;

    notes = notes.filter(
        note => note.id !== noteId
    );

    saveNotes();

    displayNotes();

}


// Open modal

addNoteButton.addEventListener("click", () => {

    noteModal.style.display = "flex";

});


// Save note

saveNoteButton.addEventListener("click", addNote);


// Close modal

closeModalButton.addEventListener("click", () => {

    noteModal.style.display = "none";

});


// Search notes

searchInput.addEventListener("input", displayNotes);


// Filter notes by subject

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedSubject =
            button.dataset.subject;

        filterButtons.forEach(filter => {

            filter.classList.remove("active");

        });

        button.classList.add("active");

        displayNotes();

    });

});


// Close modal by tapping outside it

noteModal.addEventListener("click", event => {

    if (event.target === noteModal) {

        noteModal.style.display = "none";

    }

});


// Load notes when website opens

displayNotes();
