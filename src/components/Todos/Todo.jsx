import React from 'react';
import { MdDeleteForever } from "react-icons/md";
import { FaEdit, FaPlus, FaCheckCircle, FaRegCircle } from "react-icons/fa";
import "./Todo.css";

function Todo({ setTodo, handleAddTodo, handleCheckBox, handleDelBtn, handleEditBtn, todos, todo }) {

    const handleTodo = (e) => {
        setTodo(e.target.value);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleAddTodo();
        }
    };

    return (
        <div className="todo-container">
            {/* Input Header Section */}
            <div className="todo-input-box">
                <input
                    type="text"
                    value={todo}
                    onChange={handleTodo}
                    onKeyDown={handleKeyPress}
                    placeholder="Add your next task..."
                    className="todo-input"
                />
                <button
                    className="add-btn"
                    onClick={handleAddTodo}
                    disabled={!todo.trim()}
                >
                    <FaPlus className="add-icon" />
                    <span>Add Task</span>
                </button>
            </div>


            {todos.length === 0 ? (
                <div className="empty-card">
                    <div className="empty-icon-wrapper">
                        <FaRegCircle />
                    </div>
                    <h3>No tasks found</h3>
                    <p>Type your task above to get started!</p>
                </div>
            ) : (
                <ul className="todo-list">
                    {todos.map((item) => (
                        <li
                            key={item.id}
                            className={`todo-card ${item.isCompelet ? 'completed-card' : ''}`}
                        >
                            <div className="left">
                                <div className="checkbox-wrapper-46">
                                    <input
                                        type="checkbox"
                                        id={`cbx-${item.id}`}
                                        className="inp-cbx"
                                        onChange={() => handleCheckBox(item.id)}
                                        checked={item.isCompelet}
                                    />
                                    <label htmlFor={`cbx-${item.id}`} className="cbx">
                                        <span>
                                            <svg viewBox="0 0 12 10">
                                                <polyline points="1.5 6 4.5 9 10.5 1"></polyline>
                                            </svg>
                                        </span>
                                    </label>
                                </div>

                                <div className="text-content">
                                    <p className={`todo-text`}>
                                        {item.todo}
                                    </p>
                                </div>
                            </div>

                            <div className="actions">
                                <button
                                    className="edit-btn"
                                    onClick={() => handleEditBtn(item.id)}
                                    title="Edit Task"
                                >
                                    <FaEdit />
                                </button>

                                <button
                                    className="delete-btn"
                                    onClick={() => handleDelBtn(item.id)}
                                    title="Delete Task"
                                >
                                    <MdDeleteForever />
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default Todo;