const taskForm = document.querySelector(".task-input-form");
const taskInput = document.querySelector(".task-input");
const taskList = document.querySelector(".task-list");
const emptyState = document.querySelector(".empty-state");

let tasks = [];
let nextTaskId = 1;
let editingTaskId = null;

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

	tasks.forEach((task) => {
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

	emptyState.hidden = tasks.length > 0;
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

	if (editingTaskId === taskId) {
		editingTaskId = null;
	}

	renderTasks();
}

renderTasks();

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
	renderTasks();

	taskInput.value = "";
	taskInput.focus();
});

taskInput.addEventListener("input", () => {
	taskInput.setCustomValidity("");
});
