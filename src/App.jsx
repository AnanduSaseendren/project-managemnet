import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Meetings from "./pages/Meetings";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex bg-gray-100">
        <Sidebar />
        <div className="flex-1">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/meetings" element={<Meetings />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
