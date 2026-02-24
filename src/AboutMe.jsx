// src/AboutMe.jsx
import React, {useEffect, useRef, useState} from 'react';

import MilkyWayBackground from './components/MilkyWayBackground.jsx';
import FluidBackground from './components/FluidBackground.jsx';
import profilePicture from './assets/profilepicture.jpeg';

import {motion, useInView} from 'framer-motion';

function AnimatedSection({ children }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-20"
        >
            {children}
        </motion.div>
    );
}

function AboutMe() {
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Sample data - replace with your actual information
    const education = [
        {
            id: 1,
            degree: "Full Stack Developer",
            institution: "NOVI Hogeschool - Netherland",
            year: "MAY 2025 - JANUARY 2026",
            description: "Intensive 6-month program focusing on full stack engineering principles with Java, PostgreSQL, React, CSS, Postman, IntelliJ, Maven, Vite, and Java Script. My final project could be seen in my Github: ",
            github: "https://github.com/Afriani/Zastra---Fullstack-Developer-Eindproject",
        },
        {
            id: 2,
            degree: "Bachelor of Science and Technology - Minor: Mathematics",
            institution: "UNAS (Universitas Nasional) - Jakarta, Indonesia",
            year: "AUGUST 2006 - SEPTEMBER 2010",
            description: "During my study, I learned to understand and apply mathematical concepts across various fields such as physics, computer science, and economics. I developed strong analytical and problem-solving skills through logical reasoning and the use of mathematical techniques, as well as the ability to explain complex ideas clearly to others. I also gained experience with programming languages and tools such as Quick Basic, Visual Basic, Turbo Pascal, MATLAB, and SPSS. My graduation thesis focused on analyzing customer behavior in choosing and using banking services using the CHAID (Chi-Squared) method, based on survey data from over 1,000 customers, with the final analysis shared with branch managers."
        }
    ];

    const coreSkills = [
        "React", "Next.js", "Node.js", "PostgreSQL", "JavaScript", "HTML5", "CSS",
        "Tailwind CSS",  "RESTful APIs", "Java", "Postman","Maven",
        "Git & GitHub", "Responsive Design", "Figma"
    ];

    const experience = [
        {
            id: 1,
            highlights: [
                "Full stack web development, including frontend, backend, and API integration.",
                "Responsive, accessible, and user-focused UI/UX implementation.",
                "Database management, authentication, and scalable application architecture.",
                "Performance optimization, debugging, testing, and maintenance.",
                "Problem-solving, collaboration, and continuous learning with modern technologies."
            ]
        },
    ];

    const language = [
        "Dutch - NT2 II",
        "English - Professional Level",
        "Bahasa - Native Speaker"
    ]

    const hobbies = [
        "Musics",
        "Digital Art",
        "Photography",
        "Hiking",
        "Videography",
        "Basketball"
    ];

    const certifications = [
        {
            id: 1,
            name: "Responsive Web Design",
            issuer: "FreeCodeCamp",
            date: "2025",
            link: "https://www.freecodecamp.org/certification/fccdebc83fb-73b8-4d5a-bb19-2cb4c4d57b8e/responsive-web-design",
            image: "/Certificates/ResponsiveWebDesignFreeCodeCamp.png"
        },
    ];

    return (
        <div className="relative min-h-screen w-full text-white bg-black overflow-hidden">

            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 h-20 bg-gray-1300/90 backdrop-blur-lg z-50 border-b border-white/10">
                <div className="max-w-full mx-auto px-6 h-full">
                    <div className="flex justify-between items-center h-full">
                        {/* Logo */}
                        <div className="text-2xl font-bold text-blue-600 tracking-tighter">AFRIANI SINAGA</div>

                        {/* Desktop Menu - Hidden on mobile, visible on md and up */}
                        <div className="hidden md:flex space-x-8">
                            <a href="/#home" onClick={() => setMenuOpen(false)} className="text-blue-400 hover:text-blue-600 transition py-2 md:py-0">Home</a>
                            <a href="/#about" onClick={() => setMenuOpen(false)} className="text-blue-400 hover:text-blue-600 transition py-2 md:py-0">About</a>
                            <a href="/#skills" onClick={() => setMenuOpen(false)} className="text-blue-400 hover:text-blue-600 transition py-2 md:py-0">Skills</a>
                            <a href="/#projects" onClick={() => setMenuOpen(false)} className="text-blue-400 hover:text-blue-600 transition py-2 md:py-0">Projects</a>
                            <a href="/#contact" onClick={() => setMenuOpen(false)} className="text-blue-400 hover:text-blue-600 transition py-2 md:py-0">Contact</a>
                        </div>

                        {/* Mobile Toggle - Only visible on mobile */}
                        <div className="md:hidden">
                            <button onClick={() => setMenuOpen(!menuOpen)} className="text-gray-400">
                                <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Full Screen Mobile Menu Overlay */}
                {menuOpen && (
                    <div className="fixed inset-0 w-full h-screen bg-black/60 backdrop-blur-2xl z-50 flex flex-col items-center justify-center md:hidden">
                        {/* Close Icon inside overlay */}
                        <button
                            onClick={() => setMenuOpen(false)}
                            className="absolute top-6 right-15 text-white text-3xl focus:outline-none"
                            aria-label="Close menu"
                        >
                            <i className="fas fa-times"></i>
                        </button>

                        {/* Menu Items */}
                        <a href="/#home" onClick={() => setMenuOpen(false)} className="text-3xl font-bold text-white hover:text-blue-400 transition-all duration-300 tracking-wide py-4">
                            HOME
                        </a>
                        <a href="/#about" onClick={() => setMenuOpen(false)} className="text-3xl font-bold text-white hover:text-blue-400 transition-all duration-300 tracking-wide py-4">
                            ABOUT
                        </a>
                        <a href="/#skills" onClick={() => setMenuOpen(false)} className="text-3xl font-bold text-white hover:text-blue-400 transition-all duration-300 tracking-wide py-4">
                            SKILLS
                        </a>
                        <a href="/#projects" onClick={() => setMenuOpen(false)} className="text-3xl font-bold text-white hover:text-blue-400 transition-all duration-300 tracking-wide py-4">
                            PROJECTS
                        </a>
                        <a href="/#contact" onClick={() => setMenuOpen(false)} className="text-3xl font-bold text-white hover:text-blue-400 transition-all duration-300 tracking-wide py-4">
                            CONTACT
                        </a>
                    </div>
                )}
            </nav>

            {/* Fixed full-screen background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <MilkyWayBackground />
                <FluidBackground />
            </div>

            {/* Main content */}
            <div className="relative z-10 app-content min-h-screen">
                <div className="max-w-6xl mx-auto px-4 py-12 md:py-20">
                    {/* Back Button */}
                    <div className="mb-8 md:mb-12">
                        <a href="/" className="text-blue-400 hover:text-blue-600 transition flex items-center gap-2">
                            <i className="fas fa-arrow-left"></i> Back to Home
                        </a>
                    </div>

                    {/* Page Title */}
                    <AnimatedSection>
                    <h1 className="text-4xl md:text-6xl font-bold mb-12 text-center tracking-tight">
                        MY <span className="text-blue-500">CURRICULUM VITAE</span>
                    </h1>

                    {/* Content Layout */}
                    <div className="flex flex-col md:flex-row items-center justify-between w-full gap-12 mb-20">
                        {/* Left: Profile Image */}
                        <div className="flex-shrink-0">
                            <img
                                src={profilePicture}
                                alt="Afriani"
                                className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover"
                                style={{
                                    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.7), 0 0 40px rgba(59, 130, 246, 0.2)'
                                }}
                            />
                        </div>

                        {/* Right: Text Content */}
                        <div className="text-gray-1000 max-w-6xl space-y-6 text-lg leading-relaxed flex-grow">
                            <p className="text-lg leading-relaxed text-justify italic">
                                My focused on building accessible, performant web applications. My curiosity turned into expertise across modern frontend and backend technologies, empowering me to deliver seamless digital experiences that balance clean code, thoughtful UI, and measurable business outcomes.</p>
                        </div>
                    </div>

                    {/* Education Section */}
                        <h2 className="text-3xl font-bold mb-8 text-blue-400 border-b border-blue-500/30 pb-2">Education</h2>
                        <div className="space-y-8">
                            {education.map(edu => (
                                <div key={edu.id} className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
                                    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                                        <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                                        <span className="text-blue-400 text-sm mt-1 md:mt-0">{edu.year}</span>
                                    </div>
                                    <p className="text-blue-300 mb-3">{edu.institution}</p>
                                    <p className="text-gray-400 text-justify mb-4">{edu.description}</p>
                                    {/* GitHub Link */}
                                    {edu.github && (
                                        <a
                                            href={edu.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center text-gray-400 hover:text-white transition-colors gap-2 text-sm"
                                            aria-label={`GitHub repository for ${edu.degree}`}
                                        >
                                            <i className="fab fa-github text-lg"></i> View Project Code
                                        </a>
                                    )}
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>

                    {/* Core Skills Section */}
                    <AnimatedSection>
                        <h2 className="text-3xl font-bold mb-8 text-blue-400 border-b border-blue-500/30 pb-2">Core Skills</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {coreSkills.map((skill, index) => (
                                <div
                                    key={index}
                                    className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 text-center hover:bg-blue-500/10 transition"
                                >
                                    <span className="text-gray-300">{skill}</span>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>

                    {/* Core Competencies */}
                    <AnimatedSection>
                        <h2 className="text-3xl font-bold mb-8 text-blue-400 border-b border-blue-500/30 pb-2">Core Competencies</h2>
                        <div className="space-y-8">
                            {experience.map(exp => (
                                <div key={exp.id} className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
                                    <ul className="space-y-2">
                                        {exp.highlights.map((highlight, idx) => (
                                            <li key={idx} className="flex items-start">
                                                <i className="fas fa-check-circle text-blue-500 mt-1 mr-3 text-sm"></i>
                                                <span className="text-gray-400">{highlight}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>

                    {/* Languages */}
                    <AnimatedSection>
                        <h2 className="text-3xl font-bold mb-8 text-blue-400 border-b border-blue-500/30 pb-2">Languages</h2>
                        <div className="grid grid-cols-3 gap-6">
                            {language.map((language, index) => (
                                <div
                                    key={index}
                                    className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 text-center hover:bg-blue-500/10 transition"
                                >
                                    <span className="text-gray-300">{language}</span>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>

                    {/* Hobbies & Interests */}
                    <AnimatedSection>
                        <h2 className="text-3xl font-bold mb-8 text-blue-400 border-b border-blue-500/30 pb-2">Hobbies & Interests</h2>
                        <div className="grid grid-cols-3 gap-6">
                            {hobbies.map((hobby, index) => (
                                <div
                                    key={index}
                                    className="bg-white/5 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/10 hover:bg-blue-500/10 transition"
                                >
                                    <span className="text-gray-300">{hobby}</span>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>

                    {/* Certifications */}
                    <AnimatedSection>
                        <h2 className="text-3xl font-bold mb-8 text-blue-400 border-b border-blue-500/30 pb-2">Certifications</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-8">
                            {certifications.map(cert => (
                                <a
                                    key={cert.id}
                                    href={cert.link}
                                    className="rounded-lg p-4 border border-white/10 hover:border-blue-500/50 transition group flex flex-col items-center"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {/* Bigger certificate image with no background */}
                                    {cert.image && (
                                        <div className="mb-4 w-full flex justify-center">
                                            <img
                                                src={cert.image}
                                                alt={`${cert.name} certificate`}
                                                className="w-full max-h-150 object-contain rounded"
                                            />
                                        </div>
                                    )}

                                    {/* Centered certificate name */}
                                    <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition text-center mb-2">
                                        {cert.name}
                                    </h3>

                                    <p className="text-blue-300">{cert.issuer}</p>
                                    <p className="text-gray-500 text-sm mt-2">{cert.date}</p>

                                    <i className="fas fa-external-link-alt text-gray-500 text-sm mt-4"></i>
                                </a>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </div>
    );
}

export default AboutMe;