import { useState, useEffect } from "react";
import type { Todo } from "./types/todo";
import { getTodos, createTodo, toggleTodoStatus, deleteTodo, updateTodo } from "./api/todo";


function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const loadTodos = () => {
    getTodos().then((data) => {
    setTodos(data);
    });
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const addTodo = async () => {
    if (!title.trim()) return;
    await createTodo(title, description);
    setTitle("");
    setDescription("");
    loadTodos();
  };

  const toggleTodo = async (id: number) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    await toggleTodoStatus(id, todo.completed);
    loadTodos();
  };

  const handleDelete = async (id: number) => {
    await deleteTodo(id);
    loadTodos();
  };

  const toggleFavorite = async (id: number) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    await updateTodo(id, { favorite: !todo.favorite });
    loadTodos();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-2xl">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">ToDo List</h1>


        <div className="flex gap-2 mb-8">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
          />
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
          />
          <button
            onClick={addTodo}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition cursor-pointer"
          >
            Add
          </button>
          <button
            onClick={loadTodos}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition cursor-pointer"
          >
            Load Tasks
          </button>
        </div>

        {/* Favorite Tasks Section */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-2 text-yellow-600 flex items-center">★ Favorite Tasks</h2>
          <ul className="space-y-2">
            {todos.filter((todo) => todo.favorite).length == 0 && (
              <li className="text-gray-400 italic">No favorite tasks yet.</li>
            )}
            {todos.filter((todo) => todo.favorite).map((todo) => (
              <li
                key={todo.id}
                className={`flex items-center gap-2 bg-yellow-50 p-3 rounded-lg border border-yellow-200 ${
                  todo.completed ? "line-through text-gray-400" : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="cursor-pointer"
                />
                <span className="font-bold">{todo.title}</span>
                <span className="text-sm text-gray-500 ml-2">{todo.description}</span>
                <button
                  onClick={() => toggleFavorite(todo.id)}
                  className={`ml-2 px-2 py-1 rounded ${todo.favorite ? "bg-yellow-300" : "bg-gray-200"}`}
                  title={todo.favorite ? "Unmark favorite" : "Mark as favorite"}
                >
                  ★
                </button>
                <button
                  onClick={() => handleDelete(todo.id)}
                  className="ml-2 px-2 py-1 rounded bg-red-400 text-white hover:bg-red-600"
                  title="Delete"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Regular Tasks Section */}
        <h2 className="text-lg font-semibold mb-2 text-gray-700">All Tasks</h2>
        <ul className="space-y-2">
          {todos.filter((todo) => !todo.favorite).length === 0 && (
            <li className="text-gray-400 italic">No regular tasks.</li>
          )}
          {todos.filter((todo) => !todo.favorite).map((todo) => (
            <li
              key={todo.id}
              className={`flex items-center gap-2 bg-gray-50 p-3 rounded-lg border border-gray-200 ${
                todo.completed ? "line-through text-gray-400" : ""
              }`}
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="cursor-pointer"
              />
              <span className="font-bold">{todo.title}</span>
              <span className="text-sm text-gray-500 ml-2">{todo.description}</span>
              <button
                onClick={() => toggleFavorite(todo.id)}
                className={`ml-2 px-2 py-1 rounded ${todo.favorite ? "bg-yellow-300" : "bg-gray-200"}`}
                title={todo.favorite ? "Unmark favorite" : "Mark as favorite"}
              >
                ★
              </button>
              <button
                onClick={() => handleDelete(todo.id)}
                className="ml-2 px-2 py-1 rounded bg-red-400 text-white hover:bg-red-600"
                title="Delete"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
