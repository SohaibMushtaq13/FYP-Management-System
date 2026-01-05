import { Routes, Route } from "react-router-dom";
import Login from "./pages/auth/login.jsx";
import SignUp from "./pages/auth/signup.jsx";
import Dashboard from "./pages/dashboard/Dashboard.jsx";
import CoordinatorDashboard from "./pages/dashboard/CoordinatorDashboard.jsx";
import SupervisorDashboard from "./pages/dashboard/SupervisorDashboard.jsx";
import TrackGroups from "./pages/dashboard/TrackGroups.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/coordinator-dashboard" element={<CoordinatorDashboard />} />
      <Route path="/supervisor-dashboard" element={<SupervisorDashboard />} />
      <Route path="/track-groups" element={<TrackGroups />} />
    </Routes>
  );
}

export default App;
