import { useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { editTask } from "../JS/actions";

const EditTask = ({todo}) => {
        const dispatch = useDispatch();
        const [show, setShow] = useState(false);

        const [title, setTitle] = useState(todo.title);
        const [description, setDescription] = useState(todo.description);

        const showModal = () => {
          setShow(true);
        };
        const handleClose = () => {
          setShow(false);
        };

        const handleEdit = () => {
          const newData = {
            title,
            description,
          };
          dispatch(editTask(todo.id, newData));
          handleClose();
        };
  return (
    <>
      <Button onClick={showModal} variant="outline-dark">
        Edit
      </Button>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Editing Task</Modal.Title>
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
          <Button onClick={handleEdit}>Edit Task</Button>
          <Button onClick={handleClose} variant="outline-primary">Cancel</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default EditTask