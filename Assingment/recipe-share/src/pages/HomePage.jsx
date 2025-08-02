import { useEffect, useState } from 'react';
import axios from 'axios';
import RecipeCard from '../components/RecipeCard';

function HomePage() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    axios.get('https://dummyjson.com/recipes')
      .then(res => setRecipes(res.data.recipes))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="grid">
      {recipes.map(recipe => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}

export default HomePage;
