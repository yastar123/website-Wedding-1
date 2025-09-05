import React from 'react';
import { Calendar, Clock, MapPin, Utensils, Music, Camera } from 'lucide-react';
import OurStory from "./OurStory";


const WeddingDetails = () => {
  const ceremonyDetails = {
    title: "Wedding Ceremony",
    date: "October 15, 2024",
    time: "4:00 PM",
    venue: "Ayana Resort Chapel",
    address: "Jl. Karang Mas Sejahtera, Bali 80364",
    description: "Join us for our intimate ceremony overlooking the beautiful cliffs of Uluwatu."
  };

  const receptionDetails = {
    title: "Wedding Reception",
    date: "October 15, 2024", 
    time: "6:30 PM",
    venue: "Ayana Resort Ballroom",
    address: "Jl. Karang Mas Sejahtera, Bali 80364",
    description: "Dinner, dancing, and celebration under the stars with ocean views."
  };

  const additionalInfo = [
    {
      icon: <Utensils className="h-6 w-6" />,
      title: "Dress Code",
      description: "Semi-formal / Cocktail attire. Light colors encouraged for the tropical setting."
    },
    {
      icon: <Music className="h-6 w-6" />,
      title: "Music & Dancing",
      description: "Live acoustic music during ceremony, DJ and dancing at reception."
    },
    {
      icon: <Camera className="h-6 w-6" />,
      title: "Photography",
      description: "Professional photographer will capture our special day. Feel free to take photos!"
    }
  ];

  return (
    <section id="wedding-details" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-deep-red mb-6">
            Wedding Details
          </h2>
          <div className="h-1 w-24 bg-primary-yellow mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            All the important information you need to celebrate with us on our special day.
          </p>
        </div>

        {/* Main Event Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Ceremony Card */}
          <div className="bg-gradient-to-br from-olive-green/5 to-primary-yellow/5 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-olive-green rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-serif text-2xl text-deep-red mb-2">{ceremonyDetails.title}</h3>
              <p className="text-gray-600">{ceremonyDetails.description}</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-olive-green" />
                <span className="text-gray-700">{ceremonyDetails.date}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-olive-green" />
                <span className="text-gray-700">{ceremonyDetails.time}</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-olive-green mt-1" />
                <div>
                  <div className="text-gray-700 font-medium">{ceremonyDetails.venue}</div>
                  <div className="text-gray-600 text-sm">{ceremonyDetails.address}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Reception Card */}
          <div className="bg-gradient-to-br from-orange-red/5 to-primary-yellow/5 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-orange-red rounded-full flex items-center justify-center mx-auto mb-4">
                <Utensils className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-serif text-2xl text-deep-red mb-2">{receptionDetails.title}</h3>
              <p className="text-gray-600">{receptionDetails.description}</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-orange-red" />
                <span className="text-gray-700">{receptionDetails.date}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-orange-red" />
                <span className="text-gray-700">{receptionDetails.time}</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-orange-red mt-1" />
                <div>
                  <div className="text-gray-700 font-medium">{receptionDetails.venue}</div>
                  <div className="text-gray-600 text-sm">{receptionDetails.address}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="grid md:grid-cols-3 gap-8">
          {additionalInfo.map((info, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-primary-yellow/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary-yellow">
                {info.icon}
              </div>
              <h4 className="font-semibold text-deep-red mb-3">{info.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{info.description}</p>
            </div>
          ))}
        </div>

        {/* Map Section */}
        <div className="mt-16 bg-gradient-to-r from-deep-red/5 to-olive-green/5 p-8 rounded-2xl">
          <div className="text-center mb-8">
            <h3 className="font-serif text-2xl text-deep-red mb-3">Getting There</h3>
            <p className="text-gray-600">Ayana Resort is located in the stunning Uluwatu area of Bali</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-olive-green mx-auto mb-3" />
                <p className="text-gray-600 font-medium">Interactive Map</p>
                <p className="text-sm text-gray-500">Ayana Resort, Uluwatu, Bali</p>
                <button className="mt-4 px-6 py-2 bg-olive-green text-white rounded-full hover:bg-olive-green/90 transition-colors">
                  View on Google Maps
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;