import React, { useState } from "react";
import "./App.css";

function Home() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editInput, setEditInput] = useState("");

  // Create / Add Todo
  const addTodo = () => {
    if (input.trim() !== "") {
      setTodos([...todos, input]);
      setInput("");
    }
  };

  // Delete Todo
  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  // Start Editing
  const startEdit = (index) => {
    setEditIndex(index);
    setEditInput(todos[index]);
  };

  // Update Todo
  const updateTodo = () => {
    if (editInput.trim() === "") return;
    const updatedTodos = [...todos];
    updatedTodos[editIndex] = editInput;
    setTodos(updatedTodos);
    setEditIndex(null);
    setEditInput("");
  };

  // Enter Key Support
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      editIndex === null ? addTodo() : updateTodo();
    }
  };

  return (
    <div className="todo-container">
      <h2 className="title">✅ Todo List</h2>

      {editIndex === null ? (
        <div className="input-section">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Add a new task..."
          />
          <button onClick={addTodo}>Add</button>
        </div>
      ) : (
        <div className="input-section">
          <input
            type="text"
            value={editInput}
            onChange={(e) => setEditInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Edit your task..."
          />
          <button onClick={updateTodo}>Update</button>
          <button className="cancel-btn" onClick={() => setEditIndex(null)}>
            Cancel
          </button>
        </div>
      )}

      {todos.length === 0 ? (
        <h3 className="no-record">No Record Found</h3>
      ) : (
        <div>
          <p className="task-count">Total Tasks: {todos.length}</p>
          {todos.map((todo, index) => (
            <div className="todo-item" key={index}>
              <span>{todo}</span>
              <div>
                <button className="edit-btn" onClick={() => startEdit(index)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => deleteTodo(index)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
    