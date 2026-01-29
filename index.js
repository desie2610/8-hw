const input = document.getElementById("bookmarkInput");
const button = document.getElementById("addBookmarkBtn");
const list = document.getElementById("bookmarkList");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

function saveToLocalStorage() {
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}

function showBookmarks() {
  list.innerHTML = "";

  for (let i = 0; i < bookmarks.length; i++) {
    const li = document.createElement("li");

    const link = document.createElement("a");
    link.href = bookmarks[i];
    link.textContent = bookmarks[i];
    link.target = "_blank";

    const editButton = document.createElement("button");
    editButton.textContent = "Редагувати";
    editButton.onclick = function () {
      const newUrl = prompt("Введи новий URL", bookmarks[i]);
      if (newUrl !== null && newUrl !== "") {
        bookmarks[i] = newUrl;
        saveToLocalStorage();
        showBookmarks();
      }
    };

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Видалити";
    deleteButton.className = "delete";
    deleteButton.onclick = function () {
      bookmarks.splice(i, 1);
      saveToLocalStorage();
      showBookmarks();
    };

    li.appendChild(link);
    li.appendChild(editButton);
    li.appendChild(deleteButton);

    list.appendChild(li);
  }
}


button.addEventListener("click", function () {
  const value = input.value;

  if (value === "") {
    return;
  }

  bookmarks.push(value);
  saveToLocalStorage();
  showBookmarks();

  input.value = "";
});

showBookmarks();





const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const saveButton = document.getElementById("saveBtn");

const savedUsername = localStorage.getItem("username");
const savedPassword = localStorage.getItem("password");

if (savedUsername !== null) {
  usernameInput.value = savedUsername;
}

if (savedPassword !== null) {
  passwordInput.value = savedPassword;
}

saveButton.addEventListener("click", function () {
  const usernameValue = usernameInput.value;
  const passwordValue = passwordInput.value;

  localStorage.setItem("username", usernameValue);
  localStorage.setItem("password", passwordValue);

  alert("Дані збережено");
});