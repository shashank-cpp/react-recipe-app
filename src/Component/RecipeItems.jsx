import React from 'react'

function RecipeItems({recipe,onRemove}) {
  return (
    <div>
      <h4>{recipe.name}</h4>
      <p>
        <strong>Ingrediants : </strong> {recipe.ingrediants}
      </p>
      <p>
        <strong>Cooking Time : </strong> {recipe.time} mins
      </p>
      <button onClick={onRemove}>Remove</button>
    </div>
  )
}
export default RecipeItems
