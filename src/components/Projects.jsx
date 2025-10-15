import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { faReact, faNodeJs, faDocker, faGitAlt, faSymfony } from '@fortawesome/free-brands-svg-icons'
import { SiMongodb } from "react-icons/si"
import { GrMysql } from "react-icons/gr"

export default function Projects() {
    const [projects, setProjects] = useState([])
    const [loading, setLoading] = useState(true)

    const techIcons = {
        'React': { icon: faReact, color: '#74C0FC', type: 'fontawesome' },
        'Node.js': { icon: faNodeJs, color: '#339933', type: 'fontawesome' },
        'MongoDB': { icon: SiMongodb, color: '#47a248', type: 'reacticons' },
        'Docker': { icon: faDocker, color: '#0db7ed', type: 'fontawesome' },
        'Git': { icon: faGitAlt, color: '#f05133', type: 'fontawesome' },
        'Symfony': { icon: faSymfony, color: '#000', type: 'fontawesome' },
        'MySQL': { icon: GrMysql, color: '#4479a1', type: 'reacticons' },
    }

    useEffect(() => {
        const loadProjects = async () => {
            try {
                const response = await fetch('/data/projects.json')
                const projectsData = await response.json()
                setProjects(projectsData)
                setLoading(false)
            } catch (error) {
                setLoading(false)
            }
        }
        loadProjects()
    }, [])

    const getTechIcon = (tech) => {
        const techInfo = techIcons[tech]
        if (techInfo) {
            return (
                <motion.div
                    whileHover={{ scale: 1.2 }}
                    transition={{ type: "spring", stiffness: 250, damping: 12 }}
                    className="w-10 h-10 bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:shadow-md"
                    title={tech}
                >
                    {techInfo.type === 'fontawesome' ? (
                        <FontAwesomeIcon
                            icon={techInfo.icon}
                            style={{ color: techInfo.color }}
                            className="text-xl"
                        />
                    ) : (
                        <techInfo.icon
                            style={{ color: techInfo.color }}
                            className="text-xl"
                        />
                    )}
                </motion.div>
            )
        }
        return (
            <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm rounded-lg font-medium">
                {tech}
            </span>
        )
    }

    if (loading) {
        return null
    }

    return (
        <motion.section
            id="projects"
            className="relative py-20 bg-white dark:bg-gray-800 overflow-hidden transition-colors duration-300"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
        >
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    className="absolute top-40 left-16 w-56 h-56 bg-gray-200/15 dark:bg-gray-700/15 rounded-full blur-3xl"
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                    className="absolute bottom-32 right-24 w-72 h-72 bg-gray-200/10 dark:bg-gray-600/10 rounded-full blur-3xl"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                />
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 space-grotesk">Projets</h2>
                    <div className="w-24 h-1 bg-gray-900 dark:bg-white mx-auto rounded-full mb-6"></div>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Une sélection de projets qui illustrent mes compétences et ma passion pour le développement
                    </p>
                </motion.div>

                <div className="space-y-16">
                    {projects.map((project, index) => {
                        const isEven = index % 2 === 0
                        return (
                            <motion.div
                                key={project.id}
                                className={`flex flex-col lg:flex-row items-center gap-8 ${!isEven ? 'lg:flex-row-reverse' : ''}`}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + index * 0.1, duration: 0.7 }}
                                viewport={{ once: true }}
                            >
                                <motion.div
                                    className="lg:w-1/2"
                                    whileHover={{ scale: 1.03 }}
                                    transition={{ type: "spring", stiffness: 200, damping: 12 }}
                                >
                                    <div className="relative group">
                                        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-700 dark:from-gray-700 dark:to-gray-600 rounded-2xl transform rotate-3 group-hover:rotate-6 transition-transform duration-300"></div>
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="relative w-full h-64 object-cover rounded-2xl shadow-xl group-hover:shadow-2xl transition-all duration-300"
                                        />
                                    </div>
                                </motion.div>

                                <motion.div
                                    className="lg:w-1/2 space-y-6"
                                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6 }}
                                    viewport={{ once: true }}
                                >
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                                            {project.title}
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                            {project.description}
                                        </p>
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wider">Technologies</h4>
                                        <div className="flex flex-wrap gap-3">
                                            {project.technologies && project.technologies.map((tech) => (
                                                <div key={tech}>{getTechIcon(tech)}</div>
                                            ))}
                                        </div>
                                    </div>

                                    <motion.a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-br from-gray-900 to-gray-700 dark:from-gray-700 dark:to-gray-600 text-white rounded-lg hover:from-gray-800 hover:to-gray-600 dark:hover:from-gray-600 dark:hover:to-gray-500 transition-all duration-200 font-medium shadow-lg"
                                    >
                                        <FontAwesomeIcon icon={faGithub} />
                                        Voir le code
                                    </motion.a>
                                </motion.div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </motion.section>
    )
}
