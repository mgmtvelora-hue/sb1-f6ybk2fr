import { Scissors, Sparkles, Palette, Waves, Droplet, Star } from 'lucide-react';

const services = [
  {
    icon: Scissors,
    title: 'Corte & Styling',
    description: 'Cortes de precisão e styling contemporâneo para todos os tipos e comprimentos de cabelo.',
  },
  {
    icon: Palette,
    title: 'Coloração',
    description: 'Desde madeixas subtis a transformações ousadas usando produtos de cor premium.',
  },
  {
    icon: Waves,
    title: 'Tratamentos Capilares',
    description: 'Tratamentos restauradores incluindo queratina, botox capilar e hidratação profunda.',
  },
  {
    icon: Sparkles,
    title: 'Noivas & Eventos Especiais',
    description: 'Penteados elegantes e styling para casamentos e ocasiões especiais.',
  },
  {
    icon: Droplet,
    title: 'Serviços de Estética',
    description: 'Tratamentos profissionais de cuidados de pele e melhorias de beleza.',
  },
  {
    icon: Star,
    title: 'Maquilhagem',
    description: 'Serviços de maquilhagem profissional para qualquer ocasião ou evento.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Nossos Serviços
          </h2>
          <div className="w-24 h-1 bg-rose-600 mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Descubra a nossa gama abrangente de serviços capilares e de beleza desenhados para realçar o seu melhor
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 duration-300"
              >
                <div className="bg-gradient-to-br from-rose-50 to-rose-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <Icon className="h-8 w-8 text-rose-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
