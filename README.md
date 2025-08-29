## Backend

- Added `id`, `description`, and `favorite` fields to the todo model.
- Created a `TodoCreate` model for POST requests (without `id`).
- Modified the POST endpoint to assign a unique `id` to each new todo.
- Implemented a PATCH endpoint to update any todo field (including `completed` and `favorite`).
- Implemented a DELETE endpoint to remove todos by `id`.

## Frontend

- Updated the `Todo` type to include `id`, `description`, and `favorite`.
- Updated API functions to match backend endpoints (add, update, delete, toggle complete/favorite).
- Added UI for:
	- Adding a task with title and description.
	- Marking a task as completed (checkbox).
	- Deleting a task (delete button).
	- Marking/unmarking as favorite (star button).
	- Displaying favorite tasks in a separate section above regular tasks.
- Ensured the todo list auto-loads on page load and after any add, delete, or update action.