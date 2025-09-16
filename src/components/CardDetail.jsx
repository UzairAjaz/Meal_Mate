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
    <div className="p-6 flex gap-16">
      <div className="flex flex-col gap-5">
        <h1 className="text-2xl font-bold">{recipe.title}</h1>
        <p className="text-lg" dangerouslySetInnerHTML={{ __html: recipe.summary }}></p>
      </div>
      <img src={recipe.image} alt={recipe.title} className="rounded shadow-gray-300 shadow-lg" />
    </div>
  );
}
