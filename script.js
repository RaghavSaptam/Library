const myLibrary = []

function Book(title, author, pages, read){
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

function addBookToLibrary(title, author, pages, read){
    myLibrary.push(new Book(title, author, pages, read));
}

addBookToLibrary("Atomic Habits", "James Clear", 320, false);
addBookToLibrary("Dune", "Frank Herbert", 412, true);

function display(){

}
