import './index.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastProvider } from "./components/Toast";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import MyFarms from "./pages/Myfarms";
import AddFarm from "./pages/AddFarm";
import EditFarm from "./pages/EditFarm";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/add-farm" element={<ProtectedRoute><AddFarm /></ProtectedRoute>} />
          <Route path="/my-farms" element={<ProtectedRoute><MyFarms /></ProtectedRoute>} />
          <Route path="/edit-farm/:id" element={<ProtectedRoute><EditFarm /></ProtectedRoute>} />
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;