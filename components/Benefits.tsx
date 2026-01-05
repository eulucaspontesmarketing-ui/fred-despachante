
import React from 'react';

const benefits = [
  {
    title: 'Evite Filas',
    description: 'Resolvemos tudo nos órgãos competentes sem que você precise sair de casa.',
    icon: '⏳'
  },
  {
    title: 'Economia de Tempo',
    description: 'Processos otimizados para garantir a máxima agilidade na sua documentação.',
    icon: '⚡'
  },
  {
    title: 'Processo Legal',
    description: 'Total conformidade com as leis de trânsito e órgãos reguladores.',
    icon: '⚖️'
  },
  {
    title: 'Atendimento Especializado',
    description: 'Profissionais experientes prontos para tirar todas as suas dúvidas.',
    icon: '🤝'
  }
];

const Benefits: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-[#003366] text-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 uppercase tracking-widest">
          Por que nos escolher?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="text-5xl mb-6 bg-white/10 w-20 h-20 flex items-center justify-center rounded-full">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
              <p className="text-blue-100 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
