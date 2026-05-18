import bgFree from "./bgFree.jpg";
import steve1 from "./steve1.jpg";
import terre from "./terre.jpg";
import "./slider.css";
import { useEffect, useState } from "react";

export default function Slider() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const suivant = document.querySelector(".right");
    const precedent = document.querySelector(".left");
    const tabs = [...document.querySelectorAll("img")];

    const next = () => {
      tabs[count].classList.remove("active");
      setCount((prevCount) => (prevCount < tabs.length - 1 ? prevCount + 1 : 0));
    };

    const prev = () => {
      tabs[count].classList.remove("active");
      setCount((prevCount) => (prevCount > 0 ? prevCount - 1 : tabs.length - 1));
    };

    suivant.addEventListener("click", next);
    precedent.addEventListener("click", prev);
    tabs[count].classList.add("active");



    return () => {
      suivant.removeEventListener("click", next);
      precedent.removeEventListener("click", prev);
    };
  }, [count]);

 /* useEffect(() => {
    const tabs = [...document.querySelectorAll("img")];
    tabs[count].classList.add("active");
  }, [count]); */

  return (
    <div className="container">
      <div className="slider">
        <img src={bgFree} alt="" className="active" />
        <img src={steve1} alt=""  />
        <img src={terre} alt="" />
      </div>
      <div className="btn">
        <div className="btn-nav left">-</div>
        <div className="btn-nav right">+</div>
      </div>
    </div>
  );
}

// Le mauvais code
 /*import bgFree from "./bgFree.jpg";
import steve1 from "./steve1.jpg";
import terre from "./terre.jpg";
import "./slider.css";
import { useEffect, useState } from "react";

export default function Slider() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const suivant = document.querySelector(".right");
    const precedent = document.querySelector(".left");
    const tabs = [...document.querySelectorAll("img")];

    const next = () => {
      tabs[count].classList.remove("active");
      if (count < tabs.length - 1) {
        setCount(count + 1);
      } else {
        setCount(0);
      }

      tabs[count].classList.add("active");
      console.log(count);
    };
    suivant.addEventListener("click", next);
    return () => suivant.removeEventListener("click", next);
  }, [count]);

  return (
    <div className="container">
      <div className="slider">
        <img src={bgFree} alt="" className="active" />
        <img src={steve1} alt="" />
        <img src={terre} alt="" />
      </div>
      <div className="btn">
        <div className="btn-nav left">-</div>
        <div className="btn-nav right">+</div>
      </div>
    </div>
  );
} */
