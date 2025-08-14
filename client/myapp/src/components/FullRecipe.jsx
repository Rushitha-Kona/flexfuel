import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './FullRecipe.css'; // Style file for dark theme

const FullRecipe = () => {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    const fetchMeal = async () => {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      const data = await res.json();
      setMeal(data.meals[0]);
    };
    fetchMeal();
  }, [id]);

  if (!meal) return <p>Loading...</p>;

  // Prepare ingredients list
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient) {
      ingredients.push(`${ingredient} - ${measure}`);
    }
  }

  return (
    <div className="recipe-container">
      <h1>{meal.strMeal}</h1>
      <img src={meal.strMealThumb} alt={meal.strMeal} className="recipe-image" />
      <h2>Ingredients</h2>
      <ul>
        {ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <h2>Instructions</h2>
      <p className="instructions">{meal.strInstructions}</p>
      {meal.strYoutube && (
        <div className="video">
          <h3>Watch Video</h3>
          <a href={meal.strYoutube} target="_blank" rel="noreferrer">YouTube Tutorial</a>
        </div>
      )}
    </div>
  );
};

export default FullRecipe;
