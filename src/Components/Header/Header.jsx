// in src/components/Header.jsx

import React from 'react';
// 1. Import Link and useNavigate
import { Link, useNavigate } from 'react-router-dom';

function Header() {
  // 2. Get the navigate function
  const navigate = useNavigate();

  // 3. This function handles the "Random" button click
  const handleRandomRecipe = async () => {
    try {
      // 4. Fetch a single random meal from the API
      const response = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
      const data = await response.json();

      if (data.meals) {
        const randomMealId = data.meals[0].idMeal;
        // 5. Navigate to that meal's detail page
        navigate(`/meals/${randomMealId}`);
      }
    } catch (error) {
      console.error("Failed to fetch random recipe:", error);
    }
  };

  // 6. This is the CSS for the header.
  //    We use Flexbox to push the nav to the right.
  const headerStyles = `
    .header-container {
      display: flex;
      justify-content: space-between; /* This is the magic! */
      align-items: center;
      padding: 1rem 2rem;
      
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }

    .header-logo {
      font-size: 1.5rem;
      font-weight: bold;
      text-decoration: none;
      color: #f2efefff;
    }

    .header-nav ul {
      display: flex;
      align-items: center;
      list-style: none;
      margin: 0;
      padding: 0;
      gap: 1.5rem; /* Space between links */
    }

    .header-nav a, .header-nav button {
      text-decoration: none;
      color: #f2efefff;
      font-weight: 500;
      font-size: 1rem;
      
      /* These lines make the button look like a link */
      background: none;
      border: none;
      cursor: pointer;
      padding: 0;
      font-family: inherit; /* Use the same font as the page */
    }

    .header-nav a:hover, .header-nav button:hover {
      color: #FF0000; /* YouTube Red, for fun */
    }
      .header-nav a:hover, .header-nav button:hover {
      color: #FF0000;
    }

    /* --- ADD THESE TWO NEW RULES --- */

    /* 1. This removes the ugly outline for mouse clicks */
    .header-nav button:focus {
      outline: none;
    }

    /* 2. This ADDS BACK a *nice* outline, but ONLY for keyboard users */
    .header-nav button:focus-visible {
      outline: 2px solid #FF0000;
      border-radius: 4px; /* Optional, but makes it look softer */
    }
  `;

  return (
    <>
      <style>{headerStyles}</style>
      <header className="header-container">
        {/* This is your "Home" button on the left (the logo) */}
        <Link to="/" className="header-logo">
          RecipeFinder
        </Link>
        
        {/* This is your navigation on the right */}
        <nav className="header-nav">
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/favorites">Favorites</Link>
            </li>
            <li>
              {/* This one is a button, not a Link! */}
              <button onClick={handleRandomRecipe}>
                Random Recipe
              </button>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Header;