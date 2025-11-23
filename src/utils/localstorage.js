// localStorage helper functions
const USERS_KEY = "quiz_users";
const QUESTIONS_KEY = "quiz_questions";
const CURRENT_KEY = "quiz_current_user";

export const getUsers = () => JSON.parse(localStorage.getItem(USERS_KEY)) || [];
export const saveUsers = (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users));

export const getQuestions = () => JSON.parse(localStorage.getItem(QUESTIONS_KEY)) || [];
export const saveQuestions = (questions) => localStorage.setItem(QUESTIONS_KEY, JSON.stringify(questions));

export const getCurrentUser = () => JSON.parse(localStorage.getItem(CURRENT_KEY));
export const saveCurrentUser = (user) => localStorage.setItem(CURRENT_KEY, JSON.stringify(user));
export const logout = () => localStorage.removeItem(CURRENT_KEY);
