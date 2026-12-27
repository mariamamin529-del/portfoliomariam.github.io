// library-demo.js - Library system in the browser
// Books are saved in this browser with localStorage.

const bookForm = document.querySelector("#bookForm");
const rows = document.querySelector("#bookRows");
const searchBox = document.querySelector("#bookSearch");
const messageBox = document.querySelector("#bookMessage");

let books = [
  { id: "1", title: "C Programming", issued: true },
  { id: "2", title: "Web Design", issued: false }
];

// Use the saved books if this visitor has some
try {
  const saved = localStorage.getItem("books");
  if (saved !== null) books = JSON.parse(saved);
} catch (error) {
  // Saving is blocked in this browser. The demo still works without it.
}

function save() {
  try {
    localStorage.setItem("books", JSON.stringify(books));
  } catch (error) {}
}

// Draws the table again after every change
function showBooks() {
  const word = searchBox.value.trim().toLowerCase();
  rows.innerHTML = "";

  for (const book of books) {
    const matches = book.id.includes(word) || book.title.toLowerCase().includes(word);
    if (!matches) continue;

    const row = rows.insertRow();
    row.insertCell().textContent = book.id;
    row.insertCell().textContent = book.title;
    row.insertCell().textContent = book.issued ? "Issued" : "Available";

    // An issued book can only be returned. An available book can only be issued.
    const button = document.createElement("button");
    button.type = "button";
    button.className = "small-button";
    button.textContent = book.issued ? "Return" : "Issue";
    button.setAttribute("aria-label", button.textContent + " " + book.title);
    button.addEventListener("click", function () {
      book.issued = !book.issued;
      save();
      showBooks();
      messageBox.textContent = book.title + (book.issued ? " was issued." : " was returned.");
    });
    row.insertCell().append(button);
  }

  if (rows.rows.length === 0) {
    rows.insertRow().insertCell().textContent = "No books found.";
  }
}

bookForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const id = bookForm.elements.id.value.trim();
  const title = bookForm.elements.title.value.trim();
  const idUsed = books.some(function (book) { return book.id === id; });

  if (!/^[0-9]+$/.test(id)) {
    messageBox.textContent = "ID must be a number.";
  } else if (idUsed) {
    messageBox.textContent = "This ID already exists.";
  } else if (title === "") {
    messageBox.textContent = "Please enter a title.";
  } else {
    books.push({ id: id, title: title, issued: false });
    save();
    bookForm.reset();
    searchBox.value = "";
    showBooks();
    messageBox.textContent = title + " was added.";
  }
});

searchBox.addEventListener("input", showBooks);
showBooks();
