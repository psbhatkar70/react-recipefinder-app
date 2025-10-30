// in src/components/RecipeOfTheDay.jsx

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function RecipeOfTheDay() {
  const [recipe, setRecipe] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // This runs once when the component loads
  useEffect(() => {
    const fetchRandom = async () => {
      try {
        const response = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
        const data = await response.json();
        if (data.meals) {
          setRecipe(data.meals[0]);
        }
      } catch (error) {
        console.error("Failed to fetch random recipe:", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchRandom();
  }, []); // The empty array [] means "run this only once"

  // --- Styles for the Card ---
  const styles = `
    .rotd-container {
      max-width: 600px;
      margin: 3rem auto 0;
      border: 1px solid #eee;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
      background: #fff;
    }
    .rotd-link {
      text-decoration: none;
      color: inherit;
      display: block;
      color:black;
    }
    .rotd-link:hover .rotd-content h3 {
      color: #e53e3e;
    }
    .rotd-image {
      width: 100%;
      height: 300px;
      object-fit: cover;
      border-radius: 8px 8px 0 0;
    }
    .rotd-content {
      padding: 1.5rem 2rem;
    }
    .rotd-tag {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      background-color: #e53e3e;
      color: white;
      border-radius: 15px;
      font-size: 0.9rem;
      font-weight: 500;
    }
    .rotd-content h3 {
      margin: 1rem 0 0.5rem;
      font-size: 1.75rem;
      transition: color 0.2s;
    }
    .rotd-area {
      color: #777;
      font-style: italic;
    }

    /* Loading skeleton style */
    .skeleton-card {
      max-width: 600px;
      margin: 3rem auto 0;
      border: 1px solid #eee;
      border-radius: 8px;
      background: #f9f9f9;
    }
    .skeleton-image {
      width: 100%;
      height: 300px;
      background-color: #eee;
      border-radius: 8px 8px 0 0;
    }
    .skeleton-content {
      padding: 1.5rem 2rem;
    }
    .skeleton-tag {
      width: 120px;
      height: 20px;
      background-color: #eee;
      border-radius: 15px;
    }
    .skeleton-title {
      width: 70%;
      height: 30px;
      background-color: #eee;
      margin-top: 1rem;
    }
  `;

  // --- Render Logic ---

  if (isLoading) {
    return (
      <>
        <style>{styles}</style>
        <div className="skeleton-card">
          <div className="skeleton-image"></div>
          <div className="skeleton-content">
            <div className="skeleton-tag"></div>
            <div className="skeleton-title"></div>
          </div>
        </div>
      </>
    );
  }

  if (!recipe) {
    return null; // Don't show anything if the fetch failed
  }
  
  // Success! Show the card.
  return (
    <>
      <style>{styles}</style>
      <div className="rotd-container">
        <Link to={`/meals/${recipe.idMeal}`} className="rotd-link">
          
          <img src={recipe.strMealThumb} alt={recipe.strMeal} className="rotd-image" />
          <div className="rotd-content">
            <span className="rotd-tag">Recipe of the Day</span>
            <h3>{recipe.strMeal}</h3>
            <p className="rotd-area">{recipe.strArea}</p>
          </div>
        </Link>
      </div>
    </>
  );
}

export default RecipeOfTheDay;