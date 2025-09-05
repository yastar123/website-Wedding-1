import React, { useEffect, useRef } from 'react';
import { Heart, Star } from 'lucide-react';

const OurStory = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const timelineEvents = [
    {
      year: "2019",
      title: "First Meeting",
      description: "We met at a coffee shop in Jakarta through mutual friends. What started as a casual introduction turned into hours of conversation.",
      icon: <Heart className="h-6 w-6" />
    },
    {
      year: "2021",
      title: "First Date",
      description: "Our first official date was a sunset walk along Ancol Beach, followed by dinner at our now-favorite restaurant.",
      icon: <Star className="h-6 w-6" />
    },
    {
      year: "2023",
      title: "The Proposal",
      description: "During a weekend getaway to Yogyakarta, Joyce proposed at sunrise at Borobudur Temple. Clara said yes through happy tears!",
      icon: <Heart className="h-6 w-6" />
    },
    {
      year: "2024",
      title: "Our Wedding",
      description: "We're excited to celebrate our love with family and friends in beautiful Bali, creating memories that will last a lifetime.",
      icon: <Star className="h-6 w-6" />
    }
  ];

  return (
    <section ref={sectionRef} id="our-story" className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 fade-on-scroll">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-deep-red mb-6">
            Our Love Story
          </h2>
          <div className="h-1 w-24 bg-primary-yellow mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Every love story is beautiful, but ours is our favorite. From strangers to best friends to soulmates, 
            here's how our journey began and led us to this magical moment.
          </p>
        </div>

        {/* Main Story */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          {/* Image */}
          <div className="fade-on-scroll">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"
                alt="Joyce and Clara"
                className="rounded-2xl shadow-2xl w-full h-96 lg:h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary-yellow rounded-full flex items-center justify-center shadow-lg">
                <Heart className="h-8 w-8 text-deep-red" />
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="fade-on-scroll">
            <h3 className="font-serif text-3xl md:text-4xl text-deep-red mb-6">
              How We Met
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our story began on a rainy Tuesday afternoon in Jakarta. What was supposed to be a quick coffee 
              introduction turned into a four-hour conversation about everything from travel dreams to favorite books. 
              We both knew something special was happening.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Over the years, we've traveled together, supported each other's dreams, and built a life filled with 
              laughter, adventure, and unconditional love. Joyce's optimism perfectly complements Clara's thoughtfulness, 
              creating a partnership that grows stronger with each passing day.
            </p>
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 bg-olive-green/10 rounded-full flex items-center justify-center">
                <Heart className="h-6 w-6 text-olive-green" />
              </div>
              <p className="text-olive-green font-medium">
                Five years of friendship, two years of dating, and a lifetime of love ahead.
              </p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="fade-on-scroll">
          <h3 className="font-serif text-3xl md:text-4xl text-center text-deep-red mb-12">
            Our Journey Together
          </h3>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary-yellow"></div>
            
            <div className="space-y-12 md:space-y-16">
              {timelineEvents.map((event, index) => (
                <div key={event.year} className={`flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}>
                  {/* Content */}
                  <div className={`w-full md:w-5/12 ${
                    index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'
                  }`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                      <div className="text-primary-yellow font-bold text-lg mb-2">{event.year}</div>
                      <h4 className="font-serif text-xl text-deep-red mb-3">{event.title}</h4>
                      <p className="text-gray-600 leading-relaxed">{event.description}</p>
                    </div>
                  </div>

                  {/* Timeline Icon */}
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-yellow rounded-full flex items-center justify-center text-deep-red my-4 md:my-0 relative z-10 shadow-lg">
                    {event.icon}
                  </div>

                  {/* Spacer */}
                  <div className="w-full md:w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;