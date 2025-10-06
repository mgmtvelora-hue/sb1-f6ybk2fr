import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';

export default function Contact() {
  const handleBooking = () => {
    window.open('https://wa.me/351918228412?text=Olá%2C%20gostaria%20de%20marcar%20uma%20consulta', '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Entre em Contacto
          </h2>
          <div className="w-24 h-1 bg-rose-600 mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Pronto para a sua transformação? Contacte-nos para marcar a sua consulta
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="bg-rose-100 rounded-full p-3 flex-shrink-0">
                <MapPin className="h-6 w-6 text-rose-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Localização</h3>
                <p className="text-slate-600">
                  R. Cmte. Joaquim Teotónio Segurado<br />
                  2750-779 Cascais
                </p>
                <a
                  href="https://maps.app.goo.gl/ZEoCJYrTv21M1a8R6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rose-600 hover:text-rose-700 font-semibold mt-2 inline-block"
                >
                  Ver no Google Maps →
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-rose-100 rounded-full p-3 flex-shrink-0">
                <Phone className="h-6 w-6 text-rose-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Telefone / WhatsApp</h3>
                <a
                  href="tel:+351918228412"
                  className="text-slate-600 hover:text-rose-600 transition-colors"
                >
                  +351 918 228 412
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-rose-100 rounded-full p-3 flex-shrink-0">
                <Clock className="h-6 w-6 text-rose-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Horário de Funcionamento</h3>
                <div className="text-slate-600 space-y-1">
                  <p>Segunda - Sábado: 9:00 - 19:00</p>
                  <p>Domingo: Fechado</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Siga-nos</h3>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="bg-rose-100 rounded-full p-3 hover:bg-rose-600 hover:text-white transition-colors"
                >
                  <Instagram className="h-6 w-6" />
                </a>
                <a
                  href="#"
                  className="bg-rose-100 rounded-full p-3 hover:bg-rose-600 hover:text-white transition-colors"
                >
                  <Facebook className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Marque a Sua Consulta</h3>
            <p className="text-slate-600 mb-8">
              Clique no botão abaixo para marcar a sua consulta via WhatsApp. Responderemos prontamente para confirmar a sua marcação.
            </p>
            <button
              onClick={handleBooking}
              className="w-full bg-rose-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-rose-700 transition-all transform hover:scale-105 shadow-lg"
            >
              Marcar Agora via WhatsApp
            </button>

            <div className="mt-8 pt-8 border-t border-slate-200">
              <p className="text-sm text-slate-500 text-center">
                Prefere ligar? Contacte-nos diretamente para<br />
                <a href="tel:+351918228412" className="text-rose-600 font-semibold">
                  +351 918 228 412
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-2xl overflow-hidden shadow-xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3111.945812475925!2d-9.423664923498385!3d38.72551867176726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1ec87fa7c04ddf%3A0xfbe0e45c3e40b9d8!2sR.%20Cmte.%20Joaquim%20Teot%C3%B3nio%20Segurado%2C%202750-779%20Cascais!5e0!3m2!1spt-PT!2spt!4v1704915638000!5m2!1spt-PT!2spt"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
