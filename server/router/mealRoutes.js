import express from "express";
import fetch from "node-fetch";

const router = express.Router();

// Define categories for each BMI range
const getMealCategories = (bmi) => {
  if (bmi < 18.5) {
    // Underweight - need calorie-dense foods from all categories
    return {
      vegetarian: ["Vegetarian", "Pasta", "Dessert"],
      nonVegetarian: ["Chicken", "Beef", "Pork", "Lamb"],
      vegan: ["Vegan"], // Note: MealDB has limited vegan category
      seafood: ["Seafood"],
      recommendation: "High-calorie meals from all categories to support healthy weight gain"
    };
  } else if (bmi >= 18.5 && bmi < 25) {
    // Normal weight - balanced variety from all categories
    return {
      vegetarian: ["Vegetarian", "Pasta", "Side"],
      nonVegetarian: ["Chicken", "Beef", "Pork", "Lamb"],
      vegan: ["Vegan"],
      seafood: ["Seafood"],
      recommendation: "Balanced meals from all categories for weight maintenance"
    };
  } else {
    // Overweight - focus on protein-rich and lower-calorie options
    return {
      vegetarian: ["Vegetarian"],
      nonVegetarian: ["Chicken", "Beef", "Lamb"], // Higher protein options
      vegan: ["Vegan"],
      seafood: ["Seafood"], // Generally lower calorie, high protein
      recommendation: "Protein-rich, lower-calorie meals for healthy weight management"
    };
  }
};

