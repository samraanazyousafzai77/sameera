let books = [
    {
        title: "Harry Potter",
        author: "J.K. Rowling",
        category: "Novel",
        borrowed: false,
        borrower: ""
    },
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        category: "Novel",
        borrowed: false,
        borrower: ""
    },
    {
        title: "Computer Science Basics",
        author: "John Smith",
        category: "Book",
        borrowed: false,
        borrower: ""
    }
];

let students = [];
const backgroundLogoPath = "images/book2.jpg";

function setBackgroundLogo() {
    const logoDiv = document.querySelector('.book2');
    if (logoDiv) {
        logoDiv.style.backgroundImage = `url('${book2}')`;
    }
}

function displayBooks(data = books) {
    const list = document.getElementById("bookList");
    list.innerHTML = "";

    data.forEach((book, index) => {
        list.innerHTML += `
        <tr>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.category}</td>
            <td class="${book.borrowed ? 'borrowed' : 'available'}">
                ${book.borrowed ? `Borrowed by ${book.borrower}` : 'Available'}
            </td>
            <td>
                ${
                    !book.borrowed
                    ? `<button class="borrow-btn" onclick="borrowBook(${index})">Borrow</button>`
                    : `<button class="return-btn" onclick="returnBook(${index})">Return</button>`
                }
                <button class="delete-btn" onclick="deleteBook(${index})">Delete</button>
            </td>
        </tr>
        `;
    });

    displayStudents();
    populateBookSelectors();
}

function addBook() {
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const category = document.getElementById("category").value;

    if(title === "" || author === "") {
        alert("Please fill all fields.");
        return;
    }

    books.push({
        title,
        author,
        category,
        borrowed: false,
        borrower: ""
    });

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";

    displayBooks();
}

function addStudent() {
    const name = document.getElementById("studentName").value.trim();
    const id = document.getElementById("studentId").value.trim();
    const studentClass = document.getElementById("studentClass").value.trim();

    if (!name || !id || !studentClass) {
        alert("Please fill in all student fields.");
        return;
    }

    students.push({
        name,
        id,
        studentClass
    });

    document.getElementById("studentName").value = "";
    document.getElementById("studentId").value = "";
    document.getElementById("studentClass").value = "";

    displayStudents();
    populateBookSelectors();
}

function displayStudents() {
    const studentList = document.getElementById("studentList");
    studentList.innerHTML = "";

    students.forEach(student => {
        studentList.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.id}</td>
                <td>${student.studentClass}</td>
            </tr>
        `;
    });
}

function populateBookSelectors() {
    const issueBook = document.getElementById("issueBook");
    const returnBook = document.getElementById("returnBook");
    const issueStudent = document.getElementById("issueStudent");

    issueBook.innerHTML = "";
    returnBook.innerHTML = "";
    issueStudent.innerHTML = "";

    const availableBooks = books.filter(book => !book.borrowed);
    const borrowedBooks = books.filter(book => book.borrowed);

    if (availableBooks.length === 0) {
        issueBook.innerHTML = '<option value="">No available books</option>';
    } else {
        issueBook.innerHTML = '<option value="">Select a book</option>' +
            availableBooks.map((book, index) => `<option value="${books.indexOf(book)}">${book.title}</option>`).join('');
    }

    if (borrowedBooks.length === 0) {
        returnBook.innerHTML = '<option value="">No borrowed books</option>';
    } else {
        returnBook.innerHTML = '<option value="">Select a borrowed book</option>' +
            borrowedBooks.map((book, index) => `<option value="${books.indexOf(book)}">${book.title} (by ${book.borrower})</option>`).join('');
    }

    if (students.length === 0) {
        issueStudent.innerHTML = '<option value="">No admitted students</option>';
    } else {
        issueStudent.innerHTML = '<option value="">Select a student</option>' +
            students.map((student, index) => `<option value="${index}">${student.name} (${student.id})</option>`).join('');
    }
}

function issueBook() {
    const bookIndex = document.getElementById("issueBook").value;
    const studentIndex = document.getElementById("issueStudent").value;

    if (bookIndex === "" || studentIndex === "") {
        alert("Please select a book and a student to issue.");
        return;
    }

    const student = students[studentIndex];
    books[bookIndex].borrowed = true;
    books[bookIndex].borrower = student.name;

    displayBooks();
    alert(`${books[bookIndex].title} has been issued to ${student.name}.`);
}

function returnSelectedBook() {
    const bookIndex = document.getElementById("returnBook").value;

    if (bookIndex === "") {
        alert("Please select a borrowed book to return.");
        return;
    }

    books[bookIndex].borrowed = false;
    books[bookIndex].borrower = "";

    displayBooks();
    alert(`${books[bookIndex].title} has been returned to the library.`);
}

function borrowBook(index) {
    books[index].borrowed = true;
    displayBooks();
}

function returnBook(index) {
    books[index].borrowed = false;
    books[index].borrower = "";
    displayBooks();
}

function deleteBook(index) {
    books.splice(index, 1);
    displayBooks();
}

function searchBooks() {
    const keyword = document
        .getElementById("search")
        .value
        .toLowerCase();

    const filtered = books.filter(book =>
        book.title.toLowerCase().includes(keyword)
    );

    displayBooks(filtered);
}

displayBooks();
setBackgroundLogo();