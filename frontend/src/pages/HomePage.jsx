
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { addTaskNow } from "../dashboard/task.js";       
import TaskCard from "../components/TaskCard.jsx";

export default function HomePage() {
  const navigate = useNavigate();
  const { task, fetchTask } = addTaskNow();

  useEffect(() => { fetchTask(); }, [fetchTask]);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric"
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: "url('/nature.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "40px",
        position: "relative",
      }}
    >
     
      <button
        onClick={() => navigate("/")}
        style={{
          position: "absolute", top: 20, right: 20,
          background: "#ef4444", color: "#fff",
          border: "none", padding: "8px 16px",
          borderRadius: "8px", cursor: "pointer", fontWeight: 600,
        }}
      >
        EXIT
      </button>

      <h2 style={{ textAlign: "center", margin: 0, fontWeight: 700 }}>
        Your Path to Consistency Starts Here
      </h2>
      <div style={{ textAlign: "center", margin: "8px 0 24px" }}>Date: {today}</div>

      
      <div
        style={{
          maxWidth: 900, margin: "0 auto",
          background: "rgba(255,255,255,0.6)",
          backdropFilter: "blur(6px)",
          borderRadius: 16, padding: 24,
          boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
        }}
      >
        {task.length ? (
          task.map(t => (
            <div key={t._id} style={{ marginBottom: 16 }}>
              <TaskCard task={t} />
            </div>
          ))
        ) : (
          <div style={{ textAlign: "center", color: "#444" }}>No tasks yet</div>
        )}
      </div>
       <div style={{ textAlign: "center", marginTop: 20 }}>
          <button
            onClick={() => navigate("/create")}
            style={{
              background: "#3b82f6", color: "#fff",
              border: "none", padding: "10px 18px",
              borderRadius: "8px", cursor: "pointer",
              fontWeight: 600, fontSize: "14px",
            }}
          >
            ➕ Add a Task
          </button>
        </div>
    </div>
  );
}
