
import React, { useState } from 'react';

const detailedServices = [
  {
    category: 'Veículos Novos e Usados',
    items: [
      'Primeiro Emplacamento',
      'Transferência de Propriedade',
      'Transferência de Município ou Estado',
      'Alteração de Dados cadastrais',
      '2ª Via de CRLV/CRV'
    ]
  },
  {
    category: 'Regularizações e Taxas',
    items: [
      'Licenciamento Anual Antecipado',
      'Pagamento de IPVA e DPVAT',
      'Parcelamento de Multas',
      'Liberação de Veículos Apreendidos',
      'Regularização de Motor'
    ]
  },
  {
    category: 'Documentação do Condutor',
    items: [
      'Renovação de CNH',
      'CNH Definitiva',
      '2ª Via de CNH',
      'PID (Permissão Internacional para Dirigir)',
      'Mudança ou Adição de Categoria'
    ]
  },
  {
    category: 'Serviços Especiais',
    items: [
      'Placa Mercosul',
      'Isenção de IPI/ICMS para PCD',
      'Recurso de Multas de Trânsito',
      'Cópia de Prontuário',
      'Certidão de Veículos'
    ]
  }
];

const DetailedServices: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-16 px-6 bg-gray-50 border-t border-gray-100">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-[#003366] mb-8 uppercase tracking-tight">Nossos Serviços</h2>
        
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="group flex items-center justify-between w-full max-w-md mx-auto p-6 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
        >
          <span className="text-lg font-semibold text-gray-700">Ver lista completa de serviços</span>
          <svg 
            className={`w-6 h-6 text-[#003366] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <div className={`mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
          {detailedServices.map((cat, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm text-left border border-gray-100">
              <h3 className="text-[#003366] font-bold text-xl mb-4 pb-2 border-b border-gray-100">
                {cat.category}
              </h3>
              <ul className="space-y-3">
                {cat.items.map((item, i) => (
                  <li key={i} className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DetailedServices;
