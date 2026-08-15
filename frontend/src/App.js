import { useState, useEffect } from "react";
import "./styles/globals.css";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import { getToken, getUser, clearAuth } from "./api/authStorage";

function App() {
  const [user, setUser] = useState(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const token = getToken();
    const savedUser = getUser();
    if (token && savedUser) setUser(savedUser);
    setChecked(true);
  }, []);

  function handleLogout() {
    clearAuth();
    setUser(null);
  }

  if (!checked) return null; // avoid flashing the login page for a split second

  if (!user) {
    return <Auth onAuthed={(u) => setUser(u)} />;
  }

  return <Dashboard user={user} onLogout={handleLogout} />;
}

export default App;
