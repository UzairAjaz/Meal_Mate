import { Link } from "react-router-dom";

export default function Cards({ title, image , id}) {
  return   <>
    <Link to={`/recipe/${id}`}>
    <div className="flex flex-col gap-4 p-5 justify-between text-center w-96 h-86 rounded bg-amber-100">
      <h2 className="font-bold text-lg">{title}</h2>
      <div>
      <img src={image} alt={title} className="rounded w-full h-full" />
      </div>
    </div>
    </Link>
    </> 
}
