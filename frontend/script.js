const API_URL = "http://localhost:8080/api/books";

window.onload = fetchBooks;

function fetchBooks() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => displayBooks(data));
}

function displayBooks(books) {
    const tbody = document.getElementById("bookTableBody");
    tbody.innerHTML = "";
    books.forEach(book => {
        tbody.innerHTML += `
            <tr>
                <td>${book.id}</td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>
                    <button class="btn-edit" onclick="editBook(${book.id}, '${book.title}', '${book.author}')">Edit</button>
                    <button class="btn-delete" onclick="deleteBook(${book.id})">Delete</button>
                </td>
            </tr>`;
    });
}

function editBook(id, title, author) {
    document.getElementById("bookId").value = id;
    document.getElementById("title").value = title;
    document.getElementById("author").value = author;
    document.getElementById("formTitle").innerText = "Edit Book Mode";
    document.getElementById("submitBtn").innerText = "Update Book";
    document.getElementById("cancelBtn").style.display = "inline";
}

function resetForm() {
    document.getElementById("bookId").value = "";
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("formTitle").innerText = "Add/Edit Book";
    document.getElementById("submitBtn").innerText = "Add Book";
    document.getElementById("cancelBtn").style.display = "none";
}

function addBook() {
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, author })
    }).then(() => {
        fetchBooks(); // Refresh list
        document.getElementById("title").value = "";
        document.getElementById("author").value = "";
    });
}

function deleteBook(id) {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
        .then(() => fetchBooks());
}
// SEARCH FUNCTION
function searchBooks() {
    const query = document.getElementById("searchInput").value;
    fetch(`${API_URL}/search?title=${query}`)
        .then(res => res.json())
        .then(data => displayBooks(data));
}

// UPDATED ADD FUNCTION WITH UNIQUE CHECK
function addBook() {
    const id = document.getElementById("bookId").value;
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    
    const method = id ? "PUT" : "POST";
    const url = id ? `${API_URL}/${id}` : API_URL;

    fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, author })
    }).then(response => {
        if (!response.ok) {
            // This catches the "Unique" error from the backend
            return response.text().then(text => { alert(text); });
        }
        resetForm();
        fetchBooks();
    });
}

// PRE-FILL FORM FOR EDITING
function editBook(id, title, author) {
    document.getElementById("bookId").value = id;
    document.getElementById("title").value = title;
    document.getElementById("author").value = author;
    document.getElementById("formTitle").innerText = "Edit Book";
    document.getElementById("submitBtn").innerText = "Update Book";
    document.getElementById("cancelBtn").style.display = "inline";
}

function resetForm() {
    document.getElementById("bookId").value = "";
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("formTitle").innerText = "Add New Book";
    document.getElementById("submitBtn").innerText = "Add Book";
    document.getElementById("cancelBtn").style.display = "none";
}