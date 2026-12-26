import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import RecipeForm from './Component/RecipeForm'
import RecipeList from './Component/RecipeList'

function App() {
  const [recipes, setRecipes] = useState([])

  const AddRecipe = (recipe) => {
    setRecipes((prev) => [...prev,recipe])
  }

  const removeRecipe = (index) => {
    setRecipes((prev) => prev.filter((_,i) => i!==index));
  }

  return (
    <>
      <h2>🍽️ Recipe App</h2>
      <RecipeForm onadd={AddRecipe}/>
      <RecipeList recipes={recipes} onRemove={removeRecipe}/>
    </>
  )
}

export default App
