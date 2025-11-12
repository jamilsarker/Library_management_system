// --- Library Management System (Easy Version with Default Books) ---
// Books will be stored in localStorage and displayed as cards.

// Select important elements
const bookForm = document.getElementById("book-form");
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const idInput = document.getElementById("bookId");
const bookList = document.getElementById("book-list");
const searchInput = document.getElementById("search");

// --- Default sample books (only used on first load) ---
const defaultBooks = [
  { title: "The Alchemist", author: "Paulo Coelho", id: "B001" },
  { title: "Harry Potter", author: "J.K. Rowling", id: "B002" },
  { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", id: "B003" },
  { title: "The Hobbit", author: "J.R.R. Tolkien", id: "B004" },
  { title: "Atomic Habits", author: "James Clear", id: "B005" },
  { title: "1984", author: "George Orwell", id: "B006" },
  { title: "Pride and Prejudice", author: "Jane Austen", id: "B007" },
];

// --- Load books from localStorage or set default ---
let books = JSON.parse(localStorage.getItem("books"));
if (!books || books.length === 0) {
  books = defaultBooks;
  localStorage.setItem("books", JSON.stringify(books));
}
displayBooks();

// --- Add new book ---
bookForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  const id = idInput.value.trim();

  if (title && author && id) {
    const newBook = { title, author, id };
    books.push(newBook);
    localStorage.setItem("books", JSON.stringify(books));
    displayBooks();

    titleInput.value = "";
    authorInput.value = "";
    idInput.value = "";
  } else {
    alert("Please fill all fields!");
  }
});

// --- Show books as cards ---
function displayBooks(list = books) {
  bookList.innerHTML = "";

  list.forEach((book, index) => {
    const card = document.createElement("div");
    card.classList.add("book-card");

    card.innerHTML = `
      <h3>${book.title}</h3>
      <p>Author: ${book.author}</p>
      <p>ID: ${book.id}</p>
      <button class="delete-btn" onclick="deleteBook(${index})">Delete</button>
    `;

    bookList.appendChild(card);
  });
}

// --- Delete a book ---
function deleteBook(index) {
  books.splice(index, 1);
  localStorage.setItem("books", JSON.stringify(books));
  displayBooks();
}

// --- Search books instantly ---
searchInput.addEventListener("input", () => {
  const text = searchInput.value.toLowerCase();
  const filtered = books.filter(
    (book) =>
      book.title.toLowerCase().includes(text) ||
      book.author.toLowerCase().includes(text) ||
      book.id.toLowerCase().includes(text)
  );
  displayBooks(filtered);
});
