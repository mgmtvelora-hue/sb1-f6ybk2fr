import { Heart, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Bem-vindo ao Chic Studio
          </h2>
          <div className="w-24 h-1 bg-rose-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Chic Studio Interior"
              className="rounded-2xl shadow-2xl"
            />
          </div>

          <div className="space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              Localizado na bela cidade costeira de <strong>Cascais, Portugal</strong>, o Chic Studio é o seu destino para design capilar excecional e serviços de estética.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              A nossa missão é realçar a sua beleza natural através de trabalho especializado, atenção personalizada e as mais recentes técnicas em styling capilar e tratamentos estéticos. Acreditamos que cada cliente merece sentir-se confiante e radiante.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              O que nos distingue é o nosso compromisso com a excelência, a nossa atmosfera acolhedora e calorosa, e a nossa paixão por fazer com que se sinta e veja no seu melhor.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="bg-rose-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="h-8 w-8 text-rose-600" />
                </div>
                <p className="text-sm font-semibold text-slate-700">Atendimento Personalizado</p>
              </div>
              <div className="text-center">
                <div className="bg-rose-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="h-8 w-8 text-rose-600" />
                </div>
                <p className="text-sm font-semibold text-slate-700">Equipa Especializada</p>
              </div>
              <div className="text-center">
                <div className="bg-rose-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="h-8 w-8 text-rose-600" />
                </div>
                <p className="text-sm font-semibold text-slate-700">Confiança de Muitos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
