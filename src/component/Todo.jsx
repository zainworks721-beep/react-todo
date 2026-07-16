import React, { useState } from 'react'
import { v4 as uuidv4 } from 'uuid';
import { MdDeleteForever } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import Swal from "sweetalert2";




function Todo({ setTodo, handleAddTodo, handleCheckBox, handleDelBtn, handleEditBtn, todos, todo }) {

    const handleTodo = (e) => {
        setTodo(e.target.value)
        console.log(todo)
        console.log(handleAddTodo)
    }
    return (

        <>
            <div className="todo-container">
                <div className="todo-input-box">

                    <input
                        type="text"
                        value={todo}
                        onChange={handleTodo}
                        placeholder={`Add your next task...`}
                        className="todo-input"
                    />

                    <button
                        className="add-btn"
                        onClick={handleAddTodo}
                    >
                        Add Task
                    </button>

                </div>

                {todos.length === 0 ? (
                    <div className="empty">
                        No Tasks Yet <FaEdit />
                    </div>
                ) : (
                    <ul className="todo-list">

                        {todos.map((item) => (

                            <li key={item.id} className='todo-card'  >

                                <div className="left">

                                    <div className="checkbox-wrapper-46">
                                        <input
                                            type="checkbox"
                                            id={`cbx-${item.id}`}
                                            className="inp-cbx"
                                            onChange={() => handleCheckBox(item.id)}
                                            checked={item.isCompelet}
                                        />

                                        <label
                                            htmlFor={`cbx-${item.id}`}
                                            className="cbx"
                                        >
                                            <span>
                                                <svg viewBox="0 0 12 10">
                                                    <polyline points="1.5 6 4.5 9 10.5 1"></polyline>
                                                </svg>
                                            </span>
                                        </label>

                                    </div>

                                    <p>{item.todo}</p>

                                </div>

                                <div className="actions">

                                    <button onClick={() => handleEditBtn(item.id)}>
                                        <FaEdit />
                                    </button>

                                    <button onClick={() => handleDelBtn(item.id)}>
                                        <MdDeleteForever />
                                    </button>

                                </div>

                            </li>

                        ))}

                    </ul>
                )}

            </div>

        </>

    )
}

export default Todo
