import './style.css';

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

//Guardar los dos id de de los nuevos botones
const editBtn = document.getElementById("edit-btn");
const deleteBtn = document.getElementById("delete-btn"); 

//  Para saber qué tarea se seleccionó
let selectedItem = null;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (text === "") return;

  const li = document.createElement("li");
  li.textContent = text;

  list.appendChild(li);
  input.value = "";
  input.focus();
});

//Seleccionar una tarea
list.addEventListener("click", (event) => {
  if (event.target.tagName === "LI") {
    // Quitar selección anterior
    if(selectedItem) selectedItem.classList.remove("selected");
    // Selección nueva
    selectedItem = event.target;
    selectedItem.classList.add("selected");
    //Mostramos el texto en el input para editar
    input.value = selectedItem.textContent;
    input.focus();
  }
});

//Editar una tarea
editBtn.addEventListener("click", () => {
    if (!selectedItem) return alert ("seleccionar una tarea");

    const newText = input.value.trim();
    if(!newText) return;

    selectedItem.textContent = newText;
    input.value = "";
    selectedItem.classList.remove("selected");
    selectedItem = null;
})

//Eliminar una tarea
deleteBtn.addEventListener("click", () =>{
    if(!selectedItem) return alert("Seleccionar una tarea");

    selectedItem.remove();
    selectedItem = null;
    input.value = "";
})