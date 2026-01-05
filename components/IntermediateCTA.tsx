
import React from 'react';

const IntermediateCTA: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-white overflow-hidden relative">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
          Não perca tempo em filas do DETRAN. 
          <br className="hidden md:block" /> Deixe que nossos especialistas resolvam para você.
        </h2>
        <p className="text-gray-600 mb-8 text-lg">
          Qualidade e transparência em cada etapa do seu processo documental.
        </p>
        <div className="w-24 h-1 bg-[#003366] mx-auto rounded-full"></div>
      </div>
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-blue-50 rounded-full -z-0"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-48 h-48 bg-gray-50 rounded-full -z-0"></div>
    </section>
  );
};

export default IntermediateCTA;
