import { Button } from "react-bootstrap"
import { useDispatch } from "react-redux";
import { doneTask } from "../JS/actions";
import DeleteTask from "./DeleteTask";
import EditTask from "./EditTask";

const TodoModel = ({todo}) => {
  const dispatch = useDispatch()
  return (
    <div
      className={` ${todo.isDone ? "bg-success-subtle" : "bg-white"} d-flex justify-content-between border p-2 rounded`}
    >
      <div className={` ${todo.isDone ? "text-decoration-line-through" : ""} `}>
        <h6>{todo.title}</h6>
        <h4>{todo.description}</h4>
      </div>
      <div className="d-flex align-items-center gap-2">
        <Button onClick={() => dispatch(doneTask(todo.id))}>
          {todo.isDone ? "Undone" : "Done"}
        </Button>
        <EditTask todo={todo} />
        <DeleteTask id={todo.id} />
      </div>
    </div>
  );
}

export default TodoModel