import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate("/about");
  };

  return (
    <div className="text-center">
      <h1 className="font-bold mb-4 text-4xl">Home Page</h1>
      <button onClick={handleNavigate} 
      className="bg-amber-400 hover:bg-green-400 p-4 rounded-3xl">Go to About</button>
      <Link to="/about">Go to About</Link>
    </div>
  );
}
