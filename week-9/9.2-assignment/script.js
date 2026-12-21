/*
  AI-Generated Script

  Author: Makinna Campbell
  Date: 12.20.26
  Filename: script.js
*/
"use strict";

// Simulates loading books asynchronously
function getBooks() {
  // CHANGE: moved the array inside the function so it is not global
  const books = [
    { title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937 },
    { title: "Charlotte's Web", author: "E.B. White", year: 1952 },
    { title: "Matilda", author: "Roald Dahl", year: 1988 }
  ];

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // CHANGE: added an error case
      if (books.length > 0) {
        resolve(books);
      } else {
        reject("No books were found.");
      }
    }, 1000);
  });
}

// Displays the books on the webpage
function displayBooks(bookData) {
  const bookList = document.getElementById("book-list");

  bookList.innerHTML = "";

  bookData.forEach((book) => {
    const bookDiv = document.createElement("div");
    bookDiv.className = "book";

    bookDiv.innerHTML = `
      <h2>${book.title}</h2>
      <p>Author: ${book.author}</p>
      <p>Year: ${book.year}</p>
    `;

    bookList.appendChild(bookDiv);
  });
}

// Loads the books before displaying them
async function loadBooks() {
  // CHANGE: added try/catch to handle success and error
  try {
    const bookData = await getBooks();
    displayBooks(bookData);
  } catch (error) {
    document.getElementById("book-list").textContent = error;
  }
}

// Button event listener
document.getElementById("load-books").addEventListener("click", () => {
  loadBooks();
});
