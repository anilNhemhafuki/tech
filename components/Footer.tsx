'use client';

import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from 'react-icons/fa';
import company__logo from '../public/footer_Site_Logo.webp';
import Image from 'next/image';
import { PiLinktreeLogoFill } from 'react-icons/pi';
import Link from 'next/link';
import { useState } from 'react';

const menu = [
  { title: 'About Us', to_path: '/about' },
  { title: 'Our Work', to_path: '/portfolio' },
  { title: 'Insights', to_path: '/insights' },
  { title: 'Contact Us', to_path: '/contact' },
];

const Footer = () => {
  const [formData, setFormData] = useState({ email: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = 'Please enter a valid email';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      alert('Subscribed successfully!');
      setFormData({ email: '' });
      setErrors({});
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#0f172a] text-gray-300 text-sm">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-8">
          {/* Company Details */}
          <section className="md:col-span-3 space-y-4">
            <Image
              src={company__logo}
              alt="M.A.P Tech Logo"
              width={140}
              height={40}
              className="object-contain"
            />
            <p className="text-gray-400 leading-relaxed">
              Transforming businesses and government systems with tailored tech
              solutions.
            </p>
            <div>
              <h5 className="font-medium text-white text-xs uppercase tracking-wider mb-1">
                Get in touch
              </h5>
              <p className="text-gray-400 text-xs">Mon-Fri, NP working hours</p>
            </div>
          </section>

          {/* Navigation */}
          <section className="hidden md:block md:col-span-3 md:ml-6 space-y-3">
            <h4 className="text-white font-medium text-xs uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2">
              {menu.map(({ title, to_path }, index) => (
                <li key={index}>
                  <Link
                    href={to_path}
                    className="hover:text-[#60a5fa] transition-colors duration-200 text-xs"
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Contact & Social */}
          <section className="md:col-span-3 space-y-5">
            <h4 className="text-white font-medium text-xs uppercase tracking-wider">
              Stay connected with
            </h4>
            <address className="not-italic space-y-3">
              <div className="flex items-start gap-2.5">
                <FaMapMarkerAlt
                  className="text-gray-400 mt-1 flex-shrink-0"
                  size={16}
                />
                <a
                  href="https://maps.app.goo.gl/iyXG5g8piQcPqcE46"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white text-xs transition-colors"
                >
                  Naya Thimi, Bhaktapur
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <FaPhone
                  className="text-gray-400 mt-1 flex-shrink-0"
                  size={16}
                />
                <div className="space-y-1">
                  <a
                    href="tel:+9779745673009"
                    className="hover:text-white text-xs block"
                  >
                    +977-9745673009
                  </a>
                  <a
                    href="tel:+9779700626667"
                    className="hover:text-white text-xs block"
                  >
                    +977-9700626667
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <FaEnvelope
                  className="text-gray-400 mt-1 flex-shrink-0"
                  size={16}
                />
                <a
                  href="mailto:info@maptechnepal.com"
                  className="hover:text-white text-xs"
                >
                  info@maptechnepal.com
                </a>
              </div>
            </address>

            {/* Social Icons */}
            <div className="flex gap-4 pt-2">
              {[
                {
                  icon: FaFacebook,
                  href: 'https://www.facebook.com/maptechnepal/',
                },
                {
                  icon: FaInstagram,
                  href: 'https://www.instagram.com/maptech.np/',
                },
                {
                  icon: FaLinkedinIn,
                  href: 'https://www.linkedin.com/company/105687482',
                },
                { icon: FaWhatsapp, href: 'https://wa.me/9779745673009' },
                {
                  icon: PiLinktreeLogoFill,
                  href: 'https://linktr.ee/maptechnepal',
                },
              ].map((Social, idx) => (
                <Link
                  key={idx}
                  href={Social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={Social.href.split('/').pop()}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Social.icon size={16} />
                </Link>
              ))}
            </div>
          </section>

          {/* Subscribe */}
          <section className="md:col-span-3 space-y-4">
            <h4 className="text-white font-medium text-xs uppercase tracking-wider">
              Subscribe
            </h4>
            <p className="text-gray-400 text-xs leading-relaxed">
              Get weekly tech insights delivered to your inbox.
            </p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                name="email"
                placeholder="Email *"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-3 py-2 text-xs border-2 rounded outline-none bg-transparent transition-colors ${
                  errors.email
                    ? 'border-red-500 text-red-100'
                    : 'border-gray-600 hover:border-gray-500 focus:border-[#60a5fa] text-white'
                }`}
              />
              {errors.email && (
                <p className="text-red-400 text-xs mt-1">{errors.email}</p>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#1e40af] hover:bg-[#1e3a8a] disabled:bg-gray-600 text-white text-xs py-2 px-3 rounded transition-colors"
              >
                {isSubmitting ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          </section>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 bg-[#0f172a]">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center justify-center">
            <p className="text-gray-500 text-xs text-center">
              &copy; {new Date().getFullYear()} M.A.P. Tech. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
