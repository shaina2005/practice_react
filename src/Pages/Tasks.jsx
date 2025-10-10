import React, { useState, useEffect } from "react";
import axios from "axios";
function Tasks() {
  const [result, setResult] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState("all");
  const [alter, setAlter] = useState([]);
  const [search, setSearch] = useState("");
  const [total, setTotal] = useState(null);
  const [completed, setCompleted] = useState(null);
  const [pending, setPending] = useState(null);
  const [eid, setEid] = useState(null);
  const [etask, setEtask] = useState(null);

  useEffect(() => {
    const fetching = async () => {
      try {
        const res = await axios.get(
          "https://jsonplaceholder.typicode.com/todos?_limit=20"
        );
        setResult(res.data);
        setAlter(res.data);
        setLoading(false);
      } catch (error) {
        setResult("Error occured : ", error.message);
        console.log(error.message);
        setLoading(false);
        setError(true);
      }
    };
    fetching();
  }, []);

  const filteredTasks = () => {
    console.log("code running");

    if (filter === "all") {
      setAlter(result);
    } else if (filter === "Pending") {
      const pendingTasks = result.filter((item) => item.completed == false);
      console.log("pending :", pendingTasks);

      setAlter(pendingTasks);
    } else {
      const completedTasks = result.filter((item) => item.completed == true);
      console.log("completed :", completedTasks);

      setAlter(completedTasks);
    }
  };

  useEffect(() => {
    filteredTasks();
  }, [filter]);

  const calculateStatas = () => {
    setTotal(result.length);
    const c = result.filter((item) => item.completed == true);
    setCompleted(c.length);
    const p = result.filter((item) => item.completed == false);
    setPending(p.length);
  };
  useEffect(() => {
    calculateStatas();
  }, [result]);
  const searchItem = () => {
    const searching = result.filter((item) =>
      item.title.startsWith(search.toLocaleLowerCase())
    );
    if (searching) {
      setAlter(searching);
    } else {
      console.log("not found");
    }
  };
  const deleteTask = (id) => {
    const newList = result.filter((item) => item.id != id);
    setAlter(newList);
    setResult(newList);
  };

  const changeStatus = (id) => {
    const status = result.find((item) => item.id == id);

    const newStatus = { ...status, completed: !status.completed };
    console.log(newStatus);

    const newList = result.map((item) => (item.id == id ? newStatus : item));

    setAlter(newList);
    setResult(newList);
    setEid(null);
    setEtask(null);
  };

  const editTask = (id) => {
    const updated = result.map((item)=>item.id == id ? {...item , title : etask} : item);
    console.log(updated);
    setAlter(updated);
    setResult(updated);
  };
  if (loading) {
    return <h1>Loading .....</h1>;
  }

  if (error) {
    return <h1>Error occured</h1>;
  }
  return (
    <div>
      <div
        style={{
          marginTop: "50px",
          marginLeft: "20px",
          display: "flex",
          gap: "20px",
        }}
      >
        {" "}
        <label>Filter Status : </label>
        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
        <input
          type="text"
          placeholder="Serach task"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => (e.key === "Enter" ? searchItem() : "")}
        />
        <button onClick={searchItem}>Search</button>
        <div>Total : {total}</div>
        <div> Completed : {completed}</div>
        <div> Pending : {pending}</div>
      </div>
      <table border={1} width="100%" style={{ marginTop: "30px" }}>
        <thead>
          <tr style={{ height: "50px", backgroundColor: "rgb(92, 138, 190)" }}>
            <th>userId</th>
            <th>Id</th>
            <th>Task</th>
            <th></th>
            <th>Status</th>
            <th></th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {alter.map((item) => {
            return (
              <tr key={item.id} style={{ textAlign: "center", height: "30px" }}>
                <td>{item.userId}</td>
                <td>{item.id}</td>
                {/* <td>{item.title}</td> */}
                <td>
                  {eid == item.id ? (
                    <input
                      type="text"
                      value={etask}
                      onChange={(e) => setEtask(e.target.value)}
                      onKeyDown={(e)=>e.key == "Enter" ? editTask(item.id) : ""}
                    />
                  ) : (
                    item.title
                  )}{" "}
                </td>
                <td>
                  <button
                    onClick={() => {
                      setEid(item.id);
                      setEtask(item.title);
                    }}
                  >
                    Edit
                  </button>
                </td>
                <td>
                  <span
                    className={`status ${item.completed ? "true" : "false"}`}
                    style={{ marginRight: "20px" }}
                  >
                    {item.completed ? "Completed" : "Pending"}
                  </span>
                </td>
                <td>
                  {" "}
                  <button onClick={() => changeStatus(item.id)}>change</button>
                </td>
                <td>
                  <button onClick={() => deleteTask(item.id)}>Delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Tasks;
