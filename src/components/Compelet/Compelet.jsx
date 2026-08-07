import React, { useEffect } from "react";
import { FaCheckCircle, FaUndoAlt } from "react-icons/fa";
import { BiTask } from "react-icons/bi";
import "./compelet.css";

function Completed({ compeletTodo, setUnreadCount, handleUncomplete }) {
  useEffect(() => {
    setUnreadCount(0);
  },);

  return (
    <div className="completed-page">
      {/* Header Section */}
      <header className="completed-header">
        <div className="completed-icon-badge">
          <FaCheckCircle className="completed-header-icon" />
        </div>
        <h1>Completed Tasks</h1>
        <p>
          Great work! Every completed task brings you one step closer to your goals.
        </p>

        <div className="completed-stats">
          <span className="stats-pill">
            {compeletTodo.length} {compeletTodo.length === 1 ? 'Task' : 'Tasks'} Finished
          </span>
        </div>
      </header>


      <section className="completed-list">
        {compeletTodo.length === 0 ? (
          <div className="no-tasks-card">
            <div className="empty-icon-box">
              <BiTask />
            </div>
            <h3>No Completed Tasks Yet</h3>
            <p>Finish your active tasks to see them listed here!</p>
          </div>
        ) : (
          compeletTodo.map((item) => (
            <div className="completed-card" key={item.id}>
              <div className="task-content">
                <FaCheckCircle className="check-icon" />
                <span className="task-text">{item.todo}</span>
              </div>

              <button
                onClick={() => handleUncomplete(item.id)}
                className="uncomplete-btn"
                aria-label="Mark task as incomplete"
              >
                <FaUndoAlt className="btn-icon" />
                <span>Undo</span>
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default Completed;