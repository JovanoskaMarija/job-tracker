import { Routes, Route } from "react-router-dom";
import JobsPage from "./pages/JobsPage";
import LoginPage from "./pages/Login";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/jobs" element={<JobsPage />} />
    </Routes>
  );
}

export default App;
