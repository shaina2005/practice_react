import axios, { all } from "axios";
import React, { useEffect, useState } from "react";

function DisplayAll() {
  const [allTask, setAllTask] = useState([]);
  const [delResult, setDelResult] = useState({});
  const [eid, setEid] = useState("");
  const [etask, setEtask] = useState("");
  const [estatus, setEstatus] = useState("");
  const [editResult, setEditResult] = useState({});
  useEffect(() => {
    const fetch = async () => {
      const response = await axios.get("http://localhost:5000/tasks");

      console.log(response.data);
      setAllTask(response.data);
      // console.log("alltask" ,allTask);
    };
    fetch();
  }, []);

  const deleteItem = async (id) => {
    try {
      console.log("got id : ", id);

      const response = await axios.delete(`http://localhost:5000/tasks/${id}`);
      console.log(response.data);
      setDelResult(response.data);
      const newList = allTask.filter((item) => item.id != id);
      setAllTask(newList);

      setTimeout(() => {
        setDelResult("");
      }, 3000);
    } catch (error) {
      console.log("error ", error.message);
    }
  };

  const editItem = async (id, task, status) => {
    setEid(id);
    setEtask(task);
    setEstatus(status);
  };

  const saveEdit = async (id) => {
    try {
      const response = await axios.put(`http://localhost:5000/tasks/${id}`, {
        title: etask,
        status: estatus,
      });
      console.log("edit", response.data);
      setEditResult(response.data);
      const newList = allTask.map((item) =>
        item.id == eid ? { ...item, title: etask, status: estatus } : item
      );
      setAllTask(newList);
      setEid("");
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
    <div>
      {delResult && (
        <div
          style={{
            color: delResult.color,
            marginTop: "25px",
            marginLeft: "25px",
            fontSize: "25px",
          }}
        >
          {delResult.message}
        </div>
      )}

      {editResult && (
        <div
          style={{
            color: editResult.color,
            marginTop: "25px",
            marginLeft: "25px",
            fontSize: "25px",
          }}
        >
          {editResult.message}
        </div>
      )}
      {allTask.map((item) => {
        return (
          <div className="listcontainer" key={item.id}>
            <div className="button-container">
              <button
                onClick={() => editItem(item.id, item.title, item.status)}
              >
                Edit
              </button>
              <button onClick={() => deleteItem(item.id)}>Delete</button>
              {eid == item.id ? (
                <button onClick={() => saveEdit(item.id)}>Save</button>
              ) : (
                ""
              )}
            </div>
            <div className="list-content">
              {/* <p>Task: {item.title}</p> */}
              <p>
                {" "}
                task :{" "}
                {eid == item.id ? (
                  <input
                    type="text"
                    value={etask}
                    onChange={(e) => setEtask(e.target.value)}
                  />
                ) : (
                  item.title
                )}
              </p>
              {/* <p>status: {item.status}</p> */}
              <p>
                Status :{" "}
                <span
                  style={{
                    color: item.status === "Completed" ? "green" : "red",
                  }}
                >
                  {eid == item.id ? (
                    <select
                      value={estatus}
                      onChange={(e) => setEstatus(e.target.value)}
                    >
                      <option value="">--Choose--</option>
                      <option value="Completed">Completed</option>
                      <option value="Pending">Pending</option>
                    </select>
                  ) : (
                    item.status
                  )}
                </span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default DisplayAll;
