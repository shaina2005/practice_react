import React, { useEffect, useState } from "react";
import axios, { all } from "axios";

function DatabaseAll() {
  const [nodata, setNodata] = useState(true);
  const [alltask, setAlltask] = useState([]);
  const [eid, setEid] = useState();
  const [etask, setEtask] = useState("");
  const [estatus, setEstatus] = useState("");
  const [saveres, setSaveres] = useState({});
  const [delres, setDelres] = useState({});

  const fetch = async () => {
    try {
      const response = await axios.get("http://localhost:5000/practice");
      console.log(response.data);
      setNodata(false);
      setAlltask(response.data);
    } catch (error) {
      console.log("error in fetch");
    }
  };
  useEffect(() => {
    fetch();
  }, []);

  if (nodata) {
    return <h1>Fetching or No data found</h1>;
  }
  const editTask = (id, task, status) => {
    setEid(id), setEtask(task), setEstatus(status);
  };

  const saveTask = async (id) => {
    try {
      const response = await axios.put("http://localhost:5000/practice", {
        id,
        task: etask,
        status: estatus,
      });
      console.log(response.data);
      setSaveres(response.data);

      const newList = alltask.map((item) =>
        item.id === eid ? { ...item, task: etask, status: estatus } : item
      );
      setAlltask(newList);
      setEid("");
      setEstatus("");
      setEtask("");
      setTimeout(() => {
        console.log("clearing");

        setSaveres("");
      }, 3000);
    } catch (error) {
      console.log("error in saveTask :", error.message);
    }
  };
  const deleteTask = async (id) => {
    try {
      const response = await axios.delete(
        `http://localhost:5000/practice/${id}`
      );
      console.log(response.data);
      setDelres(response.data);
      const newList = alltask.filter((item) => item.id != id);
      setAlltask(newList);
      setTimeout(() => {
        setDelres("");
      }, 3000);
    } catch (error) {
      console.log("error in delete task  :", error.message);
    }
  };
  return (
    <div>
      {saveres && (
        <div
          style={{
            color: saveres.color,
            fontSize: "25px",
            marginLeft: "20px",
            marginTop: "20px",
          }}
        >
          {saveres.message}
        </div>
      )}
      {delres && (
        <div
          style={{
            color: delres.color,
            fontSize: "25px",
            marginLeft: "20px",
            marginTop: "20px",
          }}
        >
          {delres.message}
        </div>
      )}
      {alltask.map((item) => {
        return (
          <div className="dball" key={item.id}>
            <div className="button-container">
              <button onClick={() => editTask(item.id, item.task, item.status)}>
                Edit
              </button>
              <button onClick={() => deleteTask(item.id)}>Delete</button>
              {parseInt(eid) == item.id ? (
                <button onClick={() => saveTask(item.id)}>Save</button>
              ) : (
                ""
              )}
            </div>
            <div className="list-content">
              {/* <p>Task : {item.task} </p> */}
              <p>
                {" "}
                Task :{" "}
                {eid == item.id ? (
                  <input
                    type="text"
                    value={etask}
                    onChange={(e) => setEtask(e.target.value)}
                  />
                ) : (
                  item.task
                )}
              </p>
              <p>
                Status :{" "}
                <span
                  style={{
                    color:
                      item.status === "completed"
                        ? "green"
                        : item.status === "pending"
                        ? "red"
                        : "rgb(110, 110, 14)",
                  }}
                >
                  {eid == item.id ? (
                    <select
                      value={estatus}
                      onChange={(e) => setEstatus(e.target.value)}
                    >
                      <option>--choose--</option>
                      <option value="completed">Completed</option>
                      <option value="pending">Pending</option>
                      <option value="Inprogress">In Progress</option>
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

export default DatabaseAll;
