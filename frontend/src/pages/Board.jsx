import { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import API from "../services/api";
import TaskCard from "../components/TaskCard";
import ImageUpload from "../components/ImageUpload";
import "./Board.css";

const Board = () => {
  const [tasks, setTasks] = useState([]);
  const [todoTasks, setTodoTasks] = useState([]);
  const [inProgressTasks, setInProgressTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [category, setCategory] = useState("general");
  const [dueDate, setDueDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [uploadedImage, setUploadedImage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPriority, setEditPriority] = useState("medium");
  const [editStatus, setEditStatus] = useState("todo");
  const [editCategory, setEditCategory] = useState("general");
  const [editDueDate, setEditDueDate] = useState("");

  const categories = ["general", "work", "personal", "urgent"];

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    organizeTasks(tasks);
  }, [searchQuery, filterPriority, filterStatus, filterCategory, tasks]);

  const fetchTasks = async () => {
    try {
      const response = await API.get("/tasks/all");
      setTasks(response.data);
      organizeTasks(response.data);
    } catch (error) {
      setError("Failed to fetch tasks");
      console.log(error);
    }
  };

  const organizeTasks = (taskList) => {
    let filtered = taskList;

    if (searchQuery.trim()) {
      filtered = filtered.filter((t) =>
        [t.title, t.description, t.category]
          .join(" ")
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      );
    }

    if (filterPriority !== "all") {
      filtered = filtered.filter((t) => t.priority === filterPriority);
    }

    if (filterStatus !== "all") {
      filtered = filtered.filter((t) => t.status === filterStatus);
    }

    if (filterCategory !== "all") {
      filtered = filtered.filter((t) => t.category === filterCategory);
    }

    setTodoTasks(filtered.filter((t) => t.status === "todo"));
    setInProgressTasks(filtered.filter((t) => t.status === "in-progress"));
    setCompletedTasks(filtered.filter((t) => t.status === "completed"));
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    setLoading(true);
    try {
      await API.post("/tasks/add", {
        title,
        description,
        priority,
        category,
        dueDate: dueDate || null,
        image: uploadedImage,
      });
      setTitle("");
      setDescription("");
      setPriority("medium");
      setCategory("general");
      setDueDate("");
      setUploadedImage("");
      setError("");
      fetchTasks();
    } catch (err) {
      console.error(err);
      setError("Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await API.delete(`/tasks/delete/${id}`);
      fetchTasks();
    } catch (error) {
      console.error(error);
      setError("Failed to delete task");
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await API.put(`/tasks/update/${id}`, { status: newStatus });
      fetchTasks();
    } catch (error) {
      console.error(error);
      setError("Failed to update task");
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setEditTitle(task.title);
    setEditDescription(task.description || "");
    setEditPriority(task.priority || "medium");
    setEditStatus(task.status || "todo");
    setEditCategory(task.category || "general");
    setEditDueDate(task.dueDate ? task.dueDate.split("T")[0] : "");
    setError("");
  };

  const closeEditModal = () => {
    setEditingTask(null);
    setEditTitle("");
    setEditDescription("");
    setEditPriority("medium");
    setEditStatus("todo");
    setEditCategory("general");
    setEditDueDate("");
    setError("");
  };

  const handleUpdateTask = async (e) => {
    e.preventDefault();
    if (!editingTask) return;

    setLoading(true);
    try {
      await API.put(`/tasks/update/${editingTask._id}`, {
        title: editTitle,
        description: editDescription,
        priority: editPriority,
        status: editStatus,
        category: editCategory,
        dueDate: editDueDate || null,
      });
      closeEditModal();
      fetchTasks();
    } catch (error) {
      console.error(error);
      setError("Failed to update task");
    } finally {
      setLoading(false);
    }
  };

  const handleDragEnd = (result) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    const taskId = draggableId;
    const newStatus = destination.droppableId;

    handleStatusChange(taskId, newStatus);
  };

  return (
    <div className="board">
      <div className="board-header">
        <h1>📋 Task Board</h1>
      </div>

      <div className="search-filter-container">
        <input
          type="text"
          placeholder="🔍 Search tasks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Statuses</option>
          <option value="todo">📝 Todo</option>
          <option value="in-progress">🔄 In Progress</option>
          <option value="completed">✅ Completed</option>
        </select>
        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Priorities</option>
          <option value="low">🟢 Low</option>
          <option value="medium">🟡 Medium</option>
          <option value="high">🔴 High</option>
        </select>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Categories</option>
          {categories.map((option) => (
            <option key={option} value={option}>
              {option.charAt(0).toUpperCase() + option.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {editingTask && (
        <div className="edit-modal">
          <div className="edit-modal-content">
            <h2>✏️ Edit Task</h2>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleUpdateTask} className="task-form">
              <div className="form-row">
                <input
                  type="text"
                  placeholder="Task title"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  required
                />
                <select value={editPriority} onChange={(e) => setEditPriority(e.target.value)}>
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
              </div>
              <textarea
                placeholder="Task description"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                rows="3"
              />
              <div className="form-row">
                <select value={editStatus} onChange={(e) => setEditStatus(e.target.value)}>
                  <option value="todo">Todo</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                <select value={editCategory} onChange={(e) => setEditCategory(e.target.value)}>
                  {categories.map((option) => (
                    <option key={option} value={option}>
                      {option.charAt(0).toUpperCase() + option.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <input
                type="date"
                value={editDueDate}
                onChange={(e) => setEditDueDate(e.target.value)}
              />
              <div className="edit-buttons">
                <button type="submit" disabled={loading}>
                  {loading ? "Saving..." : "Save Changes"}
                </button>
                <button type="button" className="cancel-btn" onClick={closeEditModal}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="task-form-container">
        <form onSubmit={handleAddTask} className="task-form">
          <h2>➕ Add New Task</h2>
          {error && <div className="error-message">{error}</div>}
          <div className="form-row">
            <input
              type="text"
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
          </div>
          <textarea
            placeholder="Task description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="3"
          />
          <div className="form-row">
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((option) => (
                <option key={option} value={option}>
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add Task"}
          </button>
        </form>

        <ImageUpload onImageUpload={setUploadedImage} />
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="board-columns">
          {/* Todo Column */}
          <Droppable droppableId="todo">
            {(provided, snapshot) => (
              <div
                className={`column ${snapshot.isDraggingOver ? "drag-over" : ""}`}
                ref={provided.innerRef}
                {...provided.droppableProps}
              >
                <div className="column-header">
                  <h2>📝 Todo</h2>
                  <span className="count">{todoTasks.length}</span>
                </div>
                <div className="tasks-container">
                  {todoTasks.map((task, index) => (
                    <Draggable key={task._id} draggableId={task._id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={snapshot.isDragging ? "dragging" : ""}
                        >
                          <TaskCard
                            task={task}
                            onEdit={handleEditTask}
                            onDelete={handleDeleteTask}
                            onStatusChange={handleStatusChange}
                          />
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              </div>
            )}
          </Droppable>

          {/* In Progress Column */}
          <Droppable droppableId="in-progress">
            {(provided, snapshot) => (
              <div
                className={`column ${snapshot.isDraggingOver ? "drag-over" : ""}`}
                ref={provided.innerRef}
                {...provided.droppableProps}
              >
                <div className="column-header">
                  <h2>🔄 In Progress</h2>
                  <span className="count">{inProgressTasks.length}</span>
                </div>
                <div className="tasks-container">
                  {inProgressTasks.map((task, index) => (
                    <Draggable key={task._id} draggableId={task._id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={snapshot.isDragging ? "dragging" : ""}
                        >
                          <TaskCard
                            task={task}
                            onEdit={handleEditTask}
                            onDelete={handleDeleteTask}
                            onStatusChange={handleStatusChange}
                          />
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              </div>
            )}
          </Droppable>

          {/* Completed Column */}
          <Droppable droppableId="completed">
            {(provided, snapshot) => (
              <div
                className={`column ${snapshot.isDraggingOver ? "drag-over" : ""}`}
                ref={provided.innerRef}
                {...provided.droppableProps}
              >
                <div className="column-header">
                  <h2>✅ Completed</h2>
                  <span className="count">{completedTasks.length}</span>
                </div>
                <div className="tasks-container">
                  {completedTasks.map((task, index) => (
                    <Draggable key={task._id} draggableId={task._id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={snapshot.isDragging ? "dragging" : ""}
                        >
                          <TaskCard
                            task={task}
                            onEdit={handleEditTask}
                            onDelete={handleDeleteTask}
                            onStatusChange={handleStatusChange}
                          />
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              </div>
            )}
          </Droppable>
        </div>
      </DragDropContext>
    </div>
  );
};

export default Board;
