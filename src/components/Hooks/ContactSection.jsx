
const ContactSection = () => {
  return (
    <section id="contact" className="px-[10%] mb-12 min-h-[90vh]">
      <h1 className="title capitalize font-bold text-[#29d9d5] relative ml-[15px] text-lg mb-[70px] mt-[70px] before:absolute before:left-[-15px] before:top-0 before:content-[''] before:h-full before:bg-white before:w-[5px]">
        Contact
      </h1>
      
      <form className="bg-white m-auto flex flex-col p-5">
        <div className="flex justify-between items-center mb-5 max-[750px]:flex-col max-[750px]:gap-4">
          {/* Left Column */}
          <div className="flex flex-col w-[49%] max-[750px]:w-full">
            <label className="text-sm py-2.5 font-semibold">Nom Complet</label>
            <input 
              type="text" 
              className="p-2 outline-none border border-gray-400 focus:border-[#29d9d5]"
            />
            
            <label className="text-sm py-2.5 font-semibold">Objet</label>
            <input 
              type="text" 
              className="p-2 outline-none border border-gray-400 focus:border-[#29d9d5]"
            />
            
            <label className="text-sm py-2.5 font-semibold">Email</label>
            <input 
              type="text" 
              className="p-2 outline-none border border-gray-400 focus:border-[#29d9d5]"
            />
            
            <label className="text-sm py-2.5 font-semibold">Message</label>
            <textarea 
              rows="10"
              className="h-[150px] resize-none outline-none w-full p-2.5 focus:border-[#29d9d5] border border-gray-400"
            ></textarea>
          </div>
          
          {/* Right Column */}
          <div className="flex flex-col w-[49%] max-[750px]:w-full">
            <label className="text-sm py-2.5 font-semibold">Numéro</label>
            <input 
              type="text" 
              className="p-2 outline-none border border-gray-400 focus:border-[#29d9d5]"
            />
            
            <label className="text-sm py-2.5 font-semibold">Date</label>
            <input 
              type="text" 
              className="p-2 outline-none border border-gray-400 focus:border-[#29d9d5]"
            />
            
            <label className="text-sm py-2.5 font-semibold">Autres Details</label>
            <input 
              type="text" 
              className="p-2 outline-none border border-gray-400 focus:border-[#29d9d5]"
            />
            
            <label className="text-sm py-2.5 font-semibold">Adresse</label>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937595!2d2.292292615509614!3d48.85837007928746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sTour%20Eiffel!5e0!3m2!1sfr!2sfr!4v1647531560805!5m2!1sfr!2sfr"
              className="h-[150px] w-full border-0"
              allowFullScreen
              loading="lazy"
              title="Carte de localisation"
            ></iframe>
          </div>
        </div>
        
        <button 
          type="submit"
          className="w-fit px-10 py-2 bg-[#111] border border-[#111] text-white cursor-pointer transition-all duration-500 hover:tracking-[1px]"
        >
          Envoyer
        </button>
      </form>
    </section>
  );
};

export default ContactSection;