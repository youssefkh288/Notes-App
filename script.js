const notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".btn");

createBtn.addEventListener("click", () => {

    const noteWrapper = document.createElement("div");
    noteWrapper.className = "note-wrapper";


    const inputBox = document.createElement("div");
    inputBox.className = "input-box";
    inputBox.setAttribute("contenteditable", "true");
    inputBox.setAttribute("data-placeholder", "Enter note...");


    const deleteBtn = document.createElement("img");
    deleteBtn.src = "images/delete.png";
    deleteBtn.className = "delete-icon";

    noteWrapper.appendChild(inputBox);
    noteWrapper.appendChild(deleteBtn);
    notesContainer.appendChild(noteWrapper);

    inputBox.focus();
});


notesContainer.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete-icon")) {
        e.target.parentElement.remove();
    }
});
