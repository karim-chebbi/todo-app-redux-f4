import { useState } from "react"
import { Button, Form, Modal } from "react-bootstrap"
import { useDispatch } from "react-redux"
import { addTask } from "../JS/actions"

const AddTask = () => {
    const dispatch = useDispatch()
    const [show, setShow] = useState(false)

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")

        const showModal = () => {
          setShow(true);
        };
        const handleClose = () => {
          setShow(false);
        };

    const handleAdd = () => {
        const newTask = {
            title, description, id: Math.random(), isDone: false
        }
        dispatch(addTask(newTask))
        handleClose()
    }
  return (
    <>
      <Button onClick={showModal} variant="dark">
        Add Task
      </Button>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Adding new Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label>Title</Form.Label>
              <Form.Control onChange={(e) => setTitle(e.target.value)} />
            </Form.Group>
            <Form.Group>
              <Form.Label>Description</Form.Label>
              <Form.Control
                onChange={(e) => setDescription(e.target.value)}
                as={"textarea"}
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button onClick={handleAdd}>Add Task</Button>
          <Button onClick={handleClose} variant="outline-primary">
            Cancel
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default AddTask