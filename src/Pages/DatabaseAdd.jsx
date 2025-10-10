import React, { use, useState } from "react";
import axios from "axios";
function DatabaseAdd() {
  const [id, setId] = useState("");
  const [task, setTask] = useState("");
  const [status, setStatus] = useState("");
  const [result, setResult] = useState({});

  const addTask = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/practice", {
        id,
        task,
        status,
      });
      console.log(response.data);
      setResult(response.data);

      setTimeout(() => setResult(""), 3000);
    } catch (error) {
      console.log("Error occured :", error.message);
    }
  };
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginTop: "40px",
        flexDirection: "column",
      }}
    >
      {result && (
        <div style={{ color: result.color, fontSize: "20px" }}>
          {result.message}
        </div>
      )}
      <form className="form">
        <legend> Database Add Task</legend>
        <span>Id :</span>{" "}
        <input
          type="text"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Enter unique id"
        />
        <span>Task</span>{" "}
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task"
        />
        <span>Status</span>{" "}
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">--choose status--</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
          <option value="inprogress">In progress</option>
        </select>
        <button onClick={addTask}>Add</button>
      </form>
    </div>
  );
}

export default DatabaseAdd;
