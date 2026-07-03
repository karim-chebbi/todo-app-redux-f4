import { Button, Modal } from "react-bootstrap"
import { useDispatch } from "react-redux"
import { deleteTask } from "../JS/actions"
import { useState } from "react"

const DeleteTask = ({id}) => {
    const dispatch = useDispatch()
    const [show, setShow] = useState(false)

    const showModal = () => {
        setShow(true)
    }
    const handleClose = () => {
        setShow(false)
    }
  return (
    <>
      <Button variant="danger" onClick={showModal}>Delete</Button>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Delete Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sur you want to delete this Task?</Modal.Body>
        <Modal.Footer>
          <Button onClick={() => dispatch(deleteTask(id))} variant="danger">
            Delete
          </Button>
          <Button variant="outline-danger" onClick={handleClose}>Cancel</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default DeleteTask