router.get("/meals", async (req, res) => {
  const bmi = parseFloat(req.query.bmi);
  const requestedCategory = req.query.category; // Optional category filter
  
  // Enhanced BMI validation
  if (!bmi || isNaN(bmi) || bmi < 10 || bmi > 50) {
    return res.status(400).json({ 
      error: "Valid BMI is required (between 10 and 50)" 
    });
  }

  const categories = getMealCategories(bmi);
  let allMeals = [];

  try {
    // If specific category is requested, only fetch that category
    if (requestedCategory) {
      const categoryMap = {
        'vegetarian': categories.vegetarian,
        'non-vegetarian': categories.nonVegetarian,
        'vegan': categories.vegan,
        'seafood': categories.seafood
      };

      const categoriesToFetch = categoryMap[requestedCategory.toLowerCase()];
      if (!categoriesToFetch) {
        return res.status(400).json({ 
          error: "Invalid category. Use: vegetarian, non-vegetarian, vegan, or seafood" 
        });
      }

      // Fetch meals from specified category
      for (const cat of categoriesToFetch) {
        const url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.meals) {
          const mealsWithCategory = data.meals.map(meal => ({
            ...meal,
            categoryType: requestedCategory,
            originalCategory: cat,
            recommendedFor: categories.recommendation,
            bmiRange: bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : "Overweight"
          }));
          allMeals.push(...mealsWithCategory);
        }
      }
    } else {
      // Fetch from all categories
      const allCategories = [
        ...categories.vegetarian,
        ...categories.nonVegetarian,
        ...categories.vegan,
        ...categories.seafood
      ];

      // Remove duplicates
      const uniqueCategories = [...new Set(allCategories)];

      for (const category of uniqueCategories) {
        const url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.meals) {
          const mealsWithCategory = data.meals.map(meal => {
            // Determine category type
            let categoryType = 'other';
            if (categories.vegetarian.includes(category)) categoryType = 'vegetarian';
            else if (categories.nonVegetarian.includes(category)) categoryType = 'non-vegetarian';
            else if (categories.vegan.includes(category)) categoryType = 'vegan';
            else if (categories.seafood.includes(category)) categoryType = 'seafood';

            return {
              ...meal,
              categoryType,
              originalCategory: category,
              recommendedFor: categories.recommendation,
              bmiRange: bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : "Overweight"
            };
          });
          allMeals.push(...mealsWithCategory);
        }
      }
    }

    if (allMeals.length === 0) {
      return res.status(404).json({ 
        error: "No meals found for the specified criteria" 
      });
    }

    // Shuffle and limit results for variety
    const shuffled = allMeals.sort(() => 0.5 - Math.random());
    const limitedMeals = shuffled.slice(0, 24); // Increased to 24 for more variety

    // Group meals by category type for better organization
    const groupedMeals = {
      vegetarian: limitedMeals.filter(meal => meal.categoryType === 'vegetarian'),
      nonVegetarian: limitedMeals.filter(meal => meal.categoryType === 'non-vegetarian'),
      vegan: limitedMeals.filter(meal => meal.categoryType === 'vegan'),
      seafood: limitedMeals.filter(meal => meal.categoryType === 'seafood'),
      all: limitedMeals,
      bmiInfo: {
        bmi: bmi,
        range: bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : "Overweight",
        recommendation: categories.recommendation,
        availableCategories: Object.keys(categories).filter(key => key !== 'recommendation')
      }
    };

    res.json(groupedMeals);
    
  } catch (error) {
    console.error("MealDB API error:", error);
    res.status(500).json({ 
      error: "Failed to fetch meals. Please try again later.",
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Get available categories for a specific BMI
router.get("/categories", async (req, res) => {
  const bmi = parseFloat(req.query.bmi);
  
  if (!bmi || isNaN(bmi) || bmi < 10 || bmi > 50) {
    return res.status(400).json({ 
      error: "Valid BMI is required (between 10 and 50)" 
    });
  }

  const categories = getMealCategories(bmi);
  
  res.json({
    bmi: bmi,
    bmiRange: bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : "Overweight",
    recommendation: categories.recommendation,
    categories: {
      vegetarian: {
        name: "Vegetarian",
        categories: categories.vegetarian,
        description: "Plant-based meals with dairy and eggs"
      },
      nonVegetarian: {
        name: "Non-Vegetarian", 
        categories: categories.nonVegetarian,
        description: "Meat-based protein-rich meals"
      },
      vegan: {
        name: "Vegan",
        categories: categories.vegan,
        description: "100% plant-based meals"
      },
      seafood: {
        name: "Seafood",
        categories: categories.seafood,
        description: "Fish and seafood-based meals"
      }
    }
  });
});

// Additional endpoint to get meal details by ID
router.get("/meals/:id", async (req, res) => {
  const mealId = req.params.id;
  
  if (!mealId) {
    return res.status(400).json({ error: "Meal ID is required" });
  }

  try {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(`MealDB API returned ${response.status}`);
    }

    if (!data.meals || data.meals.length === 0) {
      return res.status(404).json({ error: "Meal not found" });
    }

    // Add nutritional guidance based on ingredients
    const meal = data.meals[0];
    const ingredients = [];
    const instructions = [];

    // Extract ingredients and measurements
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push({
          ingredient: ingredient.trim(),
          measure: measure ? measure.trim() : ""
        });
      }
    }

    // Split instructions into steps
    if (meal.strInstructions) {
      const steps = meal.strInstructions.split(/\r\n|\r|\n/).filter(step => step.trim());
      instructions.push(...steps);
    }

    const enrichedMeal = {
      ...meal,
      ingredients,
      instructions,
      nutritionTips: getNutritionTips(meal.strCategory)
    };

    res.json(enrichedMeal);
    
  } catch (error) {
    console.error("MealDB API error:", error);
    res.status(500).json({ 
      error: "Failed to fetch meal details",
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Helper function to provide nutrition tips
const getNutritionTips = (category) => {
  const tips = {
    "Chicken": "High in protein, low in fat. Great for muscle building and weight management.",
    "Beef": "Rich in protein and iron. Moderate portions recommended for balanced nutrition.",
    "Vegetarian": "Rich in fiber and nutrients. Ensure adequate protein from legumes and dairy.",
    "Seafood": "High in protein and omega-3 fatty acids. Excellent for heart health.",
    "Vegan": "Plant-based nutrition. Combine grains and legumes for complete proteins.",
    "Pasta": "Good source of carbohydrates. Pair with vegetables and protein for balance.",
    "Dessert": "Enjoy in moderation. Great for special occasions and treating yourself."
  };
  return tips[category] || "Enjoy as part of a balanced diet with plenty of vegetables and water.";
};

// Endpoint to search meals by name
router.get("/search/:name", async (req, res) => {
  const mealName = req.params.name;
  
  if (!mealName) {
    return res.status(400).json({ error: "Meal name is required" });
  }

  try {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(mealName)}`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(`MealDB API returned ${response.status}`);
    }

    if (!data.meals) {
      return res.status(404).json({ error: "No meals found with that name" });
    }

    res.json(data.meals);
    
  } catch (error) {
    console.error("MealDB API error:", error);
    res.status(500).json({ 
      error: "Failed to search meals",
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

export default router;