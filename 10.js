function addTodo() {
  const input = document.getElementById("todoInput");
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");
  li.className =
    "flex items-center justify-between bg-slate-800 p-2 rounded";

  li.innerHTML = `
    <div class="flex items-center gap-2">
      <input type="checkbox" onchange="toggleComplete(this)">
      <span>${taskText}</span>
    </div>

    <div class="flex gap-2">
      <button onclick="editTask(this)"
        class="text-yellow-400 hover:text-yellow-300">
        <i class="fa-solid fa-pen"></i>
      </button>

      <button onclick="deleteTask(this)"
        class="text-red-400 hover:text-red-300">
        <i class="fa-solid fa-trash"></i>
      </button>
    </div>
  `;

  document.getElementById("todoList").appendChild(li);
  input.value = "";
}

function toggleComplete(checkbox) {
  const text = checkbox.nextElementSibling;
  text.classList.toggle("line-through");
  text.classList.toggle("text-slate-400");
}

function deleteTask(button) {
  button.closest("li").remove();
}

function deleteCompleted() {
  const items = document.querySelectorAll("#todoList li");
  items.forEach(item => {
    const checkbox = item.querySelector('input[type="checkbox"]');
    if (checkbox && checkbox.checked) {
      item.remove();
    }
  });
}

function editTask(button) {
  const text = button.closest("li").querySelector("span");

  if (text.getAttribute("contenteditable") === "true") {
    text.setAttribute("contenteditable", "false");
    button.innerHTML = `<i class="fa-solid fa-pen"></i>`;
  } else {
    text.setAttribute("contenteditable", "true");
    text.focus();
    button.innerHTML = `<i class="fa-solid fa-check"></i>`;
  }
}