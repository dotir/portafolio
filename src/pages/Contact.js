import React from 'react';
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa';
import Reveal from '../components/Reveal';

const contactLinks = [
  {
    label: 'Email',
    value: 'irvingllerena@gmail.com',
    href: 'mailto:irvingllerena@gmail.com',
    icon: <FaEnvelope size={28} />,
  },
  {
    label: 'LinkedIn',
    value: 'Irving Llerena Bejarano',
    href: 'https://www.linkedin.com/in/irving-hector-llerena-bejarano-4b90aa210/',
    icon: <FaLinkedin size={28} />,
  },
  {
    label: 'GitHub',
    value: 'github.com/dotir',
    href: 'https://github.com/dotir',
    icon: <FaGithub size={28} />,
  },
];

const Contact = () => (
  <section id="contact" className="bg-white dark:bg-gray-900 py-16">
    <div className="container mx-auto px-4">
      <h2 className="section-title mb-4">Contáctame</h2>
      <p className="text-center text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10">
        Si deseas conversar sobre oportunidades laborales, proyectos de software o soluciones empresariales,
        puedes escribirme por cualquiera de estos medios.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {contactLinks.map((contact, index) => (
          <Reveal key={contact.label} delay={index * 100} className="h-full">
            <a
              href={contact.href}
              target={contact.href.startsWith('http') ? '_blank' : undefined}
              rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="flex items-center gap-4 p-5 rounded-xl bg-gray-50 dark:bg-gray-800 shadow hover-lift border border-gray-100 dark:border-gray-700 h-full"
            >
              <span className="text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/40 p-3 rounded-full">
                {contact.icon}
              </span>
              <span>
                <span className="block font-semibold text-gray-800 dark:text-gray-200">{contact.label}</span>
                <span className="block text-gray-600 dark:text-gray-400 break-all">{contact.value}</span>
              </span>
            </a>
          </Reveal>
        ))}

        <Reveal delay={300} className="h-full">
          <div className="flex items-center gap-4 p-5 rounded-xl bg-gray-50 dark:bg-gray-800 shadow border border-gray-100 dark:border-gray-700 h-full">
            <span className="text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/40 p-3 rounded-full">
              <FaMapMarkerAlt size={28} />
            </span>
            <span>
              <span className="block font-semibold text-gray-800 dark:text-gray-200">Ubicación</span>
              <span className="block text-gray-600 dark:text-gray-400">Arequipa, Perú</span>
            </span>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Contact;
