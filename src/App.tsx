// import { useState } from 'react'
import "./App.css";
import { Article } from "./components/Article";
import { Dashboard } from "./components/Dashboard";
import { Login } from "./components/Login";
import { UserProvider } from "./context/UserContext";
import { Layout } from "./components/Layour";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ProtectedRoute } from "./components/ProtectedRoute";
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Login /> },
      {
        path: "/user/:id",
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "/articles",
        element: (
          <ProtectedRoute>
            <Article />
          </ProtectedRoute>
        ),
      },
      {
        path: "/article",
        element: (
          <ProtectedRoute>
            <Article />
          </ProtectedRoute>
        ),
      },
    ],
  },
  {
    path: "*",
    element: <div>404 Not found</div>,
  },
]);

function App() {
  return (
    <UserProvider>
      <RouterProvider router={router} />
    </UserProvider>
  );
}

export default App;
