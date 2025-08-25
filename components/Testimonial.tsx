'use client';

import React from 'react';
import Image from 'next/image';
import business from '../public/team_img/Man_Bahadur_Roka.webp';
import ceo from '../public/team_img/Anil_Nhemhafuki.webp';
import cto from '../public/team_img/Pawan_Bhattarai.webp';
import { FaQuoteLeft } from 'react-icons/fa';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Anil Nhemhafuki',
      role: 'CEO & Founder',
      content:
        'At M.A.P. Tech, we don’t just build software; we craft solutions that drive meaningful impact. Our mission is simple yet profound: to enable businesses to thrive in an ever-evolving world by delivering tools that are intelligent, scalable, and future-ready.',
      image: ceo,
    },
    {
      id: 2,
      name: 'Pawan Bhattarai',
      role: 'CTO & Founder',
      content:
        'Digital transformation is no longer a choice—it’s an imperative. I believe that technology should serve a purpose, and that purpose is to solve real-world problems for our clients. Every line of code we write, every feature we develop, and every solution we deliver is designed with the end-user in mind.',
      image: cto,
    },
    {
      id: 3,
      name: 'Man Bahadur Roka',
      role: 'Business Consultant',
      content:
        'With 22 years of IT experience, Mr. Man Bahadur Roka drives business growth, optimizes processes, and delivers innovative solutions for client success in a changing tech landscape.',
      image: business,
    },
  ];

  return (
    <section className="py-12 bg-gray-900 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-2xl font-semibold text-white">
            What Our Leaders Say
          </h2>
          <p className="text-gray-400 text-sm mt-3 max-w-md mx-auto">
            Trusted by startups, enterprises, and government partners across
            Nepal.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors group flex flex-col"
            >
              {/* Image & Quote */}
              <div className="flex items-center mb-4">
                <div className="h-12 w-12 rounded-full overflow-hidden mr-4 flex-shrink-0">
                  <Image
                    src={item.image}
                    alt={`${item.name}`}
                    width={48}
                    height={48}
                    className="object-cover"
                  />
                </div>
                <FaQuoteLeft
                  className="text-gray-600 flex-shrink-0"
                  size={18}
                />
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-300 text-sm leading-relaxed mb-5 flex-grow">
                {item.content}
              </p>

              {/* Footer */}
              <footer>
                <p className="text-white font-medium text-xs">{item.name}</p>
                <p className="text-gray-400 text-xs">{item.role}</p>
              </footer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
