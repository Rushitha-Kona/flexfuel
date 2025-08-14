export default function FilterBar({ selected, onSelect }) {
  const types = ["All", "Veg", "Non-Veg", "Vegan"];

  return (
    <div>
      {types.map((type) => (
        <button
          key={type}
          onClick={() => onSelect(type)}
          style={{
            backgroundColor: selected === type ? "#FFA500" : "black",
            color: "white",
            margin: "5px"
          }}
        >
          {type}
        </button>
      ))}
    </div>
  );
}
