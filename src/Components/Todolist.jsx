import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
function Todolist() {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState(() => {
    const list = localStorage.getItem("storedList");
    if (list) {
      return JSON.parse(list);
    } else {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("storedList", JSON.stringify(taskList));
  }, [taskList]);

  const addTask = () => {
    if (task.trim() != "") {
      const newTask = {
        id: crypto.randomUUID(),
        task,
        completed: false,
      };
      setTaskList([...taskList, newTask]);
      setTask("");
    }
  };

  const taskComplete = (id) => {
    const completeList = taskList.map((item) => {
      if (item.id == id) {
        confetti({
          particleCount: 100,
          spread: 100,
          origin: { y: 0.6 },
        });
        return { ...item, completed: !item.completed };
      }
      return item;
    });
    setTaskList(completeList);
  };

  const deleteItem = (id) => {
    const newList = taskList.filter((item) => item.id != id);
    setTaskList(newList);
  };
  return (
    <>
      <div className="todocontainer">
        <div className="heading">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => (e.key === "Enter" ? addTask() : "")}
          ></input>
          <button onClick={addTask}>Add</button>
        </div>
        <div className="taskcontainer">
          {taskList.map((item) => {
            return (
              <div key={item.id} className="oneTask">
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => taskComplete(item.id)}
                ></input>
                <span
                  style={{
                    textDecoration: item.completed ? "line-through" : "none",
                  }}
                >
                  {item.task}
                </span>

                <button className="remove" onClick={() => deleteItem(item.id)}>
                  del
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Todolist;
