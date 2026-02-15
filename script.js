// Select elements
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// Add task when button is clicked
addButton.addEventListener("click", addTask);

// Add task when Enter key is pressed
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

// Function to add a new task
function addTask() {
  const taskText = taskInput.value.trim();

  // Prevent empty tasks
  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  // Create list item
  const li = document.createElement("li");
  li.textContent = taskText;

  // Toggle completed state
  li.addEventListener("click", function () {
    li.classList.toggle("completed");
  });

  // Create delete button
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "X";
  deleteButton.className = "delete-button";

  // Delete task
  deleteButton.addEventListener("click", function (e) {
    e.stopPropagation(); // Prevent marking complete
    taskList.removeChild(li);
  });

  // Append delete button to task
  li.appendChild(deleteButton);

  // Add task to list
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
}
