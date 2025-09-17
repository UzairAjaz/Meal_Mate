import { Link } from "react-router-dom";
import defaultImage from "../assets/logo-meal-mate.png"

export default function Cards({ title, image, id }) {
  return <>
    <Link to={`/recipe/${id}`}>
      <div className="flex flex-col gap-6 justify-between mt-8 w-96 h-[30rem] rounded-2xl shadow-2xl hover:shadow-xl 
                      transform transition-transform duration-300 hover:scale-105">
        <div className="w-full h-60 overflow-hidden rounded-t-2xl">
          <img src={image ? image : defaultImage}
            alt={title}
            onError={(e) => (e.currentTarget.src = defaultImage)}
            className="w-full h-full rounded-t-2xl object-cover" />
        </div>
        <h2 className="font-bold text-lg ml-5 capitalize">{title}</h2>
        <button className="w-[90%] bg-amber-500 text-amber-100 rounded m-5 self-center font-bold tracking-widest p-3 hover:bg-amber-600">View Details</button>
      </div>
    </Link>
  </>
}
