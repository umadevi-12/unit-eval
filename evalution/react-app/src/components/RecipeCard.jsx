import React from "react";

function RecipeCard ({recipe,isFavorite,toggleFavorite}){
    return(
        <div style = {{border:'1px solid #ccc', padding:'1px'}}>
            <img src = {recipe.image} alt = {recipe.name} width = '100%' height= '300px'/>
            <h3>{recipe.name}</h3>
            <p>{recipe.cuisine}</p>
            <button onClick={() => toggleFavorite(recipe.id)}>{isFavorite ? 'Good' :'bad'}</button>
            <br/>

            <link to = {'/recipe/${(recipe.id)}'} >View Details</link>
        </div>
    )
}export default RecipeCard;