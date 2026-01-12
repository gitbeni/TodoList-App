import React, {useState} from 'react'

function Todolist() {

  const [task, setTask] = useState("")
  const [todos, setTodos] = useState([])

  const addtodo = () => {
    if (task.trim === "") return;
    setTodos([...todos, {id: Date.now(), text: task, completed: false }]);
    setTask("")
    console.log(task)
  }

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  const deleteTodo =(id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }


  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-success bg-gradient">
        <div className="container">
          <span className="navbar-brand mb-0 h1">📝 My Todo App</span>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container flex-grow-1 mt-4">
        <div className="card shadow p-4">
          <h2 className="text-center mb-4">Todo List ✅</h2>

          {/* Input + Add Button */}
           <div className="input-group mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Enter a task..."
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTodo()}
            />
            <button className="btn btn-success" onClick={addtodo}>
              Add
            </button>
          </div>

            {/* Todo Items */}
            <ul className="list-group">
              {todos.length === 0 && (
                <li className="list-group-item text-center text-muted">
                No tasks yet. Add one!
              </li>
              )}
              {
                todos.map((todo)=> (
                  <li
                    key={todo.id}
                    className="list-group-item d-flex justify-content-between align-items-center"
                  >
                    <span
                      className={`flex-grow-1 ${
                        todo.completed
                          ? "text-decoration-line-through text-muted"
                          : ""
                      }`}
                      onClick={() => toggleTodo(todo.id)}
                      style={{ cursor: "pointer" }}
                    >
                      {todo.text}
                    </span>

                    <button
                  className="btn btn-sm btn-danger ms-2"
                  onClick={() => deleteTodo(todo.id)}
                >
                  ✖
                </button>
                  </li>
                ))
              }
              
            </ul>
          </div>
          </div>

           {/* Footer */}
      <footer className="bg-success bg-gradient text-white text-center py-3 mt-4">
        <div className="container">
          <small>© {new Date().getFullYear()} My Todo App | Built with React + Bootstrap</small>
        </div>
      </footer>

      </div>
  )
}

export default Todolist