import React from 'react'
import RecipeItems from './RecipeItems'

function RecipeList({recipes,onRemove}) {
  return (
    <div>
      <h3>Recipes</h3>
      {recipes.length==0?'No Recipe left!!':''}
      {recipes.map((r,i)=>(
        <RecipeItems key={i} recipe={r} onRemove={() => onRemove(i)}/>
      ))}
    </div>
  )
}

export default RecipeList
