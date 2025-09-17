
import './App.css'
import { useEffect, useState } from 'react';
import Cards from './components/Cards';
import { useSearch } from './components/SearchContext';
import CardDetailSkeleton from './CardDetailSkeleton';

function App() {
  const [showData, setShowData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { searchTerm } = useSearch();

  async function FetchData(searchQuery = "") {
    setLoading(true);
    const apiKey = import.meta.env.VITE_RECIPE_API_KEY;
    const url = searchQuery
      ? `https://api.spoonacular.com/recipes/complexSearch?apiKey=${apiKey}&query=${searchQuery}&number=10`
      : `https://api.spoonacular.com/recipes/complexSearch?apiKey=${apiKey}&number=10`;

    try {
      const response = await fetch(url);
      const resData = await response.json();


      if (resData.status === "failure") {
        alert("API limit reached. Try again tomorrow or use another API key.");
        setLoading(false)
        return;
      }

      setShowData(resData.results || []);
      localStorage.setItem("recipes", JSON.stringify(resData.results));
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    const savedData = localStorage.getItem("recipes")
    if (savedData) {
      try {
        setShowData(JSON.parse(savedData));
        FetchData();
      }
      catch {
        localStorage.removeItem("recipes");
        FetchData();
      }
    }
    else {
      FetchData();
    }
  }, [])

  useEffect(() => {
    if (searchTerm) {
      FetchData(searchTerm);
    }
  }, [searchTerm]);


  return (
    <>
      <main className="max-w-[1280px] mx-auto p-6">
        {
          loading ? (<CardDetailSkeleton />) : (
            <div className='grid grid-cols-3 gap-12'>
              {showData.length > 0 ?
                showData.map((recipe) => (
                  <Cards key={recipe.id} id={recipe.id} title={recipe.title} image={recipe.image} />
                )
                ) :
                <p className='flex justify-center text-center text-gray-700 text-lg'>No recipes found. Try another search!</p>
              }
            </div>
            )}
      </main>
    </>
  )
}

export default App
