import { useEffect, useState } from "react";
import axios from "axios";

function TodoApp() {
  const [todos, setTodos] = useState([]);   // always array
  const [title, setTitle] = useState("");

  // Fetch todos safely
  useEffect(() => {
    axios
      .get("http://localhost:3000/todos")
      .then((res) => {
        if (Array.isArray(res.data)) {
          setTodos(res.data);
        } else {
          setTodos([]);
        }
      })
      .catch((err) => {
        console.error("Error fetching todos:", err);
        setTodos([]);
      });
  }, []);

  // Add todo
  const addTodo = async () => {
    if (!title.trim()) return;

    try {
      const res = await axios.post("http://localhost:3000/todos", {
        title,
      });

      // append new todo safely
      setTodos((prev) => [...prev, res.data]);
      setTitle("");
    } catch (err) {
      console.error("Error adding todo:", err);
    }
  };

  // Toggle complete
  const toggleTodo = async (todo) => {
    try {
      const res = await axios.put(
        `http://localhost:3000/todos/${todo._id}`,
        { completed: !todo.completed }
      );

      setTodos((prev) =>
        prev.map((t) => (t._id === todo._id ? res.data : t))
      );
    } catch (err) {
      console.error("Error updating todo:", err);
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/todos/${id}`);
      setTodos((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h2>Todo App</h2>

      <input
        type="text"
        placeholder="Enter todo"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ padding: "8px", width: "70%" }}
      />
      <button onClick={addTodo} style={{ padding: "8px", marginLeft: "5px" }}>
        Add
      </button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {Array.isArray(todos) && todos.map((todo) => (
          <li key={todo._id} style={{ marginBottom: "10px" }}>
            <span
              onClick={() => toggleTodo(todo)}
              style={{
                cursor: "pointer",
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.title}
            </span>
            <button
              onClick={() => deleteTodo(todo._id)}
              style={{ marginLeft: "10px" }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
