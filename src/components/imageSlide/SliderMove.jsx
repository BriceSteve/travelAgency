import "./sliderMove.css";
import tabImage from "./imageTab";
import { useEffect, useRef, useState } from "react";

export default function SliderMove() {
  const [count, setCount] = useState(0);
  const myRef = useRef(null);

  function move() {
    setCount((prevCount) => (prevCount == 3 ? 0 : prevCount + 1));
  }
  function back() {
    setCount((prevCount) => (prevCount == 0 ? 3 : prevCount - 1));
  }
  /*useEffect(() => {
    console.log(myRef.current);
    myRef.current.style.transform = `translateX(${count * -400}px)`;
  }, []);*/
  return (
    <>
      <div className="container">
        <div
          ref={myRef}
          className="carousel-img"
          style={{ transform: `translate(${count * -400}px)` }}
        >
          {tabImage.map((img, index) => (
            <div key={index} className="img-container">
              <img src={img} alt={`image${index}`} />
            </div>
          ))}
        </div>
      </div>
      <button onClick={back} className="btn btn-prev">
        -
      </button>
      <button onClick={move} className="btn btn-next">
        +
      </button>
    </>
  );
}
