import { Check } from 'lucide-react';

const differentials = [
  {
    title: 'Produtos Premium',
    description: 'Usamos apenas os melhores produtos de nível profissional das principais marcas internacionais.',
  },
  {
    title: 'Profissionais Experientes',
    description: 'A nossa equipa é composta por estilistas altamente treinados com anos de experiência e formação contínua.',
  },
  {
    title: 'Consulta Personalizada',
    description: 'Cada serviço começa com uma consulta detalhada para entender as suas necessidades e desejos únicos.',
  },
  {
    title: 'Ambiente Relaxante',
    description: 'Desfrute de um ambiente sereno e luxuoso desenhado para o seu conforto e relaxamento.',
  },
  {
    title: 'Localização Privilegiada',
    description: 'Convenientemente localizado em Cascais, facilmente acessível com instalações modernas.',
  },
  {
    title: 'Horários Flexíveis',
    description: 'Oferecemos horários de marcação flexíveis para acomodar o seu estilo de vida ocupado.',
  },
];

export default function Differentials() {
  return (
    <section className="py-20 bg-gradient-to-br from-rose-600 to-rose-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Porquê Escolher o Chic Studio
          </h2>
          <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-lg text-rose-100 max-w-2xl mx-auto">
            Experimente a diferença que nos distingue dos restantes
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentials.map((item, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-white rounded-full p-1 flex-shrink-0 mt-1">
                  <Check className="h-5 w-5 text-rose-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-rose-100 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
