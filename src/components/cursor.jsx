import { useState, useEffect } from "react";
import "./cursor.css";


export default function Cursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
     
  const updateCursorPosition = (e) => {
    setPosition({ x: e.clientX, y: e.clientY });
  };
  useEffect(() => {
    
    window.addEventListener("mousemove", updateCursorPosition);

    return () => {
      window.removeEventListener("mousemove", updateCursorPosition);
    };
  }, []);
  //Detecter si la souris survole un element interactif
  useEffect(() => {
    const handleHover = () => {
      setIsHovering(true);
    };
    const handleLeave = () => {
      setIsHovering(false);
    };
    const interactiveElements = document.querySelectorAll(
      "a, button, input, textarea, .hover-effect"
    );
    interactiveElements.forEach((element) => {
      element.addEventListener("mouseenter", handleHover);
      element.addEventListener("mouseleave", handleLeave);
    });
    return () => {
      interactiveElements.forEach((element) => {
        element.removeEventListener("mouseenter", handleHover);
        element.removeEventListener("mouseleave", handleLeave);
      });
    };
  }, []);

  return (
    <div
      className={`custom-cursor ${isHovering ? "hovering" : ""}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    ></div>
  );
}
