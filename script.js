var idInput = document.getElementById("id");
var titleInput = document.getElementById("title");
var authorInput = document.getElementById("author");
var pagesInput = document.getElementById("pages");
var descriptionInput = document.getElementById("description");
var submitBtn = document.getElementById("submit");
var editBtn = document.getElementById("edit");
var clearBtn = document.getElementById("clear");
var bookForm = document.getElementById("bookForm");
var tableBody = document.getElementById("tableBody");
var searchInput = document.getElementById("searchInput");

var booksContainer = [];
if (localStorage.getItem("books")!= null) {
    booksContainer = JSON.parse(localStorage.getItem("books"));
    displayBooks();
}

function addBook() {
  var book = {
    id: idInput.value,
    title: titleInput.value,
    author: authorInput.value,
    pages: pagesInput.value,
    description: descriptionInput.value,
  };
  booksContainer.push(book);
  localStorage.setItem("books", JSON.stringify(booksContainer));
  displayBooks();
  clearForm();
  console.log(booksContainer);
}

function displayBooks() {
  temp = ``;
  booksContainer.forEach(function (book, index) {
    temp += `
        <tr class="text-center">
            <td>${book.id}</td>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.pages}</td>
            <td>
              <button onclick="prepareEdit(${index})" class="btn btn-sm edit-btn">
                <i class="fa-solid fa-pen-to-square "></i>
              </button>
              <button onclick="deleteBook(${index})"class="btn btn-sm delete-btn">
                <i class="fa-solid fa-trash"></i>
              </button>
            </td>
          </tr>
        `;
  });
  tableBody.innerHTML = temp;
}

function clearForm() {
  idInput.value = "";
  titleInput.value = "";
  authorInput.value = "";
  pagesInput.value = "";
  descriptionInput.value = "";
}

function deleteBook(index) {
  booksContainer.splice(index, 1);
  displayBooks();
  localStorage.setItem("books", JSON.stringify(booksContainer));    
}

function clearBooks() {
  booksContainer = [];
  localStorage.clear('books');
  displayBooks();
}

var currentEditIndex;
function prepareEdit(index) {
  currentEditIndex = index;
  idInput.value = booksContainer[index].id;
  titleInput.value = booksContainer[index].title;
  authorInput.value = booksContainer[index].author;
  pagesInput.value = booksContainer[index].pages;
  descriptionInput.value = booksContainer[index].description;

  editBtn.classList.remove("d-none");
  submitBtn.classList.add("d-none");
}

function editBook() {
  booksContainer[currentEditIndex].id = idInput.value;
  booksContainer[currentEditIndex].title = titleInput.value;
  booksContainer[currentEditIndex].author = authorInput.value;
  booksContainer[currentEditIndex].pages = pagesInput.value;
  booksContainer[currentEditIndex].description = descriptionInput.value;
    localStorage.setItem("books", JSON.stringify(booksContainer));

  displayBooks();
  clearForm();
  editBtn.classList.add("d-none");
  submitBtn.classList.remove("d-none");
}

function searchBooks(e) {
  var searchTerm = e.target.value.toLowerCase();
  var temp = "";

  for (var i = 0; i < booksContainer.length; i++) {
    if (
      booksContainer[i].title.toLowerCase().includes(searchTerm) ||
      booksContainer[i].author.toLowerCase().includes(searchTerm)
    ) {
      temp += `
        <tr class="text-center">
          <td>${booksContainer[i].id}</td>
          <td>${booksContainer[i].title}</td>
          <td>${booksContainer[i].author}</td>
          <td>${booksContainer[i].pages}</td>
          <td>
            <button onclick="prepareEdit(${i})" class="btn btn-sm edit-btn">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button onclick="deleteBook(${i})" class="btn btn-sm delete-btn">
              <i class="fa-solid fa-trash"></i>
            </button>
          </td>
        </tr>
      `;
    }
  }

  tableBody.innerHTML = temp;
}

bookForm.addEventListener("submit", function (e) {
  e.preventDefault();
  addBook();
});
clearBtn.addEventListener("click", clearBooks);
editBtn.addEventListener("click", editBook);
searchInput.addEventListener("input", searchBooks);
