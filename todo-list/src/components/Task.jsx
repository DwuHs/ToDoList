export const Task = (props) => {
  return (
    <div className="task-body">
      <p className="task">{props.taskName}</p>
      <input
        type="checkbox"
        checked={props.isCompleted}
        onChange={() => {
          props.toggleComplete(props.id);
        }}
      />
    </div>
  );
};
