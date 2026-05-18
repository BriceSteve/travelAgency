import { useState } from "react";
import "./App.css"
import NavBarRes from "./components/Hooks/NavBarRes";
import NavBar from "./components/Hooks/NavBar";
import HeroSection from "./components/Hooks/HeroSection";
import SectionPropos from "./components/Hooks/SectionPropos";
import DestinationSection from "./components/Hooks/DestinationSection";
import ContactSection from "./components/Hooks/ContactSection";
import Footer from "./components/Hooks/Footer";
 function App() {
  
  const [toggle, setToggle] = useState(true);
  const handleToggle = () => {
  console.log('render');
  setToggle(!toggle);
};
  
  return (
    <div>
      <NavBarRes toggle = {toggle} handleToggle={handleToggle}/>
      <NavBar toggle={toggle} handleToggle={handleToggle}/>
      <HeroSection/>
      <SectionPropos/>
      <DestinationSection/>
      <ContactSection/>
      <Footer/>
    </div>
  )
}
export default App;