import React, { useState } from "react";
import axios from "axios";
function AddNew() {
  const [id, setId] = useState("");
  const [task, setTask] = useState("");
  const [status, setStatus] = useState("");
  const [result, setResult] = useState();

  const addTask = async (e) => {
    e.preventDefault();
    console.log(`id : ${id} , task : ${task} , status : ${status}`);

    try {
      const resposne = await axios.post("http://localhost:5000/tasks", {
        id: id,
        title: task,
        status,
      });
      console.log(resposne.data);
      setResult(resposne.data);
      
    } catch (error) {
      console.log(error);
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
        <div
          style={{ color: result.color, fontSize: "25px", fontWeight: "bold" }}
        >
          {result.message}
        </div>
      )}
      <form className="form">
        <legend>Add Task</legend>
        <span>ID</span>
        <input
          value={id}
          onChange={(e) => setId(e.target.value)}
          type="text"
          placeholder="Enter unique id"
        />
        <span>Task</span>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter Task"
        />
        <span>Status</span>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">--select status--</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
        </select>
        <button onClick={addTask}>Add Task</button>
      </form>
    </div>
  );
}

export default AddNew;
