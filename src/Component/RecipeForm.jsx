import React, { use, useState, useTransition } from 'react';
import { z } from "zod"

const recipeSchema = z.object({
    name: z.string().min(1,'Recipe name is required'),
    ingrediants: z.string().min(1,"Add more ingrediants"),
    time: z.number().min(1,"Cooking time must be more than 0")
});

function RecipeForm({onadd}) {
    const [name,setName] = useState('');
    const [ingrediants,setIngrediants] = useState('');
    const [time,setTime] = useState('');
    const [error,setError] = useState({})
    const [isPending,startTransition] = useTransition();

    const handleSubmit = (e) => {
        e.preventDefault();
        const result = recipeSchema.safeParse({name,ingrediants,time:Number(time)});
        if(!result.success){
            const fieldError={};
            result.error.issues.forEach((err)=>{
                fieldError[err.path[0]] = err.message;
            })
            setError(fieldError);
            return;
        }
        setError({});
        startTransition(()=>{
            onadd({
                name,
                ingrediants,
                time: Number(time)
            })
        });
    };

  return (
    <form onSubmit={handleSubmit}>
        <input type="text" 
            value={name} 
            placeholder='Recipe Name' 
            onChange={(e)=>setName(e.target.value)}
        />
        {error.name && <p style={{color:"red"}}>{error.name}</p>}
        <textarea
            value={ingrediants} 
            placeholder='Enter Ingrediants' 
            onChange={(e)=>setIngrediants(e.target.value)}
        />
        <p>{ingrediants.length} Character</p>
        {error.ingrediants && <p style={{color:"red"}}>{error.ingrediants}</p>}
        <input 
            type="number" 
            value={time}    
            placeholder='cooking Time (min)' 
            onChange={(e)=>setTime(e.target.value)}
        />
        {error.time && <p style={{color:"red"}}>{error.time}</p>}
    <button type="submit" disabled={isPending}>{isPending ?"Adding...":"Add Recipe"}</button>
    </form> 
  )
}

export default RecipeForm
