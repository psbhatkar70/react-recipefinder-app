import React, { useEffect, useState } from 'react'


function Experiment() {
  const [id,setId]=useState('');

async function api(){
    try {
      
      const response=await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=Chicken');
      const data=await response.json();
      console.log(data);
      console.log("This was call one ");
      setId(data.meals[0].idMeal);

      const response2=await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      // const response2=await fetch('https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772');
      const data2= await response2.json();
      console.log(data2);
      console.log("This was call 2");
      console.log(data2.meals[0].strInstructions);
    } catch (error) {
      console.log(error);
    }
}

// async function printid(id) {
//   try {
//     console.log(id)
//     const response=await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
//     const data=await response.json();
//     console.log(data);
//   } catch (error) {
//     console.log(error);
//   }
  
// }
api();




  return (
    <>
    <div>
      Hello
    </div>
    </>
)
}

export default Experiment