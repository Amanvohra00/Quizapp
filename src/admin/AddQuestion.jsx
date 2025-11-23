import React, { useState } from "react";
import { getQuestions, saveQuestions } from "../utils/localstorage";
import { useNavigate } from "react-router-dom";

const AddQuestion = () => {
  const [form, setForm] = useState({
    question: "",
    options: ["", "", "", ""],
    answer: ""
  });
  const navigate = useNavigate();

  const handleOptionChange = (i, val) => {
    const newOpts = [...form.options];
    newOpts[i] = val;
    setForm({ ...form, options: newOpts });
  };

  const handleSave = () => {
    if (!form.question.trim()) return alert("Question required");
    if (form.options.some(opt => !opt.trim())) return alert("All options required");
    if (!form.answer) return alert("Choose correct answer");

    const qs = getQuestions();
    const newQ = { ...form, id: Date.now() };
    saveQuestions([...qs, newQ]);
    alert("Question added");
    navigate("/admin");
  };

  return (
    <div className="box center">
      <h2>Add Question</h2>
      <input placeholder="Question" value={form.question}
        onChange={(e) => setForm({ ...form, question: e.target.value })} />

      {form.options.map((opt, i) => (
        <div key={i} className="option-row">
          <input placeholder={`Option ${i+1}`} value={opt}
            onChange={(e) => handleOptionChange(i, e.target.value)} />
          <label>
            <input type="radio" name="answer" value={form.options[i]}
              checked={form.answer === form.options[i]}
              onChange={() => setForm({ ...form, answer: form.options[i] })} />
            Correct
          </label>
        </div>
      ))}

      <div className="row">
        <button className="btn" onClick={handleSave}>Save</button>
        <button className="btn btn-light" onClick={() => navigate("/admin")}>Cancel</button>
      </div>
    </div>
  );
};

export default AddQuestion;
