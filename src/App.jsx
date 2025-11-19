import React, { useState } from 'react';

export default function App() {
  const [ingredients, setIngredients] = useState(["2 eggs", "1 cup flour"]);
  const [steps, setSteps] = useState(["Mix ingredients", "Cook on griddle"]);

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>Recipe Reels</h1>

      <h2>Ingredients</h2>
      <ul>
        {ingredients.map((i, idx) => <li key={idx}>{i}</li>)}
      </ul>

      <h2>Steps</h2>
      <ol>
        {steps.map((s, idx) => <li key={idx}>{s}</li>)}
      </ol>
    </div>
  );
}
