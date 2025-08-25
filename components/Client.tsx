'use client';

import React, { useRef } from 'react';
import Image from 'next/image';

import senopasal from '../public/logo/Seonmul_Pasal.png';
import chhetrikhabar from '../public/logo/chettra_khabar.png';
import janajati from '../public/logo/JKAN.png';
import ecoparquet from '../public/logo/ecoparquet.png';
import batas from '../public/logo/batas.png';
import petrolube from '../public/logo/LogoMaxol.png';
import rb_hair from '../public/logo/rb_hair.png';
import kailash from '../public/logo/kailash.png';
import south_asia from '../public/logo/south_asia.png';
import atlastpacker from '../public/logo/atlastpacker.png';
import tech_hub from '../public/logo/tech_hub.png';

const clients = [
  { src: senopasal, name: 'Seonmul Pasal' },
  { src: chhetrikhabar, name: 'Chhetra Khabar' },
  { src: janajati, name: 'JKAN' },
  { src: ecoparquet, name: 'Ecoparquet' },
  { src: batas, name: 'Batas' },
  { src: petrolube, name: 'Petrolube' },
  { src: rb_hair, name: 'RB Hair Studio' },
  { src: kailash, name: 'Kailash Trading' },
  { src: south_asia, name: 'South Asia Network' },
  { src: atlastpacker, name: 'Atlastpacker' },
  { src: tech_hub, name: 'Tech Hub Nepal' },
];

const Client = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    if (marqueeRef.current)
      marqueeRef.current.style.animationPlayState = 'paused';
  };

  const handleMouseLeave = () => {
    if (marqueeRef.current)
      marqueeRef.current.style.animationPlayState = 'running';
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Section Header */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          Our Collaborative Partners
        </h2>
        <p className="text-gray-600 text-sm max-w-lg mx-auto leading-relaxed">
          We believe success is a shared journey. By partnering with diverse
          organizations, we co-create innovative solutions that drive real
          impact.
        </p>
      </div>

      {/* Marquee Container */}
      <div
        className="relative mt-10 overflow-hidden w-full"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div ref={marqueeRef} className="flex animate-marquee">
          {/* Double the logos for seamless scroll */}
          {clients.concat(clients).map((client, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-32 h-16 mx-8 flex items-center justify-center"
              aria-label={client.name}
            >
              <Image
                src={client.src}
                alt={client.name}
                width={128}
                height={64}
                className="h-full w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Animation (Tailwind-compatible) */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          display: flex;
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Client;
