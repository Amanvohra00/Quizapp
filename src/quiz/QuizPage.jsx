import React, { useEffect, useState, useRef } from "react";
import { getQuestions, saveQuestions, getCurrentUser, logout } from "../utils/localstorage";
import { useNavigate } from "react-router-dom";

const TOTAL_TIME = 60; // seconds (per quiz)

const QuizPage = () => {
  const allQuestions = getQuestions();
  const [questions, setQuestions] = useState(allQuestions);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]); // {id, selected}
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const timerRef = useRef(null);
  const navigate = useNavigate();
  const user = getCurrentUser();

  useEffect(() => {
    // reset state when mounted
    setQuestions(allQuestions);
    setIndex(0);
    setAnswers([]);
    setSelected(null);
    setTimeLeft(TOTAL_TIME);
  }, [/* none */]);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          handleFinish();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line
  }, []);

  const handleSelect = (opt) => {
    setSelected(opt);
    const newAns = answers.filter(a => a.id !== questions[index].id);
    newAns.push({ id: questions[index].id, selected: opt });
    setAnswers(newAns);
  };

  const handleNext = () => {
    setSelected(null);
    if (index < questions.length - 1) setIndex(index + 1);
    else handleFinish();
  };

  const handlePrev = () => {
    if (index > 0) {
      setIndex(index - 1);
      const prevAns = answers.find(a => a.id === questions[index - 1].id);
      setSelected(prevAns ? prevAns.selected : null);
    }
  };

  const handleFinish = () => {
    clearInterval(timerRef.current);
    // Save last selection if any
    // Navigate to result page and pass score via localStorage temp
    const score = questions.reduce((acc, q) => {
      const a = answers.find(x => x.id === q.id);
      if (a && a.selected === q.answer) return acc + 1;
      return acc;
    }, 0);
    
    // store result in localStorage (temporary)
    const result = {
      total: questions.length,
      score,
      username: user?.username || "Guest",
      timestamp: Date.now(),
      percentage: Math.round((score / questions.length) * 100),
    };
    localStorage.setItem("quiz_result", JSON.stringify(result));
    navigate("/result");
  };
  

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const progress = Math.round(((index) / questions.length) * 100);

  if (!questions || questions.length === 0) {
    return (
      <div className="box center">
        <h3>No questions available</h3>
        <p>Ask admin to add questions.</p>
        <button className="btn btn-light" onClick={() => { logout(); navigate("/login"); }}>Logout</button>
      </div>
    );
  }

  const q = questions[index];
  const selectedForThis = answers.find(a => a.id === q.id)?.selected || selected;

  return (
    <div className="container">
      <div className="flex-between">
        <div>
          <h3>Quiz</h3>
          <div className="small">User: {user?.username}</div>
        </div>
        <div>
          <div className="small">Time left: <strong>{timeLeft}s</strong></div>
          <button className="btn btn-light" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="box quiz-box">
        <div className="progress-wrap">
          <div className="progress" style={{width: `${progress}%`}}></div>
        </div>

        <h4>Question {index + 1} / {questions.length}</h4>
        <p className="question-text">{q.question}</p>

        <div className="options">
          {q.options.map((opt, i) => (
            <button
              key={i}
              className={`opt-btn ${selectedForThis === opt ? "selected" : ""}`}
              onClick={() => handleSelect(opt)}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="row">
          <button className="btn btn-light" onClick={handlePrev} disabled={index === 0}>Previous</button>
          <button className="btn" onClick={handleNext}>{index === questions.length - 1 ? "Finish" : "Next"}</button>
        </div>
      </div>
    </div>
  );
};

export default QuizPage;
