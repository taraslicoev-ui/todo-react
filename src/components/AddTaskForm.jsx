import Field from "./Field.jsx"
import Button from "./Button.jsx"

const AddTaskForm = (props) => {
  const {
    addTask,
    newTaskTitle,
    setNewTasksTitle,
    newTaskInputRef,
  } = props

  const onSubmit = (event) => {
    event.preventDefault()
    addTask()
  }

  return (
    <form className="todo__form" onSubmit={onSubmit}>
      <Field
        className="todo__field"
        label="New task title"
        id="new-task"
        value={newTaskTitle}
        onInput={(event) => setNewTasksTitle(event.target.value)}
        ref={newTaskInputRef}
      />
      <Button type="submit">Add</Button>
    </form>
  );
};

export default AddTaskForm;