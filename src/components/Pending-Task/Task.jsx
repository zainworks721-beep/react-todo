import React from "react";
import { FaTasks, FaCheckCircle, FaClipboardCheck } from "react-icons/fa";
import { BiTaskX } from "react-icons/bi";
import "./tasks.css";

function Tasks({ todos, handleComplete }) {
  const pendingTodos = todos.filter((item) => !item.isCompelet);

  return (
    <div className="tasks-page">
 
      <header className="tasks-header">
        <div className="tasks-icon-badge">
          <FaTasks className="tasks-header-icon" />
        </div>
        <h1>My Tasks</h1>
        <p>Stay focused and cross off your goals one by one.</p>
        
        <div className="task-stats">
          <span className="stats-pill">
            {pendingTodos.length} {pendingTodos.length === 1 ? 'Task' : 'Tasks'} Remaining
          </span>
        </div>
      </header>

      <section className="tasks-list">
        {pendingTodos.length === 0 ? (
          <div className="no-tasks-card">
            <div className="empty-icon-box">
              <BiTaskX />
            </div>
            <h3>All Caught Up!</h3>
            <p>You have no pending tasks right now. Great job!</p>
          </div>
        ) : (
          pendingTodos.map((item) => (
            <div className="task-card" key={item.id}>
              <div className="task-content">
                <FaClipboardCheck className="task-bullet-icon" />
                <span className="task-text">{item.todo}</span>
              </div>

              <button
                onClick={() => handleComplete(item.id)}
                className="complete-btn"
                aria-label="Mark task as completed"
              >
                <FaCheckCircle className="btn-icon" />
                <span>Mark Done</span>
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default Tasks;