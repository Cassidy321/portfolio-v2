import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faReact, faNodeJs, faDocker, faGitAlt, faSymfony, faLaravel, faVuejs } from '@fortawesome/free-brands-svg-icons'
import { SiMongodb } from "react-icons/si"
import { GrMysql } from "react-icons/gr"
import { useIsMobile } from '../hooks/useIsMobile'

export default function Projects() {
    const [projects, setProjects] = useState([])
    const [loading, setLoading] = useState(true)
    const isMobile = useIsMobile()

    const techIcons = {
        'React': { icon: faReact, color: '#74C0FC', type: 'fontawesome' },
        'Node.js': { icon: faNodeJs, color: '#339933', type: 'fontawesome' },
        'MongoDB': { icon: SiMongodb, color: '#47a248', type: 'reacticons' },
        'Docker': { icon: faDocker, color: '#0db7ed', type: 'fontawesome' },
        'Git': { icon: faGitAlt, color: '#f05133', type: 'fontawesome' },
        'Symfony': { icon: faSymfony, color: '#000', type: 'fontawesome' },
        'MySQL': { icon: GrMysql, color: '#4479a1', type: 'reacticons' },
        'Laravel': { icon: faLaravel, color: '#f55247', type: 'fontawesome' },
        'Vue': { icon: faVuejs, color: '#41b883', type: 'fontawesome' },

    }

    useEffect(() => {
        const loadProjects = async () => {
            try {
                const response = await fetch('/data/projects.json')
                const projectsData = await response.json()
                setProjects(projectsData)
            } catch (error) {
                console.error(error)
            } finally {
                setLoading(false)
            }
        }
        loadProjects()
    }, [])

    const getTechIcon = (tech) => {
        const techInfo = techIcons[tech]
        if (techInfo) {
            const IconComponent = techInfo.icon
            return (
                <div
                    className="w-10 h-10 bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-center"
                    title={tech}
                >
                    {techInfo.type === 'fontawesome' ? (
                        <FontAwesomeIcon
                            icon={techInfo.icon}
                            style={{ color: techInfo.color }}
                            className="text-xl"
                        />
                    ) : (
                        <IconComponent style={{ color: techInfo.color }} className="text-xl" />
                    )}
                </div>
            )
        }
        return (
            <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm rounded-lg font-medium">
                {tech}
            </span>
        )
    }

    if (loading) return null

    return (
        <motion.section
            id="projects"
            className="relative py-20 bg-white dark:bg-gray-800 overflow-hidden transition-colors duration-300"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
        >
            <div className="absolute inset-0 pointer-events-none">
                {!isMobile && (
                    <>
                        <motion.div
                            className="absolute top-40 left-16 w-56 h-56 bg-gray-200/15 dark:bg-gray-700/15 rounded-full blur-3xl"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                        />
                        <motion.div
                            className="absolute bottom-32 right-24 w-72 h-72 bg-gray-200/10 dark:bg-gray-600/10 rounded-full blur-3xl"
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
                        />
                    </>
                )}

                <div className="absolute inset-0 opacity-30 dark:opacity-20">
                    <div className="h-full w-full" style={{
                        backgroundImage: 'radial-gradient(circle, #9ca3af 1px, transparent 1px)',
                        backgroundSize: '50px 50px'
                    }}></div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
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
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
                                viewport={{ once: true }}
                            >
                                <div className="lg:w-1/2">
                                    <div className="relative group">
                                        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-700 dark:from-gray-700 dark:to-gray-600 rounded-2xl transform rotate-3 transition-transform duration-300"></div>
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="relative w-full h-64 object-cover rounded-2xl shadow-xl transition-shadow duration-300"
                                            loading="lazy"
                                        />
                                    </div>
                                </div>

                                <div className="lg:w-1/2 space-y-6">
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
                                            {project.technologies?.map((tech) => (
                                                <div key={tech}>{getTechIcon(tech)}</div>
                                            ))}
                                        </div>
                                    </div>

                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-br from-gray-900 to-gray-700 dark:from-gray-700 dark:to-gray-600 text-white rounded-lg transition-transform duration-200 font-medium shadow-lg hover:scale-105"
                                    >
                                        <FontAwesomeIcon icon={faGithub} />
                                        Voir le code
                                    </a>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </motion.section>
    )
}