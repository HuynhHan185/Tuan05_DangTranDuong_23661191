import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [post, setPost] = useState([])
  const [filter, setFilter] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts`)
      .then((res) => res.json())
      .then((data) => {
        setPost(data)
        setFilter(data)
      })
  }, [])

  useEffect(() => {
    const result = post.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    )
    setFilter(result)
  }, [search, post])

  return (
    <>
      <section id="center">
        <h1>Search Posts</h1>

        <input
          type="text"
          placeholder="Search post..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>

        <ul>
          {filter.map((item) => (
            <li key={item.id}>{item.title}</li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default App