import { useDrop } from "react-dnd";
import TaskCard from "./TaskCard";

function Column({ title, tasks, status, updateStatus, reload }) {

  const [{ isOver }, drop] = useDrop(() => ({
    accept: "task",
    drop: (item) => {
      updateStatus(item.id, status);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver()
    })
  }));

  return (
    <div
      ref={drop}
      className="column"
      style={{
        minWidth: 320,
        background: isOver
          ? "rgba(0,122,255,0.15)"
          : "",
        transition: "0.25s"
      }}
    >
      {/* ⭐ Column Header */}
      <div
        style={{
          marginBottom: 15,
          fontWeight: 600,
          fontSize: 18,
          letterSpacing: 0.4
        }}
      >
        {title} ({tasks.length})
      </div>

      {/* ⭐ Task List */}
      <div style={{ minHeight: 400 }}>
        {tasks.map(t => (
          <TaskCard
            key={t._id}
            task={t}
            reload={reload}
          />
        ))}
      </div>
    </div>
  );
}

export default Column;