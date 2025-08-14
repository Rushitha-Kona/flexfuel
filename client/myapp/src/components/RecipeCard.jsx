export default function RecipeCard({ recipe }) {
  return (
    <div style={{ border: "1px solid #444", padding: "10px", margin: "10px" }}>
      <img src={recipe.image} alt={recipe.label} width="100%" />
      <h3>{recipe.label}</h3>
      <p>Total Calories: {Math.round(recipe.calories)}</p>
      <ul>
        {recipe.ingredients.map((ing, idx) => (
          <li key={idx}>{ing.text}</li>
        ))}
      </ul>
      {recipe.url && (
        <a href={recipe.url} target="_blank" rel="noreferrer">
          <button style={{ backgroundColor: "#FFA500", color: "black" }}>
            View Full Recipe
          </button>
        </a>
      )}
    </div>
  );
}
