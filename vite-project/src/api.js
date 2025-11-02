import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000", // backend ka URL
});

// Get all todos
export const getTodos = () => API.get("/todos");

// Add a new todo
export const addTodo = (title) => API.post("/todos", { title });

// Update todo
export const updateTodo = (id, data) => API.put(`/todos/${id}`, data);

// Delete todo
export const deleteTodo = (id) => API.delete(`/todos/${id}`);
