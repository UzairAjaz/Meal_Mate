
import Header from './components/Header'
import './App.css'
import { useEffect, useState } from 'react';
import Cards from './components/Cards';

function App() {
  const [showData, setShowData] = useState([]);
  const [query, setQuery] = useState("");
  async function FetchData(searchQuery = "") {
    const apiKey = import.meta.env.VITE_RECIPE_API_KEY;
    const url = searchQuery
      ? `https://api.spoonacular.com/recipes/complexSearch?apiKey=${apiKey}&query=${searchQuery}&number=10`
      : `https://api.spoonacular.com/recipes/complexSearch?apiKey=${apiKey}&number=10`;

    const response = await fetch(url);
    const resData = await response.json();

    if (resData.status === "failure") {
      alert("API limit reached. Try again tomorrow or use another API key.");
      return;
    }

    setShowData(resData.results || []);
    localStorage.setItem("recipes", JSON.stringify(resData.results));
  }
  useEffect(() => {
    const savedData = localStorage.getItem("recipes")
    if (savedData) {
      try {
        setShowData(JSON.parse(savedData));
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

  function HandleSearch(e) {
    e.preventDefault();
    FetchData(query);
  }
  return (
    <>
      <Header query={query} setQuery={setQuery} handleSearch={HandleSearch} />
      <div className='grid grid-cols-3 gap-12'>

        {showData.length > 0 ?
          showData.map((recipe) => (
            <Cards key={recipe.id} id={recipe.id} title={recipe.title} image={recipe.image} />
          )
          ) :
          <p className='flex justify-center text-center text-gray-700 text-lg'>No recipes found. Try another search!</p>
        }
      </div>
    </>
  )
}

export default App
