import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaChevronDown, FaChevronUp } from 'react-icons/fa';

const getProjectLinks = (project) => {
    if (project.links) {
        return project.links;
    }

    return [
        project.repositorio && {
            label: `Ver repositorio de ${project.title}`,
            href: project.repositorio,
            type: 'repo',
        },
        project.demo && project.demo !== '#' && {
            label: `Ver demo de ${project.title}`,
            href: project.demo,
            type: 'demo',
        },
    ].filter(Boolean);
};

const ProjectCard = ({ project }) => {
    const links = getProjectLinks(project);
    const [caseOpen, setCaseOpen] = useState(false);

    return (
    <div className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover-lift border border-gray-100 dark:border-gray-700 h-full flex flex-col">
        <div className="relative overflow-hidden">
            <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-blue-600/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="flex space-x-4">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={link.label}
                            title={link.label}
                            className="text-white hover:text-blue-200 transition-all duration-300 hover:scale-125"
                        >
                            {link.type === 'demo' ? <FaExternalLinkAlt size={24} /> : <FaGithub size={24} />}
                        </a>
                    ))}
                </div>
            </div>
        </div>

        <div className="p-6 flex flex-col flex-1">
            <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-gray-100">{project.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                    <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300 rounded-full text-sm"
                    >
                        {tech}
                    </span>
                ))}
            </div>

            {project.caseStudy && (
                <div className="mt-4">
                    <button
                        onClick={() => setCaseOpen(!caseOpen)}
                        aria-expanded={caseOpen}
                        className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 text-sm font-semibold hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
                    >
                        {caseOpen ? 'Ver menos' : 'Ver caso de estudio'}
                        {caseOpen ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />}
                    </button>
                    {caseOpen && (
                        <dl className="mt-3 space-y-3 text-sm border-t border-gray-200 dark:border-gray-700 pt-3 animate-fade-up">
                            <div>
                                <dt className="font-semibold text-gray-800 dark:text-gray-200">Problema</dt>
                                <dd className="text-gray-600 dark:text-gray-400">{project.caseStudy.problema}</dd>
                            </div>
                            <div>
                                <dt className="font-semibold text-gray-800 dark:text-gray-200">Solución</dt>
                                <dd className="text-gray-600 dark:text-gray-400">{project.caseStudy.solucion}</dd>
                            </div>
                            <div>
                                <dt className="font-semibold text-gray-800 dark:text-gray-200">Resultado</dt>
                                <dd className="text-gray-600 dark:text-gray-400">{project.caseStudy.resultado}</dd>
                            </div>
                        </dl>
                    )}
                </div>
            )}
        </div>
    </div>
    );
};

export default ProjectCard;
