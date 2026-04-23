import React from 'react';
import StudentList from './components/StudentList';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <header className="header">
        <h1 className="title">Student Portal</h1>
        <p className="subtitle">Real-time student data from Firebase</p>
      </header>
      <StudentList />
    </div>
  );
}

export default App;
