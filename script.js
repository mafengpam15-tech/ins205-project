function addTask() {
  // Get the value typed into the input box
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  // If the box is empty, do nothing
  if (taskText === "") return;

  // Create a new list item
  const li = document.createElement("li");

  // Add the text and a delete button to the list item
  li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn" onclick="this.parentElement.remove()">Delete</button>
    `;

  // Add the new item to our task list in the HTML
  document.getElementById("taskList").appendChild(li);

  // Clear the input field for the next task
  taskInput.value = "";
}
