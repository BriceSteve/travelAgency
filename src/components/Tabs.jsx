import { useState } from "react";
import { tabsData } from "./tabs.js";

export default function Tabs() {
  const [selectedTab, setSelectedTab] = useState(0); 
  //console.log(tabsData);
  console.log(selectedTab); 

  return (
    <div className="container-tab">
      <div className="container-button">
        {tabsData.map((obj, index) => (
          <button
            style={
              selectedTab === index ? { background: "#a0ab09" } : undefined
            }
            className="btn"
            key={index}
            onClick={() => setSelectedTab(index)}
          >
            {tabsData[index].tabTitle}
          </button>
        ))}
      </div>
      <div className="box-contain">
        <div className="box">{tabsData[selectedTab].txt}</div>
      </div>
    </div>
  );
}
