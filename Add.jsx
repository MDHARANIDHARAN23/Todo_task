import { useState } from "react";

function Add({ task, setTask }) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  const getTasks = () => {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  };

  const saveTasks = (tasks) => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  };

  const saveName = () => {
    if (name.trim() !== "" && desc.trim() !== "") {
      const updated = [...getTasks(), { task: name, description: desc }];
      saveTasks(updated);
      setName("");
      setDesc("");
    }
  };

  return (
    <div>
      <h1>TO DO LIST</h1>

      <input
        type="text"
        placeholder="Enter Task"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />

      <input
        type="text"
        placeholder="Enter Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />
      <br />

      <button onClick={saveName}>Save</button>
    </div>
  );
}

export default Add;
