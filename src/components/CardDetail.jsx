import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function CardDetail() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    async function fetchRecipe() {
      const apiKey = import.meta.env.VITE_RECIPE_API_KEY;
      try {
        const response = await fetch(
          `https://api.spoonacular.com/recipes/${id}/information?apiKey=${apiKey}`
        );
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setRecipe(data);
        localStorage.setItem("recipe-" + id, JSON.stringify(data));
      }
      catch (err) {
        console.error("Failed to fetch recipe:", err);
      }
    }

    const savedData = localStorage.getItem("recipe-" + id)
    if (savedData) {
      try {
        setRecipe(JSON.parse(savedData));
      }
      catch {
        localStorage.removeItem("recipe-" + id);
        fetchRecipe();
      }
    }
    else {
      fetchRecipe();
    }
  }, [id]);

  if (!recipe) return <p className="flex justify-center">Loading...</p>;

  return (
    <div className="p-6 flex gap-16 mt-16 max-w-[1280px] mx-auto">
      <div className="flex flex-col gap-5">
        <h1 className="text-2xl font-bold">{recipe.title}</h1>
        <div className="text-gray-700 text-lg" dangerouslySetInnerHTML={{ __html: recipe.summary }} />
        {recipe.extendedIngredients && (
          <div>
            <h2 className="text-2xl font-semibold mt-6 mb-3">Ingredients</h2>
            <ul className="list-disc list-inside space-y-1">
              {recipe.extendedIngredients.map((i) => (
                <li key={i.id}>
                  {i.original}
                </li>
              ))}
            </ul>
          </div>
        )}
        {recipe.diets && recipe.diets.length > 0 &&(
          <div>
            <h2 className="text-2xl font-semibold mt-6 mb-3">Diets</h2>
            <ul className="list-disc list-inside space-y-1">
              {recipe.diets.map((diet, i) => (
                <li key={i.id}>
                  {diet}
                </li>
              ))}
            </ul>
          </div>
        )}
        {recipe.dishTypes && recipe.dishTypes.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold mt-6 mb-3">DishTypes</h2>
            <ul className="list-disc list-inside space-y-1">
              {recipe.dishTypes.map((type , i) => (
                <li key={i.id}>
                  {type}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <img src={recipe.image} alt={recipe.title} className="rounded h-[50%] shadow-gray-400 shadow-lg" />
    </div>
  );
}
