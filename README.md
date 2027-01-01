# To-Do List App

## Project Overview

To-Do List App is a lightweight web application for keeping track of everyday tasks. Add tasks, update their completion status, edit or remove them, and filter the list to focus on all, pending, or completed tasks. Tasks are saved in the browser using Local Storage, so they remain available in that browser after the page is closed.

## Features

- Add tasks to the list.
- Display tasks dynamically as they are added or updated.
- Mark tasks as completed or pending.
- Edit existing tasks.
- Delete tasks after confirming the deletion.
- Filter the list by All, Pending, or Completed.
- Save and restore tasks using browser Local Storage.
- Use the responsive interface on desktop and mobile-sized screens.

## Technologies Used

- **HTML5** for the page structure
- **CSS3** for styling and responsive layouts
- **Vanilla JavaScript** for task interactions and application behavior
- **Browser Local Storage** for saving tasks between visits
- **Visual Studio Code** as the development editor
- **Git and GitHub** for version control and source code hosting

## Project Folder Structure

```text
todo-list-app/
├── index.html   # Application page
├── style.css    # Layout, styles, and responsive rules
├── script.js    # Task behavior and Local Storage handling
└── README.md    # Project documentation
```

## How to Run the Project Locally

1. Download or clone the project repository to your computer.
2. Open the project folder in Visual Studio Code, or navigate to it using File Explorer.
3. Open `index.html` in a web browser.

The application uses plain HTML, CSS, and JavaScript, so no package installation or build step is required. You can also use a local development server extension in Visual Studio Code if you prefer to serve the page locally.

## How Local Storage Works

The app stores the task list in the browser's Local Storage under the key `todoTasks`. When tasks are added, edited, completed, or deleted, the updated list is serialized as JSON and saved. When the page loads, the app reads that value and restores valid saved tasks.

Local Storage is specific to the browser and site origin on the current device. It does not synchronize tasks across browsers or devices, and clearing the browser's stored site data can remove them. Avoid using private browsing if you need the browser to retain data after the private session ends.

## Screenshots

Add screenshots to the paths below when available:

| View | Image |
| --- | --- |
| All tasks | `screenshots/all-tasks.png` |
| Pending tasks | `screenshots/pending-tasks.png` |
| Completed tasks | `screenshots/completed-tasks.png` |

To display these images in this section after adding them, use Markdown image syntax, for example: `![All tasks](screenshots/all-tasks.png)`.

## Future Improvements

Possible future enhancements include:

- Add due dates, priorities, or task categories.
- Add task search and sorting.
- Support exporting and importing a task list.
- Add optional synchronization between devices.
- Add automated tests for task behavior.

These are ideas for future development and are not part of the current application.

## Author

- **Name:** Supun Abeyrathne
- **GitHub:** (https://github.com/supun2003118/todo-list-app)