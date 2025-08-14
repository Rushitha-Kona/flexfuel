import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

const MealPlanner = () => {
  const navigate = useNavigate(); // ✅ moved here
  const [searchParams] = useSearchParams();
  const initialBmi = searchParams.get('bmi');
  const [bmi, setBmi] = useState(initialBmi || '');
  const [meals, setMeals] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [bmiInfo, setBmiInfo] = useState(null);

  useEffect(() => {
    if (initialBmi) {
      fetchMeals();
    }
  }, [initialBmi]);

  const fetchMeals = async (category = null) => {
    if (!bmi || isNaN(bmi)) {
      setError('Please enter a valid BMI');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const categoryParam = category ? `&category=${category}` : '';
      const res = await fetch(`http://localhost:1700/api/meals?bmi=${bmi}${categoryParam}`);
      const data = await res.json();

      if (res.ok) {
        setMeals(data);
        setBmiInfo(data.bmiInfo);
        setActiveCategory(category || 'all');
      } else {
        setError(data.error || 'Failed to fetch meals');
        setMeals({});
        setBmiInfo(null);
      }
    } catch (err) {
      console.error("Error fetching meals:", err);
      setError('Failed to connect to server');
      setMeals({});
      setBmiInfo(null);
    } finally {
      setLoading(false);
    }
  };

  const categoryButtons = [
    { key: 'all', label: 'All Categories' },
    { key: 'vegetarian', label: ' Vegetarian' },
    { key: 'non-vegetarian', label: 'Non-Vegetarian' },
    { key: 'vegan', label: ' Vegan' },
    { key: 'seafood', label: ' Seafood' }
  ];

  const getCurrentMeals = () => {
    if (!meals || typeof meals !== 'object') return [];
    if (activeCategory === 'all') return meals.all || [];
    return meals[activeCategory] || [];
  };

  const getCategoryBadgeColor = (categoryType) => {
    switch (categoryType) {
      case 'vegetarian': return { bg: '#FF8C00', text: '#000000' };
      case 'non-vegetarian': return { bg: '#FF6B35', text: '#FFFFFF' };
      case 'vegan': return { bg: '#FFA500', text: '#000000' };
      case 'seafood': return { bg: '#FF7F00', text: '#FFFFFF' };
      default: return { bg: '#808080', text: '#FFFFFF' };
    }
  };

  const getBMIBadgeColor = (bmiRange) => {
    switch (bmiRange) {
      case 'Underweight': return { bg: '#FFB84D', text: '#000000' };
      case 'Normal': return { bg: '#FF8C00', text: '#000000' };
      case 'Overweight': return { bg: '#FF6B00', text: '#FFFFFF' };
      default: return { bg: '#808080', text: '#FFFFFF' };
    }
  };

  const theme = {
    primary: '#FF8C00',
    primaryLight: '#FFA500',
    primaryDark: '#FF6B00',
    background: '#000000',
    cardBackground: '#1A1A1A',
    cardHover: '#2A2A2A',
    text: '#FFFFFF',
    textSecondary: '#CCCCCC',
    border: '#333333',
    accent: '#FF7F00'
  };

  const badgeStyle = (colors) => ({
    backgroundColor: colors.bg,
    color: colors.text,
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '700',
    position: 'absolute',
    top: '12px',
    zIndex: 10,
    border: colors.text === '#000000' ? 'none' : '1px solid rgba(255,255,255,0.2)'
  });

  return (
    <div style={{ minHeight: '100vh', backgroundColor: theme.background, padding: '2rem', color: theme.text }}>
      <h1 style={{ color: theme.primary, fontSize: '36px', marginBottom: '20px', textAlign: 'center' }}>
        🍽 FlexFuel Meal Planner
      </h1>

      {bmiInfo && (
        <div style={{
          textAlign: 'center',
          backgroundColor: theme.cardBackground,
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '20px',
          border: `1px solid ${theme.border}`
        }}>
          <p><strong>Your BMI:</strong> {bmiInfo.bmi}</p>
          <p><strong>Category:</strong> {bmiInfo.range}</p>
          <p><em>{bmiInfo.recommendation}</em></p>
        </div>
      )}

      {error && (
        <div style={{
          textAlign: 'center',
          backgroundColor: '#ff4d4f',
          color: '#fff',
          padding: '12px',
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          ⚠ {error}
        </div>
      )}

      {Object.keys(meals).length > 0 && (
        <div style={{ marginBottom: '20px', textAlign: 'center' }}>
          {categoryButtons.map((category) => (
            <button
              key={category.key}
              onClick={() => fetchMeals(category.key === 'all' ? null : category.key)}
              style={{
                margin: '5px',
                padding: '10px 16px',
                borderRadius: '8px',
                border: `2px solid ${theme.border}`,
                backgroundColor: activeCategory === category.key ? theme.primary : theme.cardBackground,
                color: activeCategory === category.key ? theme.background : theme.text,
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              {category.label}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: `5px solid ${theme.border}`,
            borderTop: `5px solid ${theme.primary}`,
            borderRadius: '50%',
            margin: 'auto',
            animation: 'spin 1s linear infinite'
          }} />
          <style>
            {`
              @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `}
          </style>
          <p style={{ color: theme.textSecondary, marginTop: '12px' }}>Loading meals for your BMI...</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px'
        }}>
          {getCurrentMeals().map((meal, i) => (
            <div key={meal.idMeal || i} style={{
              backgroundColor: theme.cardBackground,
              borderRadius: '10px',
              overflow: 'hidden',
              border: `1px solid ${theme.border}`,
              boxShadow: `0 4px 12px rgba(255, 140, 0, 0.1)`,
              cursor: 'pointer'
            }}
              onClick={() => navigate(`/meal/${meal.idMeal}`)} // ✅ added navigation
            >
              <div style={{ position: 'relative' }}>
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x200/1A1A1A/FF8C00?text=No+Image';
                  }}
                />
                <span style={{
                  ...badgeStyle(getCategoryBadgeColor(meal.categoryType)),
                  left: '10px'
                }}>
                  {meal.categoryType || 'N/A'}
                </span>
                <span style={{
                  ...badgeStyle(getBMIBadgeColor(meal.bmiRange)),
                  right: '10px'
                }}>
                  {meal.bmiRange || 'BMI'}
                </span>
              </div>
              <div style={{ padding: '16px' }}>
                <h3 style={{ fontSize: '18px', color: theme.text }}>{meal.strMeal}</h3>
                <p style={{ fontSize: '14px', color: theme.textSecondary }}>Category: {meal.originalCategory}</p>
                {meal.strArea && (
                  <p style={{ fontSize: '14px', color: theme.textSecondary }}>Cuisine: {meal.strArea}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MealPlanner;
