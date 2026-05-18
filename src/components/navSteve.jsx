import { useState } from "react";

export default function NavSteve() {
  const [toggle, setToggle] = useState("stevo");
  const handleTo = () => {
    toggle === "stevo" ? setToggle("stevo active") : setToggle("stevo");
  };
  const [toggle1, setToggle1] = useState("false");
  const handleTo1 = () => {
    setToggle1(!toggle1);
  };

  return (
    <header>
      <div className="logo">LOGO</div>
      <div onClick={handleTo1} id="button"></div>{" "}
      {/* Avant c'etait onClick = {handleTo}*/}
      <ul className={toggle1 ? "stevo active" : "stevo"}>
        {" "}
        {/* className = {toggle} */}
        <li>
          <a href="#">Accueil</a>
        </li>
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#">A Propos</a>
        </li>
        <li>
          <a href="#">Services</a>
        </li>
        <li>
          <a href="#">Contact</a>
        </li>
      </ul>
    </header>
  );
}
