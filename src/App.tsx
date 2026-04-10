// import { useState } from 'react'
import "./App.css";
import { Dashboard } from "./components/Dashboard";
import { Header } from "./components/Header";
import { Login } from "./components/Login";
import { useUser } from "./context/UserContext";

function App() {
  const { isLoggedIn } = useUser();

  return (
    <div className="app-shell">
      <Header />
      {isLoggedIn ? <Dashboard /> : <Login />}
    </div>
  );
}

export default App;
