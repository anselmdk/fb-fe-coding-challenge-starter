import "./App.css";
import Incidents from "./features/incidents/Incidents.tsx";

function App() {
  return (
    <div className="app">
      <div className="min-h-screen text-slate-100">
        <Incidents />
      </div>
    </div>
  );
}

export default App;
