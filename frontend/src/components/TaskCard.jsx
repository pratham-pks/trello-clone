import { useDrag } from "react-dnd";
import axios from "axios";

function TaskCard({ task, reload }) {

  const token = localStorage.getItem("token");

  const [{ isDragging }, drag] = useDrag(() => ({
    type: "task",
    item: { id: task._id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging()
    })
  }));

  const deleteTask = async () => {
    await axios.delete(
      process.env.REACT_APP_API + "/api/tasks/" + task._id,
      { headers: { Authorization: token } }
    );
    reload();
  };

  return (
    <div
      ref={drag}
      className="task"
      style={{
        opacity: isDragging ? 0.4 : 1,
        cursor: "grab",
        transition: "0.25s",
        marginBottom: 14
      }}
    >
      {/* ⭐ Title */}
      <div
        style={{
          fontWeight: 500,
          marginBottom: 10,
          fontSize: 15
        }}
      >
        📝 {task.title}
      </div>

      {/* ⭐ Actions */}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button
          className="btn-red"
          onClick={deleteTask}
          style={{
            padding: "6px 12px",
            fontSize: 12,
            borderRadius: 10
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;