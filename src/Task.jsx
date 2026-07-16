import { FaTasks, FaRegCircle,FaEdit } from "react-icons/fa";
import "./tasks.css";

function Tasks({ todos, handleComplete }) {

  const pendingTodos = todos.filter(
    (item) => item.isCompelet === false
  );

  return (
    <div className="tasks-page">

      <div className="tasks-header">

        <h1>My Tasks</h1>

        <p>
          Stay focused and complete your goals one task at a time.
        </p>

      </div>

      <div className="tasks-list">

        {pendingTodos.length === 0 ? (

          <p className="no-tasks">
            No pending tasks <FaEdit/>
          </p>

        ) : (

          pendingTodos.map((item) => (

            <div
              className="task-card"
              key={item.id}
            >

              <span className="task-text">
        
                 {item.todo}
              </span>

              <button
                onClick={() => handleComplete(item.id)}
                className="complete-btn"
              >
                Complete
              </button>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default Tasks;