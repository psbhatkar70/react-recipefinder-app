import { useCallback, useState } from "react"

export const useSearch=(searchValue)=>{
    const[dishes,setDishes]=useState(null);
    const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);


    
    const searchMeal=useCallback( async (searchValue)=>{
        setIsLoading(true);
    setError(null);
    setDishes(null);
    const endpoint = searchValue.length === 1 ? 'f' : 's';
    
    // 2. Build the URL with the correct endpoint
    const url = `https://www.themealdb.com/api/json/v1/1/search.php?${endpoint}=${searchValue}`;
    try {
      
      const response=await fetch(url);
      const data=await response.json();
      setDishes(data.meals);
      setIsLoading(false);
    //   setId(data.meals[0].idMeal);

    //   const response2=await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    //   // const response2=await fetch('https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772');
    //   const data2= await response2.json();
    //   console.log(data2);
    //   console.log("This was call 2");
    //   console.log(data2.meals[0].strInstructions);
    } catch (error) {
      setError(error);
    }
},[])

return {dishes, isLoading, error, searchMeal}
}