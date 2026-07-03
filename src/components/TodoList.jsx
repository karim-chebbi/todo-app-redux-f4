import { useSelector } from "react-redux"
import TodoModel from "./TodoModel"
import AddTask from "./AddTask"
import FilterTasks from "./FilterTasks"
import { useState } from "react"

const TodoList = () => {
    const todos = useSelector(state => state.todos)

    const [filter, setFilter] = useState("All");

    let totalTodos = todos.length

    let completedTodos = todos.filter(todo => todo.isDone).length

  return (
    <div className="container border border-dark-subtle bg-light w-75 p-3 rounded my-3">
      <div className="d-flex justify-content-between">
        <AddTask />
        <FilterTasks filter={filter} setFilter={setFilter} />
      </div>
      <h3 className="fw-semibold text-center">
        Score: {completedTodos} / {totalTodos}
      </h3>
      <div className="d-flex flex-column gap-2">
        {filter === "Done"
          ? todos
              .filter((todo) => todo.isDone)
              .map((todo) => <TodoModel todo={todo} key={todo.id} />)
          : filter === "Undone"
            ? todos
                .filter((todo) => todo.isDone === false)
                .map((todo) => <TodoModel todo={todo} key={todo.id} />)
            : todos.map((todo) => <TodoModel todo={todo} key={todo.id} />)}
      </div>
    </div>
  );
}

export default TodoList