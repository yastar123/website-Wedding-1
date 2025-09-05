import React from 'react';
import { Calendar, MapPin, Heart } from 'lucide-react';

const Hero = () => {
  const scrollToRSVP = () => {
    const element = document.getElementById('rsvp');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-deep-red/60 via-orange-red/40 to-olive-green/60" />
      
      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <div className="animate-fade-up">
          <Heart className="h-12 w-12 mx-auto mb-6 text-primary-yellow animate-float" />
          
          <h1 className="font-script text-6xl md:text-8xl lg:text-9xl font-bold mb-4">
            Joyce <span className="text-primary-yellow">&</span> Clara
          </h1>
          
          <div className="h-1 w-24 bg-primary-yellow mx-auto mb-8"></div>
          
          <p className="text-xl md:text-2xl font-light mb-8 tracking-wide">
            We're getting married!
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-12 mb-12">
            <div className="flex items-center space-x-3">
              <Calendar className="h-6 w-6 text-primary-yellow" />
              <span className="text-lg">October 15, 2024</span>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="h-6 w-6 text-primary-yellow" />
              <span className="text-lg">Bali, Indonesia</span>
            </div>
          </div>
          
          <button 
            onClick={scrollToRSVP}
            className="bg-primary-yellow text-deep-red px-8 py-4 rounded-full font-semibold text-lg hover:bg-yellow-300 transition-all duration-300 hover:scale-105 shadow-lg"
          >
            RSVP Now
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;