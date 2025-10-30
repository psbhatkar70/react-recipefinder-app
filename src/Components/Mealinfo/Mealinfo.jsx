import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import './mealinfo.css'
import { FaYoutube } from 'react-icons/fa';
import { AiOutlineHeart, AiFillHeart } from 'react-icons/ai';
import { useFavorites } from '../hooks/useFavorites';


function Mealinfo() {
    const { idMeal }=useParams();
    const [dishinfo, setDishinfo]=useState(null);
    const[loading,setLoading]=useState(true);
    const [ingredient,setIngredient]=useState([])
    const [ingredientQuantity,setIngredientQuantity]=useState([])
    const { toggleFavorite, isFavorite } = useFavorites();

    async function fetchinfo() {
        try {
            const response=await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`);
            const data=await response.json();
            setDishinfo(data);
            console.log(data);
            setLoading(false);
            const meal=data.meals[0];
             const ingredientsList = [];
            for(let i=1;i<=20;i++){
                const ingredientname='strIngredient'+i;
                const ingredientnameQuantity='strMeasure'+i;
                const ingredientName = meal[ingredientname];
                const measureValue = meal[ingredientnameQuantity];
                if(ingredientName && ingredientName.trim() !== "" !==''){
                    ingredientsList.push({
                id: i,
                name: ingredientName,
                measure: measureValue
              });
                }else{
                    break;
                }
                
            }
            console.log(ingredientsList)
            setIngredient(ingredientsList);
            console.log(ingredient)
        } catch (error) {
            
        }
        
    }
    useEffect(()=>{
        fetchinfo();
    },[])
    console.log(idMeal);
    if(loading){
        return(
        <>
        <div>
            <h1>Loading</h1>
        </div>
        </>
        )
    }
  return (
    <>
   <div class="top">
        
        <img 
        class="dishimg"
        src={dishinfo.meals[0].strMealThumb} alt="" />
        <div>
             <h1>{dishinfo.meals[0].strMeal}</h1>
        <div class="youtube">
            <div class="buttons">
                <a href={dishinfo.meals[0].strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                >Watch on YouTube</a>
                 <button
                    style={{ 
                 color: '#FF0000', // YouTube Red
                 fontSize: '24px',  // Make the icon bigger
                 border: 'none',
                 background: 'none',
              cursor: 'pointer'
              }}>
                <FaYoutube />
                </button>
              
            </div>
              <div class="buttons">
                    <h4>Add to favourite</h4>
                    <button 
        style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '30px' }}
        onClick={() => toggleFavorite(idMeal)}
      >
        {isFavorite(idMeal) ? (
          <AiFillHeart style={{ color: 'red' }} />
        ) : (
          <AiOutlineHeart />
        )}
      </button>
                </div>
        </div>
        </div>
    
   </div>
   <div 
   class="bottom"
   >
        
           <div>
               <ul class="list">
                  {ingredient.map((item) => (
                  <li key={item.id}>
                    {item.measure} {item.name}
                   </li>
                  ))}
               </ul>
           </div>
           
       
        <div class="steps">
            {dishinfo.meals[0].strInstructions}
        </div>
   </div>
   {/* <div>
    <a href={dishinfo.meals[0].strYoutube}>REcipe</a>
   </div> */}
    </>
  )
}


export default Mealinfo