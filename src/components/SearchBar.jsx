import { useState } from "react";
import "../App.css";

function SearchBar() {
  const data = [
    "Chocolat",
    "Chien",
    "Cafe",
    "Cafeine",
    "Lapin",
    "Chauve-Souris",
    "Souris",
    "rat",
  ];

  const [value, setValue] = useState("");
  const handleChange = (e) => {
    setValue(e.target.value);
  };
  const handleClick = () => {
     value === ""? 0 : console.log(value);
  };

  return (
    <div className="searchBar">
      <div className="inputSearch">
        <input type="text" value={value} onChange={handleChange} />
        <button onClick={handleClick}>
          <span>Search</span>
        </button>
      </div>
      <ul className="ul">
        {value &&
          data
            .filter((item) => item.includes(value))
            .map((item, i) => (
              <li onClick={() => setValue(item)} key={i}>
                {item}
              </li>
            ))}
      </ul>
    </div>
  );
}

export default SearchBar;
