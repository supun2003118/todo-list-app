const taskForm = document.querySelector(".task-input-form");
const taskInput = document.querySelector(".task-input");
const taskList = document.querySelector(".task-list");
const emptyState = document.querySelector(".empty-state");
const filterBar = document.querySelector(".filters");
const filterButtons = document.querySelectorAll(".filter-btn");

const STORAGE_KEY = "todoTasks";

function saveTasks() {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
	} catch (error) {
		console.warn("Tasks could not be saved to Local Storage.", error);
	}
}

function loadTasks() {
	try {
		const savedTasks = localStorage.getItem(STORAGE_KEY);
		if (savedTasks === null) {
			return [];
		}

		const parsedTasks = JSON.parse(savedTasks);
		if (!Array.isArray(parsedTasks)) {
			return [];
		}

		return parsedTasks.filter((task) =>
			task &&
			Number.isSafeInteger(task.id) &&
			task.id > 0 &&
			typeof task.text === "string" &&
			typeof task.completed === "boolean"
		);
	} catch (error) {
		console.warn("Saved tasks could not be loaded.", error);
		return [];
	}
}

let tasks = loadTasks();
let nextTaskId = tasks.reduce((nextId, task) => Math.max(nextId, task.id + 1), 1);
let editingTaskId = null;
let currentFilter = "all";

function createTaskButton(className, label, taskId) {
	const button = document.createElement("button");
	button.type = "button";
	button.className = className;
	button.textContent = label;
	button.dataset.taskId = taskId;
	return button;
}

function renderTasks() {
	taskList.replaceChildren();
	const visibleTasks = tasks.filter((task) => {
		return currentFilter === "all" ||
			(currentFilter === "pending" && !task.completed) ||
			(currentFilter === "completed" && task.completed);
	});

	visibleTasks.forEach((task) => {
		const taskItem = document.createElement("li");
		taskItem.className = "task-item";

		const taskCheckbox = document.createElement("input");
		taskCheckbox.type = "checkbox";
		taskCheckbox.className = "task-checkbox";
		taskCheckbox.checked = task.completed;
		taskCheckbox.dataset.taskId = task.id;
		taskCheckbox.setAttribute("aria-label", `Completion status for ${task.text}`);
		taskItem.classList.toggle("completed", task.completed);

		taskItem.appendChild(taskCheckbox);

		if (editingTaskId === task.id) {
			const editInput = document.createElement("input");
			editInput.type = "text";
			editInput.className = "task-edit-input";
			editInput.value = task.text;
			editInput.dataset.taskId = task.id;
			editInput.setAttribute("aria-label", `Edit task: ${task.text}`);

			const taskActions = document.createElement("div");
			taskActions.className = "task-actions";
			taskActions.append(
				createTaskButton("task-action-btn task-save-btn", "Save", task.id),
				createTaskButton("task-action-btn task-cancel-btn", "Cancel", task.id),
				createTaskButton("task-action-btn task-delete-btn", "Delete", task.id)
			);

			taskItem.append(editInput, taskActions);
		} else {
			const taskText = document.createElement("span");
			taskText.className = "task-text";
			taskText.textContent = task.text;

			const taskActions = document.createElement("div");
			taskActions.className = "task-actions";
			taskActions.append(
				createTaskButton("task-action-btn task-edit-btn", "Edit", task.id),
				createTaskButton("task-action-btn task-delete-btn", "Delete", task.id)
			);

			taskItem.append(taskText, taskActions);
		}

		taskList.appendChild(taskItem);
	});

	emptyState.hidden = visibleTasks.length > 0;
	if (visibleTasks.length === 0) {
		if (tasks.length === 0) {
			emptyState.textContent = "No tasks yet. Add your first task above!";
		} else if (currentFilter === "pending") {
			emptyState.textContent = "No pending tasks.";
		} else if (currentFilter === "completed") {
			emptyState.textContent = "No completed tasks yet.";
		}
	}

	filterButtons.forEach((button) => {
		const isActive = button.textContent.trim().toLowerCase() === currentFilter;
		button.classList.toggle("active", isActive);
		button.setAttribute("aria-pressed", String(isActive));
	});
}

function deleteTask(taskId) {
	const task = tasks.find((item) => item.id === taskId);
	if (!task) {
		return;
	}

	const shouldDelete = window.confirm(`Delete "${task.text}"?`);
	if (!shouldDelete) {
		return;
	}

	tasks = tasks.filter((item) => item.id !== taskId);
	saveTasks();

	if (editingTaskId === taskId) {
		editingTaskId = null;
	}

	renderTasks();
}

renderTasks();

filterBar.addEventListener("click", (event) => {
	const filterButton = event.target.closest(".filter-btn");
	if (!filterButton || !filterBar.contains(filterButton)) {
		return;
	}

	currentFilter = filterButton.textContent.trim().toLowerCase();
	renderTasks();
});

taskList.addEventListener("click", (event) => {
	const button = event.target.closest("button");
	if (!button || !taskList.contains(button)) {
		return;
	}

	const taskId = Number(button.dataset.taskId);
	if (button.matches(".task-delete-btn")) {
		deleteTask(taskId);
		return;
	}

	const task = tasks.find((item) => item.id === taskId);
	if (!task) {
		return;
	}

	if (button.matches(".task-edit-btn")) {
		editingTaskId = taskId;
		renderTasks();
		const editInput = taskList.querySelector(".task-edit-input");
		editInput.focus();
		editInput.select();
		return;
	}

	if (button.matches(".task-cancel-btn")) {
		editingTaskId = null;
		renderTasks();
		return;
	}

	if (button.matches(".task-save-btn")) {
		const editInput = taskList.querySelector(".task-edit-input");
		const updatedText = editInput.value.trim();

		if (updatedText === "") {
			editInput.setCustomValidity("Task names cannot be empty.");
			editInput.reportValidity();
			return;
		}

		task.text = updatedText;
		saveTasks();
		editingTaskId = null;
		renderTasks();
	}
});

taskList.addEventListener("input", (event) => {
	if (event.target.matches(".task-edit-input")) {
		event.target.setCustomValidity("");
	}
});

taskList.addEventListener("change", (event) => {
	if (!event.target.matches(".task-checkbox")) {
		return;
	}

	const taskId = Number(event.target.dataset.taskId);
	const task = tasks.find((item) => item.id === taskId);

	if (!task) {
		return;
	}

	task.completed = event.target.checked;
	saveTasks();
	renderTasks();
});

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
	saveTasks();
	renderTasks();

	taskInput.value = "";
	taskInput.focus();
});

taskInput.addEventListener("input", () => {
	taskInput.setCustomValidity("");
});
