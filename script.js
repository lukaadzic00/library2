const myLibrary = [];

function Book(author, title, pages, read) {
    this.author = author;
    this.title = title;
    this.pages = pages;
    this.read = read;
}

Book.prototype.changeReadStatus = function() {
  this.read = !this.read;
};

function addBookToLibrary(author, title, pages, read) {
    let book = new Book(author, title, pages, read);
    myLibrary.push(book);
}

function myCreateElement(el, text, value) {
    const element = document.createElement(el);
    element.textContent = text + value;
    return element;
}

function displayBooks() {
    myLibrary.forEach((book, index) => {
        const card = createCard(book, book.title, book.author, book.pages, book.read, index);
        container.append(card);
    });
}

function createCard(book, title, author, pages, read, index) {
    const card = document.createElement('div');
    card.classList.add('card');
    
    console.log("Ovo je " + title, author, pages, read);
    const cardTitle = myCreateElement('div', "Title: ", title);
    const cardAuthor = myCreateElement('div', "Author: ", author);
    const cardPages = myCreateElement('div', "Pages: ", pages);
    const cardRead = document.createElement('div');
    if(read === true) {
        cardRead.textContent = "Read: Yes";
    } else {
        cardRead.textContent = "Read: No";
    }

    //Kreira toggle dugme i postavlja event listener
    const toggleBtn = document.createElement('button');
    toggleBtn.textContent = "Toggle";
    toggleBtn.addEventListener('click', () => {
        book.changeReadStatus();
        if(book.read === true) {
            cardRead.textContent = "Read: Yes";
        } else {
            cardRead.textContent = "Read: No";
        }

        console.log(book.title, book.author, book.pages, book.read);
    })

    // Kreira delete dugme i postavlja event listener
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("data-index", index);
    deleteBtn.addEventListener('click', () => {
        myLibrary.splice(index, 1);
        card.remove();
    })

    card.append(cardTitle, cardAuthor, cardPages, cardRead, toggleBtn, deleteBtn);
    return card;
}

//------ POCETAK ------//
//*********************//

const btnAddBook = document.querySelector('#addBook');
const btnConfirm = document.querySelector('#confirm');
const btnCancel = document.querySelector('#cancel');
const dialog = document.querySelector('dialog');
const form = document.querySelector('#form');
const container = document.querySelector('#container');

//------ EVENT LISTENERI ------//
//*****************************//

btnAddBook.addEventListener('click', () => {
    dialog.showModal();
});

btnConfirm.addEventListener('click', (e) => {
    e.preventDefault();
    container.textContent = "";

    const inpAuthor = document.querySelector('#author');
    const inpTitle = document.querySelector('#title');
    const inpPages = document.querySelector('#pages');
    const inpRead = document.querySelector('input[name="read"]:checked');
    const read = inpRead.value === "true";

    addBookToLibrary(inpAuthor.value, inpTitle.value, inpPages.value, read);

    dialog.close();
    form.reset()
    displayBooks();
});

btnCancel.addEventListener('click', () => {
    dialog.close()
    form.reset();
});