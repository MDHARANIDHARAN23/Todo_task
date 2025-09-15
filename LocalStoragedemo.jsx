import { useState, useEffect } from "react";

function LocalStoragedemo() {

    const [tasks, setTasks] = useState([]);
    const [editIndex, setEditIndex] = useState(null);
    const [editTask, setEditTask] = useState({ task: "", description: "" });

    const getTasks = () => {

        return JSON.parse(localStorage.getItem("tasks")) || [];
        };

    const saveTasks = (tasks) => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
        };

    useEffect(() => {
        setTasks(getTasks());
        }, []);
        

    const handleDelete = (index) => {
        const updated = tasks.filter((_, i) => i !== index);
        saveTasks(updated);
        setTasks(updated);
        };

    const handleEdit = (index) => {
        setEditIndex(index);
        setEditTask(tasks[index]);
        };

    const handleUpdate = () => {
        const updated = [...tasks];
        updated[editIndex] = editTask;
        saveTasks(updated);
        setTasks(updated);
        setEditIndex(null);
        setEditTask({ task: "", description: "" });
  };

  return (
    <div>
      <h3>Tasks:</h3>
      {tasks.length === 0 ? (
        <p>No tasks yet.</p>
      ) : (
        <ul>
          {tasks.map((t, index) => (
            <li key={index}>
              {editIndex === index ? (
                <>
                  <input
                    type="text"
                    value={editTask.task}
                    onChange={(e) =>
                      setEditTask({ ...editTask, task: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    value={editTask.description}
                    onChange={(e) =>
                      setEditTask({
                        ...editTask,
                        description: e.target.value,
                      })
                    }
                  />
                  <button onClick={handleUpdate}>Update</button>
                  <button onClick={() => setEditIndex(null)}>Cancel</button>
                </>
              ) : (
                <>
                  <strong>{t.task}</strong>: {t.description}{" "}
                  <button onClick={() => handleEdit(index)}>Edit</button>
                  <button onClick={() => handleDelete(index)}>Delete</button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default LocalStoragedemo;
