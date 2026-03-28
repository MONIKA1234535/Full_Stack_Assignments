import React, { useState } from 'react';
import './App.css';

function App() {
  // 1. Initialize state for the mood
  const [mood, setMood] = useState('Neutral');
  const [theme, setTheme] = useState('default-theme');

  // 2. Logic to update mood and theme
  const handleMoodChange = (newMood, newTheme) => {
    setMood(newMood);
    setTheme(newTheme);
  };

  return (
    <div className={`app-container ${theme}`}>
      <div className="card">
        <h1>How are you feeling?</h1>
        <p className="mood-display">Current Mood: <span>{mood}</span></p>
        
        <div className="button-group">
          <button onClick={() => handleMoodChange('Happy ☀️', 'happy-theme')}>
            Happy
          </button>
          <button onClick={() => handleMoodChange('Calm 🌊', 'calm-theme')}>
            Calm
          </button>
          <button onClick={() => handleMoodChange('Productive 🔥', 'work-theme')}>
            Productive
          </button>
          <button onClick={() => handleMoodChange('Tired 😴', 'tired-theme')}>
            Tired
          </button>
        </div>

        <button className="reset-btn" onClick={() => handleMoodChange('Neutral', 'default-theme')}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;