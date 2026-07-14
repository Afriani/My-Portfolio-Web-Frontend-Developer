import { motion, useInView } from 'framer-motion';
import React, {useState, useRef} from 'react';

import './App.css'

import ScrollToHash from './ScrollToHash';

// Profile Picture
import profilePicture1 from "../src/assets/IMG_7779.PNG"

// Foto's voor projecten
import zastra from "./assets/Projects/pictures/Zastra.jpeg"
import pokemon from "./assets/Projects/pictures/pokemon.jpg"
import responsiveWeb from "./assets/Projects/pictures/responsive-web-company.png"
import domeinShop from "./assets/Projects/pictures/domein-shop.png"

// Background
import FluidBackground from "./components/FluidBackground.jsx"
import MilkyWayBackground from "./components/MilkyWayBackground.jsx"


function ProjectCard({ project, index }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100, y: 50 }}
            animate={isInView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 overflow-hidden hover:scale-105 transition flex flex-col"
        >
            <div className="h-48 bg-white flex items-center justify-center">
                <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full ${
                        project.title === "Pokemon" ? "object-contain p-4" : "object-cover"
                    }`}
                />
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4 flex-grow">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t) => (
                        <span
                            key={t}
                            className="bg-blue-900/20 text-blue-300 px-2 py-1 rounded text-xs border border-blue-500/20"
                        >
              {t}
            </span>
                    ))}
                </div>
                <div className="flex justify-between pt-4 border-t border-white/10">
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm"
                    >
                        <i className="fab fa-github text-lg"></i>
                        <span>Code</span>
                    </a>
                    <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white px-4 py-2 rounded-lg transition-all border border-blue-500/30 flex items-center gap-2 text-sm"
                    >
                        <i className="fas fa-external-link-alt"></i>
                        <span>Live Demo</span>
                    </a>
                </div>
            </div>
        </motion.div>
    );
}

function App() {
    const [menuOpen, setMenuOpen] = useState(false);

    const projects = [
        {
            id: 1,
            title: "Zastra",
            description: "A full-stack developer final project.",
            tech: ["Java", "JavaScript", "React", "CSS", "Node.js", "PostgreSQL", "Mermaid"],
            github: "https://github.com/Afriani/Zastra---Fullstack-Developer-Eindproject",
            demo: "https://zastra-fullstack-developer-eindproj.vercel.app/",
            image: zastra
        },
        {
            id: 2,
            title: "Domein Shop",
            description: "A responsive web application with its responsive functionality and real-time updates.",
            tech: ["React", "CSS"],
            github: "https://github.com/Afriani/frontend-html-css-domeinshop",
            demo: "https://frontend-html-css-domeinshop-git-master-as-projects-dad4deca.vercel.app//",
            image: domeinShop
        },
        {
            id: 3,
            title: "Company WebResponsive",
            description: "A frontend project for a responsive company website.",
            tech: ["HTML", "CSS"],
            github: "https://github.com/Afriani/Frontend-html-css-concept-opdracht/tree/feature/uitwerkingen",
            demo: "https://frontend-html-css-concept-opdracht.vercel.app/",
            image: responsiveWeb
        },
        {
            id: 4,
            title: "Pokemon",
            description: "A backend project for Pokemon game.",
            tech: ["Java"],
            github: "https://github.com/Afriani/backend-java-pokemon-interface/tree/feature/uitwerkingen/src",
            demo: "https://pokemon-gym-battle.vercel.app/",
            image: pokemon
        }
    ];

    const skills = [
        {name: "CSS", img: "/Skills/css.png"},
        {name: "Figma", img: "/Skills/figma.webp"},
        {name: "Git", img: "/Skills/git.png"},
        {name: "HTML", img: "/Skills/html.webp"},
        {name: "Java", img: "/Skills/java.svg"},
        {name: "JS", img: "/Skills/js.svg"},
        {name: "Nextjs", img: "/Skills/nextjs.webp"},
        {name: "Node", img: "/Skills/nodejs.webp"},
        {name: "PostgreSQL", img: "/Skills/postgres.webp"},
        {name: "Python", img: "/Skills/python.svg"},
        {name: "React", img: "/Skills/react.svg"},
        {name: "TailwindCSS", img: "/Skills/tailwindcss.png"},
        {name: "Typescript", img: "/Skills/typescript.webp"},
    ];

    return (
        <>
            <ScrollToHash />

            {/* app-content ensures it sits above the jellyfish effect */}
            <div className="app-content relative z-10 min-h-screen w-full text-white">

                {/* Navigation */}
                <nav className="fixed top-0 left-0 right-0 h-20 bg-gray-1300/90 backdrop-blur-lg z-50 border-b border-white/10">
                    <div className="max-w-full mx-auto px-6 h-full">
                        <div className="flex justify-between items-center h-full">
                            {/* Logo */}
                            <div className="text-2xl font-bold text-blue-600 tracking-tighter">
                                AFRIANI SINAGA
                            </div>

                            {/* Desktop Menu - Hidden on mobile */}
                            <div className="hidden md:flex space-x-8">
                                <a href="/#home" onClick={() => setMenuOpen(false)}
                                   className="text-blue-400 hover:text-blue-600 transition py-2">Home</a>
                                <a href="/#about" onClick={() => setMenuOpen(false)}
                                   className="text-blue-400 hover:text-blue-600 transition py-2">About</a>
                                <a href="/#skills" onClick={() => setMenuOpen(false)}
                                   className="text-blue-400 hover:text-blue-600 transition py-2">Skills</a>
                                <a href="/#projects" onClick={() => setMenuOpen(false)}
                                   className="text-blue-400 hover:text-blue-600 transition py-2">Projects</a>
                                <a href="/#contact" onClick={() => setMenuOpen(false)}
                                   className="text-blue-400 hover:text-blue-600 transition py-2">Contact</a>
                            </div>

                            {/* Mobile Toggle */}
                            <div className="md:hidden flex items-center">
                                <button
                                    onClick={() => setMenuOpen(!menuOpen)}
                                    className="text-gray-400 hover:text-white focus:outline-none focus:text-white transition-colors z-50 relative"
                                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                                >
                                    <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Full Screen Mobile Menu Overlay */}
                    {menuOpen && (
                        <div className="fixed inset-0 w-full h-screen bg-gray-900/60 backdrop-blur-4xl z-40 flex flex-col items-center justify-center md:hidden">

                            {/* Menu Items Container */}
                            <div className="flex flex-col items-center justify-center space-y-5 w-full">
                                <a
                                    href="/#home"
                                    onClick={() => setMenuOpen(false)}
                                    className="text-3xl font-semibold text-blue-400 hover:text-blue-200 transition-all duration-300"
                                >
                                    Home
                                </a>
                                <a
                                    href="/#about"
                                    onClick={() => setMenuOpen(false)}
                                    className="text-3xl font-semibold text-blue-400 hover:text-blue-200 transition-all duration-300"
                                >
                                    About
                                </a>
                                <a
                                    href="/#skills"
                                    onClick={() => setMenuOpen(false)}
                                    className="text-3xl font-semibold text-blue-400 hover:text-blue-200 transition-all duration-300"
                                >
                                    Skills
                                </a>
                                <a
                                    href="/#projects"
                                    onClick={() => setMenuOpen(false)}
                                    className="text-3xl font-semibold text-blue-400 hover:text-blue-200 transition-all duration-300"
                                >
                                    Projects
                                </a>
                                <a
                                    href="/#contact"
                                    onClick={() => setMenuOpen(false)}
                                    className="text-3xl font-semibold text-blue-400 hover:text-blue-200 transition-all duration-300"
                                >
                                    Contact
                                </a>
                            </div>
                        </div>
                    )}
                </nav>

                {/* Hero Section */}
                <section id="home" className="relative min-h-screen flex items-center pt-20 pb-20 px-4 overflow-hidden">
                    <MilkyWayBackground />
                    <FluidBackground />

                    <div className="max-w-6xl mx-auto relative z-10 w-full">
                        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-12">

                            {/* Text Content - Animates immediately */}
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="text-center md:text-left flex-grow"
                            >
                                <motion.h1
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2, duration: 0.7 }}
                                    className="text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight"
                                >
                                    Hi, I'm <span className="text-blue-500">AFRIANI</span>
                                </motion.h1>

                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4, duration: 0.7 }}
                                    className="text-xl md:text-3xl text-gray-300 mb-10 leading-relaxed"
                                >
                                    Full Stack Developer | Frontend Developer | Web Developer | AI Enthusiast
                                </motion.p>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6, duration: 0.7 }}
                                    className="flex justify-center md:justify-start"
                                >
                                    <a
                                        href="#contact"
                                        className="bg-blue-600 px-10 py-4 rounded-lg hover:bg-blue-700 transition shadow-lg text-lg font-semibold"
                                    >
                                        Get In Touch
                                    </a>
                                </motion.div>
                            </motion.div>

                            {/* Profile Picture - Animates immediately */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, delay: 0.3, type: "spring", stiffness: 100 }}
                                className="flex-shrink-0"
                            >
                                <img
                                    src={profilePicture1}
                                    alt="Afriani"
                                    className="w-78 h-78 md:w-104 md:h-154 rounded-full object-cover"
                                    style={{
                                        boxShadow: '0 30px 60px rgba(0, 0, 0, 0.8), 0 0 50px rgba(59, 130, 246, 0.3)'
                                    }}
                                />
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* About Section */}
                <motion.section
                    id="about"
                    className="py-20 w-full"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1 }}
                >
                    <div className="max-w-6xl mx-auto px-4">
                        <motion.h2
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-3xl md:text-4xl font-bold text-center mb-12 text-white"
                        >
                            WHO I AM
                        </motion.h2>

                        <div className="max-w-4xl mx-auto text-gray-300 space-y-8">
                            {/* First paragraph */}
                            <motion.p
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="text-lg leading-relaxed text-justify indent-12"
                            >
                                A passionate and dedicated developer who is deeply enthusiastic about new technology and the growing world of AI. Curiosity drives me, and I enjoy continuously exploring innovative tools and ideas that shape the future of the web. For me, technology is more than just a career path 	6 it is a space where creativity, logic, and purpose come together to build meaningful solutions.
                            </motion.p>

                            {/* Second paragraph */}
                            <motion.p
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="text-lg leading-relaxed text-justify indent-12"
                            >
                                Learning and growth are at the core of my journey. I enjoy challenging myself every day, expanding my knowledge through self-learning, and turning complex problems into practical solutions. Problem-solving excites me because it allows me to think critically while creating something useful. I believe that consistent learning and adaptability are essential qualities for any modern developer.
                            </motion.p>

                            {/* Third paragraph */}
                            <motion.p
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                className="text-lg leading-relaxed text-justify indent-12"
                            >
                                I especially enjoy building frontend and web development projects that make the internet more open, accessible, and user-friendly. Creating clean, intuitive experiences for people motivates me, and I'm always looking for opportunities where I can apply my skills while continuing to grow. I stay open to new collaborations and challenges that align with my passion for technology and development.
                            </motion.p>
                        </div>

                        {/* CV Button - Appears last when scrolled into view */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="text-center mt-16"
                        >
                            <a
                                href="/about-me"
                                className="inline-block bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white px-8 py-3 rounded-lg transition-all border border-blue-500/30 font-semibold shadow-lg"
                            >
                                CURRICULUM VITAE
                            </a>
                        </motion.div>
                    </div>
                </motion.section>

                {/* Skills Section */}
                <section id="skills" className="py-20 px-4">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">I WORK WITH</h2>

                        <div className="skills-slider">
                            <div className="skills-track">
                                {skills.concat(skills).map((skill, idx) => (
                                    <div
                                        key={`${skill.name}-${idx}`}
                                        className="skill-container flex flex-col items-center"
                                    >
                                        <div className="icon-wrapper w-20 h-20 flex items-center justify-center">
                                            <img
                                                src={skill.img}
                                                alt={skill.name}
                                                title={skill.name}
                                                className="skill-icon max-w-full max-h-full object-contain"
                                            />
                                        </div>
                                        <span className="skill-name text-white mt-2 text-sm font-medium">
                      {skill.name}
                    </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Projects Section */}
                <section id="projects" className="py-20 px-4">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">PROJECTS</h2>

                        {/* Grid of Animated Project Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {projects.map((project, index) => (
                                <ProjectCard key={project.id} project={project} index={index} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="py-20 px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl md:text-4xl font-bold mb-8">GET IN TOUCH</h2>
                        <div className="flex justify-center space-x-8">
                            <a href="mailto:sinaga.afriani88@gmail.com"
                               className="text-gray-400 hover:text-blue-400 transition text-3xl"><i
                                className="fas fa-envelope"></i></a>
                            <a href="https://linkedin.com"
                               className="text-gray-400 hover:text-blue-400 transition text-3xl"><i
                                className="fab fa-linkedin"></i></a>
                            <a href="https://github.com/Afriani"
                               className="text-gray-400 hover:text-blue-400 transition text-3xl"><i
                                className="fab fa-github"></i></a>
                        </div>
                    </div>
                </section>

                <footer className="py-8 text-center border-t border-white/20">
                    <p className="text-gray-500">© 2026 AFRIANI SINAGA. All rights reserved.</p>
                </footer>
            </div>
        </>
    );
}

export default App;