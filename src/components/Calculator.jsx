import { useState } from "react";
import "./calculator.css";
import { tab } from "./tabCalc";

export default function Calculator() {
  const [finalValue, setFinalValue] = useState("");
  console.log(finalValue, "render");

  function handleClick(e) {
    let vari = e.target.innerHTML;
    setFinalValue((prevValue) => {
      if (vari == "=") {
        try {
          return eval(prevValue);
        } catch (error) {
          console.log(error);
          
          return "Error";
        }
      }
      return vari == "Clear" ? "" : prevValue + vari;
    });

    /*  setFinalValue((prevValue) =>
      vari == "=" ? eval(prevValue) : vari == "Clear" ? "" : prevValue + vari
    ); */
  }

  return (
    <div className="calculator">
      <div className="buttons">
        <h2 id="value">{finalValue}</h2>
        {tab.map((item) => (
          <span onClick={handleClick} key={item}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
