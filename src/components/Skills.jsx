import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faReact, faNodeJs, faDocker, faGitAlt, faSymfony, faLaravel, faPython } from '@fortawesome/free-brands-svg-icons'
import { faDatabase } from '@fortawesome/free-solid-svg-icons'
import { SiMongodb, SiPostgresql } from "react-icons/si"
import { motion } from "motion/react"
import { useIsMobile } from '../hooks/useIsMobile'

export default function Skills() {
    const isMobile = useIsMobile()

    const allSkills = [
        { name: 'React', icon: faReact, color: '#61dafb', type: 'fontawesome' },
        { name: 'Symfony', icon: faSymfony, color: '#000', type: 'fontawesome' },
        { name: 'Laravel', icon: faLaravel, color: '#f55247', type: 'fontawesome' },
        { name: 'Python', icon: faPython, color: '#3776ab', type: 'fontawesome' },
        { name: 'Node.js', icon: faNodeJs, color: '#339933', type: 'fontawesome' },
        { name: 'MongoDB', icon: SiMongodb, color: '#47a248', type: 'reacticons' },
        { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791', type: 'reacticons' },
        { name: 'MySQL', icon: faDatabase, color: '#4479a1', type: 'fontawesome' },
        { name: 'Git', icon: faGitAlt, color: '#f05033', type: 'fontawesome' },
        { name: 'Docker', icon: faDocker, color: '#0db7ed', type: 'fontawesome' },
    ]

    const containerVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                staggerChildren: 0.08,
                duration: 0.6,
                ease: "easeOut"
            }
        }
    }

    const skillVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1 },
    }

    return (
        <motion.section
            id="skills"
            className="relative py-20 bg-white dark:bg-gray-900 transition-colors duration-300 overflow-hidden"
            initial="hidden"
            whileInView="visible"
            variants={containerVariants}
            viewport={{ once: true }}
        >
            <div className="absolute inset-0 pointer-events-none">
                {!isMobile && (
                    <>
                        <motion.div
                            className="absolute top-1/4 right-10 w-48 h-48 bg-gray-200/10 dark:bg-gray-700/10 rounded-full blur-3xl"
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <motion.div
                            className="absolute bottom-1/4 left-10 w-64 h-64 bg-gray-200/8 dark:bg-gray-600/8 rounded-full blur-3xl"
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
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

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 space-grotesk">
                        Compétences
                    </h2>
                    <div className="w-24 h-1 bg-gray-900 dark:bg-white mx-auto rounded-full mb-6"></div>
                </motion.div>
                <motion.div
                    className="flex flex-wrap justify-center gap-6 sm:gap-8"
                    variants={containerVariants}
                >
                    {allSkills.map((skill) => (
                        <motion.div
                            key={skill.name}
                            className="group cursor-pointer"
                            variants={skillVariants}
                            whileHover={{ scale: 1.15, rotate: 2 }}
                            transition={{ type: "spring", stiffness: 200, damping: 12 }}
                        >
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 dark:bg-gray-800 rounded-full hover:bg-white dark:hover:bg-gray-700 hover:shadow-lg transition-all duration-300 flex items-center justify-center group-hover:shadow-xl">
                                {skill.type === 'fontawesome' ? (
                                    <FontAwesomeIcon
                                        icon={skill.icon}
                                        style={{ color: skill.color }}
                                        className="text-xl sm:text-2xl"
                                    />
                                ) : (
                                    <skill.icon
                                        style={{ color: skill.color }}
                                        className="text-xl sm:text-2xl"
                                    />
                                )}
                            </div>
                            <motion.div
                                className="text-center mt-2 sm:mt-3"
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">
                                    {skill.name}
                                </span>
                            </motion.div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </motion.section>
    )
}