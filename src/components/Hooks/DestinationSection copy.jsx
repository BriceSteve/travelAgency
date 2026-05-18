import img1 from "../../../images/los-angeles.jpg";
import img2 from "../../../images/Miami.jpg";
import img3 from "../../../images/moscou.jpg";
import img4 from "../../../images/paris.jpg";
import img5 from "../../../images/rome.jpg";
import img6 from "../../../images/tokio.jpg";

let tabImages = [
  { nom: "los-angeles", img: img1 },
  { nom: "Miami", img: img2 },
  { nom: "moscou", img: img3 },
  { nom: "paris", img: img4 },
  { nom: "rome", img: img5 },
  { nom: "tokyo", img: img6 },
];
console.log(tabImages);

export default function DestinationSection() {
  return (
    <section className=" h-screen flex justify-center relative mt-30">
       <h1 className=" text-sky-400 bg-amber-300">salut</h1>
       <div className="destination absolute text-[#29d9d5] text-xl font-bold top-0">
           Destination populaires
          </div>
      <div className="container-destination  w-[calc(72%+63px)] max-w-[1000px]">
        {tabImages.map((item, index) => (
          <div className="div-img h-75 relative overflow-hidden " key={index}>
            <img
              src={item.img}
              className="size-full object-cover overflow-hidden"
            />
            <div className="img-text bg-slate-50 flex justify-center items-center gap-3 flex-col text-center size-full absolute top-0 right-[-100%]">
              <h4 className="font-bold text-2xl capitalize">{item.nom}</h4>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Laudantium earum temporibus distinctio.
              </p>
              <button
                type="submit"
                className="btn border-1 border-sky-300 text-[#29d9d5] px-1 py-2  hover:shadow-[0_0_10px_#29d9d5] cursor-pointer w-24"
              >
                Lire Plus
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
