// ===== HTML Elements Select kora =====
const bookForm = document.getElementById("book-form"); // Form
const titleInput = document.getElementById("title"); // Title input
const authorInput = document.getElementById("author"); // Author input
const idInput = document.getElementById("bookId"); // ID input
const bookList = document.getElementById("book-list"); // Book card container
const searchInput = document.getElementById("search"); // Search input

// ===== Default Book List ===== (10 books)
const defaultBooks = [
  { title: "The Alchemist", author: "Paulo Coelho", id: "B001" },
  { title: "Harry Potter", author: "J.K. Rowling", id: "B002" },
  { title: "1984", author: "George Orwell", id: "B003" },
  { title: "To Kill a Mockingbird", author: "Harper Lee", id: "B004" },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", id: "B005" },
  { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", id: "B006" },
  { title: "Think and Grow Rich", author: "Napoleon Hill", id: "B007" },
  { title: "Atomic Habits", author: "James Clear", id: "B008" },
  { title: "Deep Work", author: "Cal Newport", id: "B009" },
  { title: "The 7 Habits of Highly Effective People", author: "Stephen Covey", id: "B010" }
];

// ===== Load books from localStorage or set default =====
let books = JSON.parse(localStorage.getItem("books"));
if (!books || books.length === 0) {
  books = defaultBooks;
  localStorage.setItem("books", JSON.stringify(books));
}

// ===== Initial Display =====
displayBooks();

// ===== Add Book Function =====
bookForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Page reload stop

  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  const id = idInput.value.trim();

  if (title && author && id) {
    const newBook = { title, author, id };
    books.push(newBook); // Array te add kora
    localStorage.setItem("books", JSON.stringify(books)); // Local storage update
    displayBooks(); // UI refresh
    titleInput.value = authorInput.value = idInput.value = ""; // Clear input
  } else {
    alert("Please fill all fields!"); // Warning
  }
});

// ===== Display Books =====
function displayBooks(list = books) {
  bookList.innerHTML = ""; // Purono card clear

  list.forEach((book, index) => {
    const card = document.createElement("div");
    card.classList.add("book-card");

    card.innerHTML = `
      <h3>${book.title}</h3>
      <p>Author: ${book.author}</p>
      <p>ID: ${book.id}</p>
      <button class="delete-btn" onclick="deleteBook(${index})">Delete</button>
    `;

    bookList.appendChild(card); // DOM e add kora
  });
}

// ===== Delete Book =====
function deleteBook(index) {
  books.splice(index, 1); // Array theke remove
  localStorage.setItem("books", JSON.stringify(books)); // Update storage
  displayBooks(); // Refresh UI
}

// ===== Search Book =====
searchInput.addEventListener("input", () => {
  const text = searchInput.value.toLowerCase(); // Input lower case

  const filtered = books.filter(
    (book) =>
      book.title.toLowerCase().includes(text) ||
      book.author.toLowerCase().includes(text) ||
      book.id.toLowerCase().includes(text)
  );

  displayBooks(filtered); // Filtered books show
});
