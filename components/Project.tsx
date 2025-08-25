'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import batasmaw from '../public/project_img/Batas.webp';
import andasuppliers from '../public/project_img/AndaSupplier.webp';
import rb_hair from '../public/project_img/RBHair.webp';
import kailashhimalaya from '../public/project_img/Kailash_himalaya.webp';

const projects = [
  {
    title: 'Batas MAW',
    category: 'Web Development',
    img: batasmaw,
  },
  {
    title: 'Kailash Himalaya Trek',
    category: 'Web Development',
    img: kailashhimalaya,
  },
  {
    title: 'Anda Suppliers',
    category: 'Software Development',
    img: andasuppliers,
  },
  {
    title: 'RB Hair & Beauty Lounge',
    category: 'Web Development',
    img: rb_hair,
  },
];

const Project = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-2xl font-semibold text-gray-800">
            Our Recent Work
          </h2>
          <p className="text-gray-600 text-sm mt-3 max-w-md mx-auto leading-relaxed">
            Delivering innovative digital solutions through collaboration and
            technical excellence.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:border-gray-300 transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative h-36 overflow-hidden">
                <Image
                  src={project.img}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full mb-2 inline-block">
                  {project.category}
                </span>
                <h3 className="text-sm font-semibold text-gray-800 group-hover:text-blue-700 transition-colors">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-10">
          <Link href="/portfolio">
            <button className="text-xs px-6 py-2.5 bg-gray-800 text-white rounded-md hover:bg-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-50">
              View All Projects
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Project;
