
import React from 'react';

const Footer: React.FC = () => {
  const WHATSAPP_LINK = "https://wa.me/559296134592?text=Ol%C3%A1%2C%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es";

  return (
    <footer className="py-12 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-bold text-[#003366]">Fred Geissler Despachante</h3>
          <p className="text-gray-500 mt-2 text-sm">Profissionalismo, agilidade e segurança documental em Manaus.</p>
        </div>
        
        <div className="text-center md:text-right">
          <p className="text-gray-800 font-bold">Manaus / Amazonas</p>
          <p className="text-gray-500 text-sm mt-1">Atendimento Especializado</p>
          <a 
            href={WHATSAPP_LINK}
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block mt-4 text-[#003366] font-bold hover:text-[#004b93] transition-colors"
          >
            WhatsApp: (92) 9613-4592
          </a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-gray-50 text-center text-gray-400 text-xs">
        <p>&copy; {new Date().getFullYear()} Fred Geissler Despachante Documentalista. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
