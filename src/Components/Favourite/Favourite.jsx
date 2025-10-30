// in src/FavoritesPage.jsx

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
// 1. Import your custom hook. This is the key!
import { useFavorites } from '../hooks/useFavorites';
function Favorite() {
  // 2. Get the list of favorite IDs from your hook
  const { favoriteIds } = useFavorites();

  // 3. Create state to hold the *full meal objects*
  const [favoriteMeals, setFavoriteMeals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // 4. This effect runs when the component loads
  //    It's responsible for "hydrating" your IDs with full meal data
  useEffect(() => {
    
    // We only run this if there are favorites to fetch
    if (favoriteIds.length === 0) {
      setIsLoading(false);
      return;
    }

    // This function will fetch the details for one ID
    const fetchMeal = async (id) => {
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      const data = await response.json();
      return data.meals[0]; // Return the meal object
    };

    // We create an array of fetch "promises"
    const fetchPromises = favoriteIds.map(fetchMeal);

    // 5. Promise.all() runs all fetch requests at the same time
    //    This is much faster than fetching them one by one
    Promise.all(fetchPromises)
      .then(meals => {
        setFavoriteMeals(meals); // Save the array of full meal objects
        setIsLoading(false);
      })
      .catch(error => {
        console.error("Error fetching favorites:", error);
        setIsLoading(false);
      });
      
  // 6. This effect should re-run if the list of 'favoriteIds' changes
  }, [favoriteIds]);

  // --- Styles for your grid ---
  // (You can move this to a global .css file)
  const gridStyles = `
    .grid-container {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 20px;
      padding: 20px;
    }
    .meal-card {
      width: 250px;
      border: 1px solid #ddd;
      border-radius: 8px;
      overflow: hidden;
      text-align: center;
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
      text-decoration: none;
      color: inherit;
      transition: transform 0.2s ease-in-out;
    }
    .meal-card img {
      width: 100%;
      height: 200px;
      object-fit: cover;
    }
    .meal-card h3 {
      padding: 15px;
      font-size: 1.1rem;
      margin: 0;
    }
      .meal-card:hover {
      transform: scale(1.03);
    }
  `;

  // --- Render Logic ---

  if (isLoading) {
    return <div style={{ padding: '2rem' }}>Loading your favorites...</div>;
  }
  
  // 7. Check if the *final* array has meals
  if (favoriteMeals.length === 0) {
    return (
      <div style={{ padding: '2rem' }}>
        <h1>My Favorite Recipes</h1>
        <p>You haven't saved any favorites yet!</p>
      </div>
    );
  }

  // 8. We have favorites! Render the grid.
  return (
    <div style={{ padding: '2rem' }}>
      <style>{gridStyles}</style>
      <h1>My Favorite Recipes</h1>
      
      {/* We use the same .map() and grid as SearchPage */}
      <div className="grid-container">
        {favoriteMeals.map((meal) => (
          <Link to={`/meals/${meal.idMeal}`} key={meal.idMeal} className="meal-card">
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <h3>{meal.strMeal}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Favorite;