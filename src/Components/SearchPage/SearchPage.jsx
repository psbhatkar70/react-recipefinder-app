import React, { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'; 
import { useSearch } from '../hooks/useSearch';

function SearchPage() {
    const { toSearch } = useParams();
    const { dishes, isLoading, error, searchMeal }=useSearch()
    console.log(dishes);
    console.log(toSearch);
    useEffect(() => {
    if (toSearch) {
      searchMeal(toSearch);
      
    }
  }, [toSearch, searchMeal]);
  const gridStyles = `
    .grid-container {
      /* 1. Change 'grid' to 'flex' */
      display: flex;

      /* 2. Tell items to go to the next line if they don't fit */
      flex-wrap: wrap;

      /* 3. This is the magic: Center the items horizontally */
      justify-content: center;
      
      gap: 20px;       /* Space between cards (works in flex!) */
      padding: 20px;
      width: 100%;     /* Ensure it takes full width */
      box-sizing: border-box; /* Ensures padding doesn't add width */
    }

    .meal-card {
      /* 4. We must give the cards a fixed base width now */
      width: 250px; 
      
      /* All these styles are still perfect */
      border: 1px solid #ddd;
      border-radius: 8px;
      overflow: hidden;
      text-align: center;
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
      text-decoration: none;
      color: inherit;
      transition: transform 0.2s ease-in-out;
    }

    .meal-card:hover {
      transform: scale(1.03);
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
  `;




if (isLoading) {
    return <div>Searching for "{toSearch}"...</div>;
  }

  if (error) {
    return <div>An error occurred: {error.message}</div>;
  }
  if (dishes && dishes.length > 0) {
    return (
      <div>
        <style>{gridStyles}</style>

        <h2 style={{ paddingLeft: '20px' }}>Results for "{toSearch}":</h2>
        
        <div className="grid-container">
          
          {dishes.map((meals) => (
            
            <Link to={`/meals/${meals.idMeal}`} key={meals.idMeal} className="meal-card">
              
              <img src={meals.strMealThumb} alt={meals.strMeal} />
              <h3>{meals.strMeal}</h3>

            </Link>
          ))}
        </div>
      </div>
    );
  }
  else{
    return(
      <>
      <h2 style={{ paddingLeft: '20px' }}>No results for "{toSearch}"</h2>
      </>
    )
  }
}

export default SearchPage