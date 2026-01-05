
import React from 'react';
import Hero from './components/Hero';
import MainServices from './components/MainServices';
import DetailedServices from './components/DetailedServices';
import Benefits from './components/Benefits';
import HowItWorks from './components/HowItWorks';
import TrustProof from './components/TrustProof';
import IntermediateCTA from './components/IntermediateCTA';
import FinalCTA from './components/FinalCTA';
import AIAssistant from './components/AIAssistant';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO */}
      <Hero />
      
      {/* 2. Serviços principais (cards) */}
      <MainServices />
      
      {/* 3. Área completa de serviços (accordion) */}
      <DetailedServices />
      
      {/* 4. Benefícios */}
      <Benefits />
      
      {/* 5. Como funciona */}
      <HowItWorks />
      
      {/* 6. Prova de confiança */}
      <TrustProof />
      
      {/* 7. CTA intermediário */}
      <IntermediateCTA />
      
      {/* 8. CTA final */}
      <FinalCTA />
      
      {/* 9. Assistente de IA flutuante */}
      <AIAssistant />
      
      {/* 10. Rodapé */}
      <Footer />
    </div>
  );
};

export default App;
