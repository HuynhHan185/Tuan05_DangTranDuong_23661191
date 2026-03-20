import { useEffect, useState } from "react";

const API = "http://localhost:3000/todos"; // JSON Server

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // GET
  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch(() => setError("Lỗi khi load dữ liệu"));
  }, []);

  // POST
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    setError("");

    const newTodo = {
      title,
      completed: false,
    };

    try {
      const res = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTodo),
      });

      const data = await res.json();

      // update UI sau khi API thành công
      setTodos((prev) => [...prev, data]);
      setTitle("");
    } catch {
      setError("Thêm thất bại!");
    } finally {
      setLoading(false);
    }
  };

  // DELETE (Optimistic UI)
  const handleDelete = async (id) => {
    const oldTodos = [...todos];

    // 👉 Optimistic: xóa trước
    setTodos((prev) => prev.filter((t) => t.id !== id));

    try {
      await fetch(`${API}/${id}`, {
        method: "DELETE",
      });
    } catch {
      // 👉 rollback nếu lỗi
      setTodos(oldTodos);
      setError("Xóa thất bại!");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Todo App</h2>

      {/* FORM */}
      <form onSubmit={handleAdd}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nhập todo..."
        />
        <button disabled={loading}>
          {loading ? "Đang thêm..." : "Thêm"}
        </button>
      </form>

      {/* ERROR */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* LIST */}
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.title}
            <button onClick={() => handleDelete(todo.id)}>
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;