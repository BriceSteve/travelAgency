import { FaBars, FaTimes } from "react-icons/fa";

function NavBarRes({ toggle, handleToggle }) {
  const Tab = ["Accueil", "Apropos", "Destination", "Contact"];
  return (
    <nav className="nav md:hidden visible bg-[#222] flex items-center justify-between text-white px-10 h-13 fixed w-full z-2026">
      <div className="logo font-bold text-2xl">
        Air <span className=" text-[#29d9d5]">Travel</span>
      </div>
      <button
        className="toggle text-2xl font-bold cursor-pointer fixed right-13 md:hidden"
        onClick={handleToggle}
      >
        {toggle ? <FaBars color="cyan" size={33} /> : <FaTimes color="cyan" size={33}/>}
      </button>
      <ul
        className={`Nav__list flex items-center justify-between gap-6 flex-col fixed top-17 bg-[#222] right-3 w-36 p-5 transition-transform duration-[0.53s] ${toggle ? "scale-0 translate-y-[-300px]" : " translate-y-[100px]"}`}
      >
        {Tab.map((item) => (
          <li
            onClick={handleToggle}
            key={item}
            className="nav__item text-white-200 font-bold hover:text-white transition-colors cursor-pointer"
          >
            <a href={`#${item}`}>{item}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavBarRes;
