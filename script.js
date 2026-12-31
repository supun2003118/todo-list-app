const taskForm = document.querySelector(".task-input-form");
const taskInput = document.querySelector(".task-input");
const taskList = document.querySelector(".task-list");
const emptyState = document.querySelector(".empty-state");

const tasks = [];
let nextTaskId = 1;

function renderTasks() {
	taskList.replaceChildren();

	tasks.forEach((task) => {
		const taskItem = document.createElement("li");
		taskItem.className = "task-item";

		const taskCheckbox = document.createElement("input");
		taskCheckbox.type = "checkbox";
		taskCheckbox.className = "task-checkbox";
		taskCheckbox.checked = task.completed;
		taskCheckbox.disabled = true;
		taskCheckbox.setAttribute("aria-label", `Completion status for ${task.text}`);

		const taskText = document.createElement("span");
		taskText.className = "task-text";
		taskText.textContent = task.text;

		taskItem.append(taskCheckbox, taskText);
		taskList.appendChild(taskItem);
	});

	emptyState.hidden = tasks.length > 0;
}

renderTasks();

taskForm.addEventListener("submit", (event) => {
	event.preventDefault();

	const taskText = taskInput.value.trim();

	if (taskText === "") {
		taskInput.setCustomValidity("Please enter a task before adding it.");
		taskInput.reportValidity();
		return;
	}

	taskInput.setCustomValidity("");

	const task = {
		id: nextTaskId,
		text: taskText,
		completed: false,
	};

	nextTaskId += 1;
	tasks.push(task);
	renderTasks();

	taskInput.value = "";
	taskInput.focus();
});

taskInput.addEventListener("input", () => {
	taskInput.setCustomValidity("");
});
