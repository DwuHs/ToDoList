import { useState, useEffect } from "react";
import { Task } from "./components/task";

function App() {
  const [taskList, setTaskList] = useState(() => {
    const saved = localStorage.getItem("my-tasks");
    return saved !== null ? JSON.parse(saved) : [];
  });
  const [taskInput, setTaskInput] = useState("");

  const handleChanges = () => {
    let currentlist = taskList.filter((task) => {
      return task.isCompleted === false;
    });

    if (taskInput !== "") {
      const taskObject = {
        id: Date.now(),
        taskName: taskInput,
        isCompleted: false,
      };

      currentlist = [...currentlist, taskObject];
    }

    setTaskList(currentlist);

    console.log(taskList);
    setTaskInput("");
  };

  const toggleComplete = (id) => {
    setTaskList(
      taskList.map((task) => {
        if (task.id === id) {
          return { ...task, isCompleted: !task.isCompleted };
        } else {
          return task;
        }
      })
    );
  };

  useEffect(() => {
    localStorage.setItem("my-tasks", JSON.stringify(taskList));
  }, [taskList]);

  return (
    <div>
      <header className="app-header">TO DO LIST</header>

      <div className="app-content">
        <div className="action-section">
          <input
            type="text"
            placeholder="Write your tasks here"
            className="add-task"
            value={taskInput}
            onChange={(e) => {
              setTaskInput(e.target.value);
              console.log(taskInput);
            }}
          />
          <button className="confirm-change" onClick={handleChanges}>
            Confirm changes?
          </button>
        </div>
        <div className="tasks">
          {taskList.length === 0 ? (
            <div className="empty-tasks">Set some tasks to do!</div>
          ) : (
            taskList.map((task) => {
              return (
                <Task
                  taskName={task.taskName}
                  key={task.id}
                  id={task.id}
                  isCompleted={task.isCompleted}
                  toggleComplete={toggleComplete}
                />
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
