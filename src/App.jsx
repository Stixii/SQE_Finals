import React, { useState } from 'react';
import { createGradeSubmitHandler } from './result.js';
import './App.css';

export default function App() {
  const [result, setResult] = useState('Your result will appear here.');

  return (
    <main className="app-shell">
      <section className="calculator" aria-labelledby="page-title">
        <p className="eyebrow">STUDENT TOOL</p>
        <h1 id="page-title">Grade Calculator</h1>
        <p className="intro">Enter a score to see whether it meets the passing mark.</p>

        <form onSubmit={createGradeSubmitHandler(setResult)}>
          <label htmlFor="score">Your score</label>
          <div className="input-row">
            <input
              id="score"
              name="score"
              type="number"
              inputMode="decimal"
              step="any"
              required
              aria-describedby="score-help"
            />
            <span className="percent" aria-hidden="true">%</span>
          </div>
          <p id="score-help" className="help-text">Use a score from 0 to 100. Passing starts at 75%.</p>
          <button type="submit">Check grade</button>
        </form>

        <div className="result-panel" aria-live="polite" role="status">
          <p className="result-message">{result}</p>
        </div>
      </section>
    </main>
  );
}
