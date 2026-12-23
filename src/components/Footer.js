import React from 'react';
import { FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';

const Footer = () => (
  <footer className="relative bg-gray-800 dark:bg-gray-900 text-white text-center p-4">
    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-600" />
    <div className="container mx-auto">
      <div className="flex justify-center space-x-6 mb-4 mt-2">
        <a
          href="https://github.com/dotir"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub de Irving Llerena"
          className="text-white dark:text-gray-300 hover:text-blue-400 transition-all duration-300 hover:-translate-y-1"
        >
          <FaGithub size={24} />
        </a>
        <a
          href="https://www.linkedin.com/in/irving-hector-llerena-bejarano-4b90aa210/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn de Irving Llerena"
          className="text-white dark:text-gray-300 hover:text-blue-400 transition-all duration-300 hover:-translate-y-1"
        >
          <FaLinkedin size={24} />
        </a>
        <a
          href="https://www.facebook.com/Irvingll9"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook de Irving Llerena"
          className="text-white dark:text-gray-300 hover:text-blue-400 transition-all duration-300 hover:-translate-y-1"
        >
          <FaFacebook size={24} />
        </a>
      </div>
      <p className="text-gray-300">© 2026 Irving Llerena. All Rights Reserved.</p>
    </div>
  </footer>
);

export default Footer;
