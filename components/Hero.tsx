
import React from 'react';

const Hero: React.FC = () => {
  const WHATSAPP_LINK = "https://wa.me/559296134592?text=Ol%C3%A1%2C%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es";

  const handleAction = () => {
    window.open(WHATSAPP_LINK, '_blank');
  };

  const WhatsAppIcon = () => (
    <svg className="w-6 h-6 mr-2 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.628 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );

  return (
    <section className="relative w-full overflow-hidden bg-[#003366]">
      {/* Desktop View */}
      <div className="hidden md:block relative w-full">
        <img 
          src="https://i.postimg.cc/pV41Brsk/Chat_GPT_Image_5_de_jan_de_2026_15_10_46.png" 
          alt="Fred Geissler Despachante Hero" 
          className="w-full h-auto object-contain mx-auto"
        />
        <button 
          onClick={handleAction}
          className="absolute transform -translate-x-1/2 left-[50%] bottom-[12%] lg:bottom-[15%] px-10 py-4 lg:px-14 lg:py-5 bg-white text-[#003366] font-bold text-xl lg:text-2xl rounded-full shadow-2xl hover:scale-105 transition-all duration-300 uppercase tracking-wider flex items-center justify-center whitespace-nowrap border-none outline-none focus:outline-none"
        >
          <WhatsAppIcon />
          <span>FALE COM A GENTE</span>
        </button>
      </div>

      {/* Mobile View */}
      <div className="md:hidden relative w-full">
        <img 
          src="https://i.postimg.cc/k40SH06d/Chat-GPT-Image-5-de-jan_de_2026_15_44_55.png" 
          alt="Fred Geissler Despachante Hero Mobile" 
          className="w-full h-auto object-contain mx-auto"
        />
        <button 
          onClick={handleAction}
          className="absolute transform -translate-x-1/2 left-[50%] bottom-[8%] px-6 py-3 bg-white text-[#003366] font-bold text-lg rounded-full shadow-xl active:scale-95 transition-all duration-300 uppercase tracking-wide flex items-center justify-center whitespace-nowrap border-none outline-none focus:outline-none"
        >
          <WhatsAppIcon />
          <span>FALE COM A GENTE</span>
        </button>
      </div>
    </section>
  );
};

export default Hero;
