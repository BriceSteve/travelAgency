import img from "../../assets/img2.jpg";
function SectionPropos() {
  return (
    <section className=" flex items-center justify-center min-h-[520px] md:mt-[calc(3%+7px)]">
      <div className="propos-content flex gap-3 p-12 items-center justify-center">
        <div className="container-img w-[37%]  h-[250px] border-sky-100 border-2 relative">
          <div className="propos absolute text-[#29d9d5] text-xl font-bold">
            {" "}
            A Propos
          </div>
          <img
            src={img}
            alt=""
            className="shadow-sky-400 size-full object-cover"
          />
        </div>
        <div className="right w-[47%] flex flex-col gap-4 pt-[calc(2%+7px)] h-[260px]">
          <h3 className="text-white text-2xl font-bold">
            Nous voyageons pour chercher d'autres états, d'autres vies,
            d'autres, âmes.
          </h3>
          <p className="text-white/67 text-[13px]">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quaerat ab
            eius expedita vel similique ad minus quia fuga blanditiis
            consequatur!{" "}
          </p>
          <button
            type="submit"
            className="btn border-1 border-sky-300 text-[#29d9d5] p-1  hover:shadow-[0_0_10px_#29d9d5] cursor-pointer w-24 font-bold"
          >
            Lire Plus
          </button>
        </div>
      </div>
    </section>
  );
}

export default SectionPropos;
