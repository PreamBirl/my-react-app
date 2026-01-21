


import { Routes, Route,} from 'react-router-dom';
import Login from './Pages/Login';
import Dashboard from './Pages/Dashboard';
import ProtectedRoute from './routes/ProtectedRoute';

export default function App() {
  return (
    <Routes>
     
      {/* Public page */}
      <Route path="/login" element={<Login />} />

      {/* Protected pages group: only accessible when "logged in" */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>

    
      <Route path="*" element={<h1 style={{ padding: 24 }}>Page not found</h1>} />
    </Routes>
  );
}

