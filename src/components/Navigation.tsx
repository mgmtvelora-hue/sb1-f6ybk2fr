import { useState, useEffect } from 'react';
import { Scissors, Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('home')}>
            <Scissors className={`h-8 w-8 ${isScrolled ? 'text-rose-600' : 'text-white'}`} />
            <span className={`text-2xl font-bold ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
              Chic Studio
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className={`transition-colors ${
                isScrolled ? 'text-slate-700 hover:text-rose-600' : 'text-white hover:text-rose-200'
              }`}
            >
              Sobre Nós
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className={`transition-colors ${
                isScrolled ? 'text-slate-700 hover:text-rose-600' : 'text-white hover:text-rose-200'
              }`}
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className={`transition-colors ${
                isScrolled ? 'text-slate-700 hover:text-rose-600' : 'text-white hover:text-rose-200'
              }`}
            >
              Galeria
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-rose-600 text-white px-6 py-2 rounded-full hover:bg-rose-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Marcar Agora
            </button>
          </div>

          <button
            className={`md:hidden ${isScrolled ? 'text-slate-900' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left py-2 text-slate-700 hover:text-rose-600"
            >
              Sobre Nós
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="block w-full text-left py-2 text-slate-700 hover:text-rose-600"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="block w-full text-left py-2 text-slate-700 hover:text-rose-600"
            >
              Galeria
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left py-2 bg-rose-600 text-white px-4 rounded-full hover:bg-rose-700 mt-2"
            >
              Marcar Agora
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
