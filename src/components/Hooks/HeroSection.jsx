import img1 from "../../assets/img1.jpg";

function HeroSection() {
  const TabInputs = [
    { name: "pays", text: "Entrer un pays" },
    { name: "ville", text: "Entrer une ville" },
    { name: "region", text: "Entrer une region" },
  ];
  return (
    <section
      className={`HeroSection min-h-[110vh] bg-[linear-gradient(rgba(0,0,0,0.1),#333),url(${img1})] bg-cover bg-no-repeat bg-center flex items-center justify-center`}
    >
      <div className=" po text-center w-[calc(350px+30vw)]">
        <h2 className=" text-[clamp(30px,5vw,48px))] text-transparent">Nous suivre</h2>
        <h1 className=" text-white text-[clamp(40px,5vw,48px)] font-[600]">
          Voyagez en Securite
        </h1>
        <p className="text-white mt-1 text-[clamp(12px,2vw,16px)]">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam saepe
          itaque sed, delectus eaque obcaecati laudantium facere distinctio
          commodi maxime.
        </p>
        <button className="nav__btn border-2 px-4 py-1 border-[#29d9d5] text-[#29d9d5] hover:bg-[#29d9d5] hover:text-white cursor-pointer mt-2">
          Reserver Maintenant
        </button>
      </div>
      <div className="contact bg-[#1f1e1f] absolute  -bottom-25 text-white/65 text-[15px] w-full md:w-[70%] md:h-25  p-8 md:p-0">
        <form
          action=""
          className="contact-form md:flex items-center justify-between md:mx-4 md:py-5 grid grid-cols-2 gap-5"
        >
          {TabInputs.map((item,index) => (
            <div className="contact__input flex flex-col md:w-[20%]" key={index}>
              <label htmlFor={item.name}>{item.name}</label>
              <input
                type="text"
                placeholder={item.text}
                name={item.name}
                id={item.name}
                className="ps-3 border-1 border-[#29d9d5] py-1 md:mt-[3%]"
              />
            </div>
          ))}
          <button
            type="submit"
            className="btn border-1 border-sky-300 text-[#29d9d5] md:w-[20%] mt-5 py-1 hover:shadow-[0_0_10px_#29d9d5] cursor-pointer"
          >
            Voir
          </button>
        </form>
      </div>
    </section>
  );
}
export default HeroSection;
