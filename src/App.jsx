import Navigation from "./components/Navigation"
import TodoList from "./components/TodoList"

const App = () => {
  return (
    <div>
      <Navigation />
      <h1 className="text-center my-2">Task Manager</h1>
      <TodoList />
    </div>
  )
}

export default App