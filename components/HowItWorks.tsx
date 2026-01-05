
import React from 'react';

const steps = [
  {
    id: '01',
    title: 'Entra em contato',
    description: 'Chame nossa equipe pelo WhatsApp ou peça ajuda para a nossa IA Luisa.'
  },
  {
    id: '02',
    title: 'Envia documentos',
    description: 'Nós orientamos sobre o que é necessário e você envia tudo de forma digital.'
  },
  {
    id: '03',
    title: 'Despachante resolve',
    description: 'Cuidamos de toda a burocracia e entregamos seu documento pronto.'
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-[#003366] mb-16 uppercase tracking-tight">Como Funciona</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/4 left-0 w-full h-0.5 bg-gray-100 -z-10"></div>
          
          {steps.map((step, idx) => (
            <div key={idx} className="relative bg-white text-center group">
              <div className="inline-block px-4 py-2 bg-[#003366] text-[#FFF9C4] rounded-lg font-bold text-xl mb-6 group-hover:scale-110 transition-transform">
                {step.id}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
