
 function NavBar() {
   const Tab = ["Accueil", "Apropos", "Destination", "Contact"];
  return (
    <nav className="nav hidden bg-[#222] md:flex items-center justify-between text-white px-20 h-13 fixed w-full z-1000">
        <div className="logo font-bold text-2xl">Air <span className=" text-[#29d9d5]">Travel</span></div>
        <ul className="Nav__list flex items-center justify-between gap-6">
            {Tab.map((item) => (
          <li
            key={item}
            className="nav__item text-white-200 font-bold hover:text-white transition-colors cursor-pointer"
          >
            <a href={item}>{item}</a>
          </li>
        ))}
        </ul>
        <button className="nav__btn border-2 px-4 my-1 border-[#07dcc3] text-[#29d9d5] hover:bg-[#29d9d5] hover:text-white cursor-pointer">Reserver Maintenant</button>
    </nav>
  )
}

export default NavBar;