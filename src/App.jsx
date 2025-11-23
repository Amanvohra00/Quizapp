import React, { useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Login from "./auth/Login";
import Signup from "./auth/Signup";
import ProtectedRoute from "./auth/ProtectedRoute";
import AdminDashboard from "./admin/AdminDashboard";
import AddQuestion from "./admin/AddQuestion";
import EditQuestion from "./admin/EditQuestion";
import QuizPage from "./quiz/QuizPage";
import Result from "./quiz/Result";
import { getQuestions, saveQuestions } from "./utils/localstorage";
import "./styles/apple-ui.css";


function App() {
  // Seed some default questions if none present
  useEffect(() => {
    const qs = getQuestions();
    if (!qs || qs.length === 0) {
      const sample = [
        {
          id: Date.now() + 1,
          question: "Which hook is used to manage state in React?",
          options: ["useState", "useEffect", "useRef", "useMemo"],
          answer: "useState",
        },
        {
          id: Date.now() + 2,
          question: "JSX stands for?",
          options: ["JavaScript XML", "Java Syntax Extension", "JSON X Object", "JavaScript Extra"],
          answer: "JavaScript XML",
        },
        {
          id: Date.now() + 3,
          question: "React is primarily used for?",
          options: ["Backend", "Frontend", "Database", "Operating System"],
          answer: "Frontend",
        },
      ];
      saveQuestions(sample);
    }
  }, []);

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="logo">QuizApp</Link>

          <div className="nav-right">
            <Link to="/signup" className="navlink">Signup</Link>
            <Link to="/login" className="navlink">Login</Link>
          </div>
        </div>
      </nav>


      <main className="main-page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add"
            element={
              <ProtectedRoute role="admin">
                <AddQuestion />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit/:id"
            element={
              <ProtectedRoute role="admin">
                <EditQuestion />
              </ProtectedRoute>
            }
          />

          <Route
            path="/quiz"
            element={
              <ProtectedRoute role="student">
                <QuizPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/result"
            element={
              <ProtectedRoute role="student">
                <Result />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

const Home = () => (
  <div className="box center">
    <h2>Welcome to the React Quiz App</h2>
    <p>Signup as <strong>admin</strong> to add/edit/delete questions or as <strong>student</strong> to take quizzes.</p>
    <div style={{ marginTop: 12 }}>
      <Link to="/signup" className="btn">Create account</Link>
      <Link to="/login" className="btn btn-light">Login</Link>
    </div>
  </div>
);

const NotFound = () => (
  <div className="box center">
    <h3>Page not found</h3>
    <Link to="/" className="btn">Go Home</Link>
  </div>
);


export default App;
