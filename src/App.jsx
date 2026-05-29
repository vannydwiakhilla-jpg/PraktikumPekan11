import { useState } from "react";
import ActivityList from "./ActivityList";
import "./App.css";

function App() {
  const [activities, setActivities] = useState([]);
  const [input, setInput] = useState("");

  const addActivity = () => {
    if (input !== "") {
      setActivities([...activities, input]);
      setInput("");
    }
  };

  const deleteActivity = (index) => {
    const newData = activities.filter((_, i) => i !== index);
    setActivities(newData);
  };

  return (
  <div className="container">
    <h1>Daftar Aktivitas Mahasiswa</h1>

    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Tambah aktivitas"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />
      <button onClick={addActivity} style={{ padding: "8px 12px" }}>
        Tambah
      </button>
    </div>

    {activities.length === 0 ? (
      <p>Belum ada aktivitas</p>
    ) : (
      <ActivityList
        activities={activities}
        deleteActivity={deleteActivity}
      />
    )}
  </div>
  );
}
export default App;