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
addBookToLibrary("The Mountain is You", "Brianna", 241, true);

function display(){
    myLibrary.forEach((item) => {
        const container = document.createElement("div");
        container.classList = "card";

        const content = `
        <div class="card">
            <h2>${item.title}</h2>
            <h3>${item.author}</h3>
            <p>${item.pages} pages</p>
            <p>${item.read}</p>
            <button>Remove</button>
            <button>Not Read Yet</button>
        </div>
        `;

        cont.innerHTML += content;
    })
}

display();

const dialog = document.getElementById("newBook");
document.getElementById("new").addEventListener("click", () => {
    dialog.style.display = "block";
    dialog.showModal();
});
document.getElementById("close").addEventListener("click", () => {
    dialog.close();
    dialog.style.display = "none";
});
