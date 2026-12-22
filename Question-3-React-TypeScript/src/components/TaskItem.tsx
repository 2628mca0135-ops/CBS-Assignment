import type { ChangeEvent } from "react";
import type { Task } from "../types";

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked !== task.completed) {
      onToggle(task.id);
    }
  };

  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      <label>
        <input type="checkbox" checked={task.completed} onChange={handleChange} />
        <span>{task.title}</span>
      </label>
      <button className="delete-button" onClick={() => onDelete(task.id)} aria-label={`Delete ${task.title}`}>
        Delete
      </button>
    </li>
  );
}

export default TaskItem;
