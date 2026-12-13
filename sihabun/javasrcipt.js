let notes = JSON.parse(localStorage.getItem("notes")) || [];
let cards = JSON.parse(localStorage.getItem("cards")) || [];

// Display Notes
function showNotes() {
    let list = document.getElementById("notesList");
    list.innerHTML = "";

    notes.forEach((note, index) => {
        list.innerHTML += `
            <div class="item">
                <h3>${note.title}</h3>
                <p>${note.text}</p>
                <button class="delete"
                    onclick="deleteNote(${index})">
                    Delete
                </button>
            </div>
        `;
    });
}

// Add Note
function addNote() {
    let title = document.getElementById("noteTitle").value;
    let text = document.getElementById("noteText").value;

    if (title.trim() === "" || text.trim() === "") {
        alert("Please enter title and note!");
        return;
    }

    notes.push({ title, text });

    localStorage.setItem("notes", JSON.stringify(notes));

    document.getElementById("noteTitle").value = "";
    document.getElementById("noteText").value = "";

    showNotes();
}

// Delete Note
function deleteNote(index) {
    notes.splice(index, 1);

    localStorage.setItem("notes", JSON.stringify(notes));

    showNotes();
}

// Display Flashcards
function showCards() {
    let list = document.getElementById("cardList");
    list.innerHTML = "";

    cards.forEach((card, index) => {
        list.innerHTML += `
            <div class="card"
                onclick="flipCard(${index})">
                <h3 id="card-${index}">
                    ${card.question}
                </h3>
                <p>Click to see answer</p>
                <button class="delete"
                    onclick="event.stopPropagation(); deleteCard(${index})">
                    Delete
                </button>
            </div>
        `;
    });
}

// Add Flashcard
function addCard() {
    let question = document.getElementById("question").value;
    let answer = document.getElementById("answer").value;

    if (question.trim() === "" || answer.trim() === "") {
        alert("Please enter question and answer!");
        return;
    }

    cards.push({ question, answer });

    localStorage.setItem("cards", JSON.stringify(cards));

    document.getElementById("question").value = "";
    document.getElementById("answer").value = "";

    showCards();
}

// Flip Flashcard
function flipCard(index) {
    let element = document.getElementById("card-" + index);

    if (element.innerText === cards[index].question) {
        element.innerText = cards[index].answer;
    } else {
        element.innerText = cards[index].question;
    }
}

// Delete Flashcard
function deleteCard(index) {
    cards.splice(index, 1);

    localStorage.setItem("cards", JSON.stringify(cards));

    showCards();
}

// Load saved data
showNotes();
showCards();