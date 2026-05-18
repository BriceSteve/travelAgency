import gsap from "gsap";
import { useRef, useState } from "react";
function AnimatedCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slidesRef = useRef([]);
  const containerRef = useRef();
  const slides = [
    { id: 1, title: "Slide 1", color: "#ff6b6b" },
    { id: 2, title: "Slide 2", color: "#4ecdc4" },
    { id: 3, title: "Slide 3", color: "#45b7d1" },
    { id: 4, title: "Slide 4", color: "#96ceb4" },
  ];
  const goToSlide = (index) => {
    if (index === currentSlide) return;
    const currentElement = slidesRef.current[currentSlide];
    const nextElement = slidesRef.current[index];
    // Animation de sortie
    gsap.to(currentElement, {
      duration: 0.5,
      x: index > currentSlide ? -100 : 100,
      opacity: 0,
      ease: "power2.inOut",
    });
    // Animation d'entrée
    gsap.fromTo(
      nextElement,
      {
        x: index > currentSlide ? 100 : -100,
        opacity: 0,
      },
      {
        x: 0,
        opacity: 1,
        duration: 0.5,
        ease: "power2.inOut",
        delay: 0.1,
      }
    );
    setCurrentSlide(index);
  };
  const nextSlide = () => {
    const next = (currentSlide + 1) % slides.length;
    goToSlide(next);
  };
  const prevSlide = () => {
    const prev = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
    goToSlide(prev);
  };
  return (
    <div className="carousel" ref={containerRef}>
      <div className="slides-container">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            ref={(el) => (slidesRef.current[index] = el)}
            className={`slide ${index === currentSlide ? "active" : ""}`}
            style={{ backgroundColor: slide.color }}
          >
            <h2>{slide.title}</h2>
          </div>
        ))}
      </div>
      <button className="prev" onClick={prevSlide}>
        ❮
      </button>
      <button className="next" onClick={nextSlide}>
        ❯
      </button>
      <div className="indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? "active" : ""}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}
export default AnimatedCarousel;
