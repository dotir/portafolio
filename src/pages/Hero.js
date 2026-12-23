import React from 'react';
import { FaGithub, FaLinkedin, FaArrowDown, FaFacebook, FaFileDownload } from 'react-icons/fa';

const Hero = () => (
  <section className="hero-gradient text-white min-h-screen flex items-center justify-center relative overflow-hidden">
    {/* Decorative background */}
    <div className="blob w-72 h-72 bg-blue-400 top-10 -left-16" aria-hidden="true" />
    <div className="blob w-96 h-96 bg-cyan-300 bottom-0 -right-24" style={{ animationDelay: '-4s' }} aria-hidden="true" />
    <div className="blob w-64 h-64 bg-indigo-400 top-1/3 right-1/3 opacity-30" style={{ animationDelay: '-8s' }} aria-hidden="true" />
    <div className="absolute inset-0 grid-overlay" aria-hidden="true" />

    <div className="container mx-auto px-4 relative z-10">
      {/* Centered Content */}
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <div className="animate-fade-up anim-delay-1 flex justify-center">
          <div className="profile-glow rounded-full p-1 bg-white/20 backdrop-blur-sm">
            <img
              src="/fotoirving.jpg"
              alt="Irving Llerena"
              className="w-36 h-36 md:w-44 md:h-44 rounded-full object-cover border-4 border-white/60"
            />
          </div>
        </div>

        <h2 className="animate-fade-up anim-delay-2 text-xl mb-2 text-blue-100">
          👋 Bienvenido a mi portafolio
        </h2>

        <h1 className="animate-fade-up anim-delay-3 text-5xl md:text-6xl font-extrabold mb-4 tracking-tight text-gradient">
          Hola, soy Irving Llerena
        </h1>

        <p className="animate-fade-up anim-delay-4 text-2xl mb-8 text-blue-50">
          Desarrollador de Software Full Stack
          <span className="block text-blue-200 text-xl mt-2">
            Experiencia en Odoo, React, Vue.js, Python y sistemas empresariales
          </span>
        </p>

        {/* Buttons */}
        <div className="animate-fade-up anim-delay-5 flex flex-wrap justify-center gap-4">
          <a
            href="#contact"
            className="btn-effect bg-white text-blue-700 px-6 py-3 rounded-full font-semibold inline-block hover:bg-blue-50"
          >
            Contáctame
          </a>
          <a
            href="#projects"
            className="btn-effect border-2 border-white/80 text-white px-6 py-3 rounded-full font-semibold inline-block hover:bg-white hover:text-blue-700"
          >
            Ver Proyectos
          </a>
          <a
            href="/cv-irving-llerena.pdf"
            download="CV-Irving-Llerena.pdf"
            className="btn-effect border-2 border-white/80 text-white px-6 py-3 rounded-full font-semibold inline-flex items-center gap-2 hover:bg-white hover:text-blue-700"
          >
            <FaFileDownload />
            Descargar CV
          </a>
        </div>

        {/* Social Links */}
        <div className="animate-fade-up anim-delay-6 flex justify-center space-x-4 mt-8">
          <a
            href="https://github.com/dotir"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de Irving Llerena"
            className="w-11 h-11 rounded-full flex items-center justify-center bg-white/10 hover:bg-white hover:text-blue-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <FaGithub size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/irving-hector-llerena-bejarano-4b90aa210/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de Irving Llerena"
            className="w-11 h-11 rounded-full flex items-center justify-center bg-white/10 hover:bg-white hover:text-blue-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <FaLinkedin size={22} />
          </a>
          <a
            href="https://www.facebook.com/Irvingll9"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook de Irving Llerena"
            className="w-11 h-11 rounded-full flex items-center justify-center bg-white/10 hover:bg-white hover:text-blue-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <FaFacebook size={22} />
          </a>
        </div>
      </div>
    </div>

    {/* Scroll Indicator */}
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
      <a href="#about" aria-label="Ir a la sección sobre mí" className="text-white/80 hover:text-white transition-colors">
        <FaArrowDown size={24} />
      </a>
    </div>
  </section>
);

export default Hero;
