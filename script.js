document.addEventListener("DOMContentLoaded", function () {
  const list = document.querySelector("#movie-list ul");
  const forms = document.forms;

  // delete or edit movies
  list.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete")) {
      // delete item
      const li = e.target.parentElement;
      li.parentNode.removeChild(li);
    }

    if (e.target.classList.contains("edit")) {
      // edit item
      const li = e.target.parentElement;
      const newText = prompt("Edit the item:", li.querySelector(".name").textContent);
      if (newText !== null && newText.trim() !== "") {
        li.querySelector(".name").textContent = newText;
      }
    }
  });
 
  // add movie
  const addMovieForm = forms["add-movie"];
  addMovieForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const value = addMovieForm.querySelector('input[type="text"]').value.trim();
    if (!value) {
      alert("Please enter a movie name!");
      return;
    }

    const li = document.createElement("li");
    const movieName = document.createElement("span");
    const editBtn = document.createElement("span");
    const deleteBtn = document.createElement("span");

    movieName.textContent = value;
    editBtn.textContent = "Edit";
    deleteBtn.textContent = "Delete";

    editBtn.innerHTML = '<i class="fa-solid fa-pen-nib"></i>Edit';

    movieName.classList.add("name");
    editBtn.classList.add("edit");
    deleteBtn.classList.add("delete");

    li.appendChild(movieName);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    list.appendChild(li);

    addMovieForm.reset();
  });
  const toggle = document.getElementById('theme-toggle');
toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  toggle.textContent = document.body.classList.contains('dark-mode')
    ? 'Light Mode'
    : 'Dark Mode';
});

});
