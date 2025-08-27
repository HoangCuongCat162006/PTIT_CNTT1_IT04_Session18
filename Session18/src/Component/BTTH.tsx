import { useState } from "react";
import "./BTTH.css";

interface Task {
  id: number;
  name: string;
  done: boolean;
}

export default function BTTH() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, name: "Quét nhà", done: false },
    { id: 2, name: "Giặt quần áo", done: true },
  ]);
  const [newTask, setNewTask] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");

  // Thêm công việc
  const addTask = () => {
    if (newTask.trim() === "") {
      setError("Vui lòng nhập tên công việc!");
      return;
    }
    setError("");
    const task: Task = {
      id: Date.now(),
      name: newTask,
      done: false,
    };
    setTasks([...tasks, task]);
    setNewTask("");
  };

  // Xóa công việc
  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // Đánh dấu hoàn thành
  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  // Bắt đầu sửa
  const startEdit = (task: Task) => {
    setEditingId(task.id);
    setEditingText(task.name);
  };

  // Lưu chỉnh sửa
  const saveEdit = (id: number) => {
    if (editingText.trim() === "") {
      alert("Tên công việc không được để trống!");
      return;
    }
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, name: editingText } : t
      )
    );
    setEditingId(null);
    setEditingText("");
  };

  // Đếm số công việc hoàn thành
  const completedCount = tasks.filter((t) => t.done).length;

  return (
    <div className="container todo-container">
      <h3 className="text-center mb-3 fw-bold">Danh sách công việc</h3>

      {/* Input thêm công việc */}
      <div className="d-flex mb-1">
        <input
          className="form-control me-2"
          placeholder="Nhập công việc..."
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button className="btn btn-primary" onClick={addTask}>
          Thêm
        </button>
      </div>

      {/* Hiển thị lỗi nếu có */}
      {error && (
        <p className="text-danger error-text mb-3 text-sm fs-6">
          {error}
        </p>
      )}

      {/* Danh sách công việc */}
      <ul className="list-group my-3">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div className="form-check">
              <input
                className="form-check-input me-2"
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />
              {editingId === task.id ? (
                <input
                  type="text"
                  className="form-control d-inline w-auto"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  onBlur={() => saveEdit(task.id)}
                  autoFocus
                />
              ) : task.done ? (
                <s className="task-name">{task.name}</s>
              ) : (
                <span className="task-name">{task.name}</span>
              )}
            </div>
            <div>
              <i
                className="fas fa-edit text-primary me-3"
                role="button"
                onClick={() => startEdit(task)}
              />
              <i
                className="fas fa-trash text-danger"
                role="button"
                onClick={() => deleteTask(task.id)}
              />
            </div>
          </li>
        ))}
      </ul>

      {/* Thông báo trạng thái */}
      {tasks.length === 0 ? (
        <div className="text-center text-warning fw-medium">
          Chưa có công việc nào
        </div>
      ) : completedCount === 0 ? (
        <div className="text-center text-danger fw-medium">
          Chưa có công việc nào hoàn thành
        </div>
      ) : completedCount === tasks.length ? (
        <div className="text-center text-success fw-medium">
          Tất cả công việc đã hoàn thành
        </div>
      ) : (
        <div className="text-center text-success fw-medium">
          {completedCount} / {tasks.length} công việc đã hoàn thành
        </div>
      )}
    </div>
  );
}
