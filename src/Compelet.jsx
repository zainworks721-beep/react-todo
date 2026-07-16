import { FaCheckCircle, FaRegCheckCircle,FaEdit } from "react-icons/fa";
import "./compelet.css";
import { useEffect } from "react";


function Completed({ compeletTodo, setUnreadCount, handleUncomplete }) {



  useEffect(() => {

    setUnreadCount(0);

  }, [setUnreadCount]);
  return (
    <div className="completed-page">

      <div className="completed-header">

        <h1>Completed Tasks</h1>

        <p>
          Great work! Every completed task brings you one step closer to
          your goals.
        </p>

      </div>

      <div className="completed-list">

        {compeletTodo.length === 0 ? (

          <p className="no-tasks">
            No completed tasks yet <FaEdit/>
          </p>

        ) : (

          compeletTodo.map((item) => (

            <div
              className="completed-card"
              key={item.id}
            >
              <span className="flex items-center gap-3"> <FaRegCheckCircle color="#fffff" /> {item.todo}</span>
              <button
                onClick={() => handleUncomplete(item.id)}
                className="uncomplete-btn"
              >
                Uncomplete
              </button>
            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default Completed;