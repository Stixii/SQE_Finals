import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import App from '../src/App.jsx';
import { createGradeSubmitHandler, resultLabel } from '../src/result.js';



test('renders the title and result', () => {
  const html = renderToStaticMarkup(<App />);
  expect(html).toContain('Grade Calculator');
  expect(html).toContain('Check grade');
  expect(html).toContain('Your result will appear here.');
});



test('labels a passing score', () => {
  expect(resultLabel(40)).toBe('Passed');
});


//Checks if the score is below or above the passing threshold
test('labels the passing threshold and scores below it', () => {
  expect(resultLabel(75)).toBe('Passed');
  expect(resultLabel(74.9)).toBe('Needs improvement');
});


//Stops people frm inputing invalid scores and non-finite values
test('rejects scores outside the valid range and non-finite values', () => {
  expect(resultLabel(-1)).toBe('Invalid score');
  expect(resultLabel(101)).toBe('Invalid score');
  expect(resultLabel(Number.NaN)).toBe('Invalid score');
});


//Display results
test('prevents form submission and reports the entered score', () => {
  let wasPrevented = false;
  let displayedResult = '';
  const submit = createGradeSubmitHandler((result) => {
    displayedResult = result;
  });

  submit({
    preventDefault: () => {
      wasPrevented = true;
    },
    currentTarget: { elements: { score: { value: '88' } } },
  });

  expect(wasPrevented).toBe(true);
  expect(displayedResult).toBe('Passed — 88%');
});

