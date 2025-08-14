import React , {useState} from 'react';
import {addTaskNow} from '../dashboard/task.js';

function TaskCard({task}) {
 const { deleteTask } = addTaskNow();
  const [name, setName] = useState(task.name || "");
  const [time, setTime] = useState(task.time || "");

 

  const handleDelete = async () => {
    const res = await deleteTask(task._id);
    alert(res.message);
  };


  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      background: "#fff",
      borderRadius: "8px",
      padding: "10px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      width: "550px",
      gap: "10px",
    }}>
      
     
      <div style={{
        background: "#000",
        height: "20px",
        width: "20px",
        borderRadius: "50%",
      }}></div>

   
      <div style={{ flex: 1 }}>
        <input
          type="text"
          placeholder="Work today"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            fontWeight: "bold",
            fontSize: "16px",
            border: "none",
            outline: "none",
            width: "100%",
          }}
        />
        <input
          type="text"
          placeholder="Time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          style={{
            fontSize: "14px",
            border: "none",
            outline: "none",
            marginTop: "4px",
            width: "100%",
          }}
        />
      </div>
  
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <button
          onClick={handleDelete}
          style={{
            background: "red",
            color: "#fff",
            border: "none",
            padding: "6px 12px",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard