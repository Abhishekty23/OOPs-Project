class Library {
  constructor() {
    this.books = [];
  }
  addBooks(books) {
    this.books.push(...books);
  }
  listAllBooks() {
    this.books.forEach(function (book, index) {
      console.log(` ${index + 1} ) ${book.name} by ${book.author}`);
    });
  }
}

class Book {
  constructor(name, isbn, price, author) {
    this.name = name;
    this.isbn = isbn;
    this.price = price;
    this.author = author;
    this.readStatus = false;
  }

  info() {
    console.log(
      `${this.readStatus ? "✅" : "❌"}  ${this.name} is written by ${this.author} and you have ${this.readStatus ? "read it" : "not read this book"} and is vailable at Amazon at a price range of ${this.price} `,
    );
  }

  chageReadStatus() {
    this.readStatus = !this.readStatus;
  }
}

let jhasiLibrary = new Library();
let book1 = new Book("Wealth is life", "2bhsgtfahjgas", 199, "Abhishek Tyagi");
let book2 = new Book("Adventure", "6hgdvgtffhas", 499, "Harsh Vandana");
let book3 = new Book(
  "Money is a Race",
  "8ghhgfsgtfahhhfds",
  999,
  "Aditya Sharma",
);

jhasiLibrary.addBooks([book1, book2, book3]);
