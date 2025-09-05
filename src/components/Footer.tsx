import React from 'react';
import { Heart, Instagram, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="footer" className="bg-deep-red text-white">
      {/* Main Footer */}
      <div className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {/* Wedding Info */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-6">
                <Heart className="h-8 w-8 text-primary-yellow" />
                <span className="font-script text-3xl font-bold">Joyce & Clara</span>
              </div>
              <p className="text-white/80 leading-relaxed mb-6">
                We're so grateful for your love and support as we begin this new chapter together. 
                Thank you for being part of our special day.
              </p>
              <div className="font-script text-xl text-primary-yellow">
                October 15, 2024 • Bali, Indonesia
              </div>
            </div>

            {/* Contact Information */}
            <div className="text-center">
              <h3 className="font-serif text-2xl font-semibold mb-6">Contact Us</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-3">
                  <Phone className="h-5 w-5 text-primary-yellow" />
                  <span className="text-white/90">+62 812-3456-7890</span>
                </div>
                <div className="flex items-center justify-center space-x-3">
                  <Mail className="h-5 w-5 text-primary-yellow" />
                  <span className="text-white/90">wedding@joyceandclara.com</span>
                </div>
                <div className="flex items-center justify-center space-x-3">
                  <MapPin className="h-5 w-5 text-primary-yellow" />
                  <span className="text-white/90">Ayana Resort, Bali</span>
                </div>
              </div>
            </div>

            {/* Social & Additional Info */}
            <div className="text-center md:text-right">
              <h3 className="font-serif text-2xl font-semibold mb-6">Follow Our Journey</h3>
              
              {/* Social Links */}
              <div className="flex justify-center md:justify-end space-x-4 mb-8">
                <a
                  href="https://instagram.com/joyceandclara"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-primary-yellow text-deep-red rounded-full flex items-center justify-center hover:bg-yellow-300 transition-colors"
                >
                  <Instagram className="h-6 w-6" />
                </a>
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-primary-yellow text-deep-red rounded-full flex items-center justify-center hover:bg-yellow-300 transition-colors"
                >
                  <Phone className="h-6 w-6" />
                </a>
              </div>

              {/* Additional Info */}
              <div className="space-y-3 text-white/80">
                <p className="font-semibold">Wedding Hashtag</p>
                <p className="text-primary-yellow font-script text-lg">#JoyceAndClaraForever</p>
                
                <p className="font-semibold mt-6">Gift Registry</p>
                <p className="text-sm">
                  Your presence is our present, but if you wish to honor us with a gift,
                  <br />please contact us for registry details.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/60 text-sm">
              © 2024 Joyce & Clara Wedding. Made with love.
            </p>
            <p className="text-white/60 text-sm">
              Website designed for our special day.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;