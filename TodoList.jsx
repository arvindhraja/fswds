import React, { useState } from "react";
import TodoItem from "./TodoItem";

const TodoList = () => {
    const [todos, setTodos] = useState([]);
    const [newTodo, setNewTodo] = useState("");

    const addTodo = () => {
        if (newTodo.trim() !== "") {
            setTodos([...todos, newTodo]);
            setNewTodo("");
        }
    };

    return (
        <div className="todo-container">
            <h2>To-Do List</h2>
            <ul>
                {todos.map((todo, index) => (
                    <TodoItem key={index} text={todo} />
                ))}
            </ul>

            <input
                type="text"
                placeholder="New Todo"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
            />
            <button onClick={addTodo}>Add</button>
        </div>
    );
};

export default TodoList;
