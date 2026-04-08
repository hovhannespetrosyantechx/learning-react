// import { useState } from 'react'
import { useState } from "react";
import "./App.css";
import { Dashboard } from "./components/Dashboard";
import { Header } from "./components/Header";
import { Login } from "./components/Login";

function App() {
  const [isLoggedIn, setLoggedIn] = useState(false);

  return (
    <>
      <Header />
      {isLoggedIn ? <Dashboard /> : <Login />}
      
    </>
  );
}

export default App;
