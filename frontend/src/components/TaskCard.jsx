import "./TaskCard.css";

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  return (
    <div className="task-card">
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className={`priority-badge priority-${task.priority}`}>
          {task.priority}
        </span>
      </div>
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}
      {task.category && (
        <p className="task-meta">Category: {task.category}</p>
      )}
      {task.dueDate && (
        <p className="task-meta">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
      )}
      {task.image && (
        <img src={task.image} alt={task.title} className="task-image" />
      )}
      <div className="task-footer">
        <select 
          value={task.status} 
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          className="task-status-select"
        >
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <div className="task-actions">
          <button className="task-btn edit-btn" onClick={() => onEdit(task)}>
            ✏️ Edit
          </button>
          <button className="task-btn delete-btn" onClick={() => onDelete(task._id)}>
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
