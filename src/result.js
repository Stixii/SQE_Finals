export function resultLabel(score) {
  if (!Number.isFinite(score) || score < 0 || score > 100) {
    return 'Invalid score';
  }
  if (score >= 75) {
    return 'Passed';
  }
  return 'Needs improvement';
}

export function createGradeSubmitHandler(onResult) {
  return (event) => {
    event.preventDefault();
    const score = event.currentTarget.elements.score.value;
    onResult(`${resultLabel(Number(score))} — ${score}%`);
  };
}

