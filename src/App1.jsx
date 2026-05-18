import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(0);
   console.log('render')

  const handleClic = () => {
    setTime((prev) => prev + 1);
  };
  const myRef = useRef(time);

  useEffect(() => {
    console.log('changement dans useEffect');
    console.log(time,'apres changement');    
    myRef.current = time;
  }, [time]);
  
  return (
    <div>
      <button
        onClick={handleClic}
        className=" font-bold text-3xl bg-amber-500 rounded-xl p-3 cursor-pointer"
      >
        Cliquer
      </button>
      <p className=" font-bold text-2xl text-green-500">{myRef.current}</p>
      <p className=" text-3xl text-center mt-5">
        j'ai cliquer <span className="font-bold text-sky-600">{time}</span>
      </p>
    </div>
  );
}

export default App;
