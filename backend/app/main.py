import json
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

DATA_FILE = Path(__file__).parent / "todos.json"

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



class TodoCreate(BaseModel):
    title: str
    completed: bool = False
    description: str = ""
    favorite: bool = False

class Todo(TodoCreate):
    id: int


def load_todos() -> list[Todo]:
    with open(DATA_FILE, "r", encoding="utf-8") as f:
        return [Todo(**todo) for todo in json.load(f)]


def save_todos(todos: list[Todo]):
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump([todo.model_dump() for todo in todos], f, indent=2)


@app.get("/todos", response_model=list[Todo])
def get_todos():
    return load_todos()


@app.post("/todos", response_model=Todo)
def add_todo(todo: TodoCreate):
    todos = load_todos()
    next_id = max([t.id for t in todos], default=0) + 1
    new_todo = Todo(
        id=next_id,
        title=todo.title,
        completed=todo.completed,
        description=todo.description,
        favorite=todo.favorite
    )
    todos.append(new_todo)
    save_todos(todos)
    return new_todo


# Update a todo (PATCH)
@app.patch("/todos/{todo_id}", response_model=Todo)
def update_todo(todo_id: int, todo: dict):
    todos = load_todos()
    for idx, t in enumerate(todos):
        if t.id == todo_id:
            updated = t.model_copy(update=todo)
            todos[idx] = updated
            save_todos(todos)
            return updated
    return {"error": "Todo not found"}

# Delete a todo
@app.delete("/todos/{todo_id}")
def delete_todo(todo_id: int):
    todos = load_todos()
    new_todos = [t for t in todos if t.id != todo_id]
    if len(new_todos) == len(todos):
        return {"error": "Todo not found"}
    save_todos(new_todos)
    return {"message": "Todo deleted"}
