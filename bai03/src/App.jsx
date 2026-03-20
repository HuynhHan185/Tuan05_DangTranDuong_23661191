import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [userId, setUserId] = useState("")
  const [user, setUser] = useState(null)
  const [error, setError] = useState("")

  useEffect(() => {
    if (userId === "") return;

    const id = Number(userId);

    if (id < 1 || id > 10) {
      setError("User khong ton tai");
      setUser(null);
      return;
    }

    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setError("");
      })
      .catch(() => {
        setError("User khong ton tai");
      });

  }, [userId]);

  return (
    <div>
      <input
        type="number"
        placeholder="Nhap userId"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
      />

      {error && <p>{error}</p>}

      {user && user.map((post) => (
        <div key={post.id}>
          <p>{post.title}</p>
        </div>
      ))}
    </div>
  )
}

export default App