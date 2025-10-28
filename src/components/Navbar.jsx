import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark, faBars, faDownload } from '@fortawesome/free-solid-svg-icons'
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import DarkModeToggle from './DarkModeToggle'

export default function Navbar() {
    const [isMenuOpen, setMenuIsOpen] = useState(false)
    const openMenu = () => setMenuIsOpen(!isMenuOpen)
    const closeMenu = () => setMenuIsOpen(false)

    const linkMotion = {
        initial: { opacity: 0, y: -10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 }
    }

    return (
        <motion.nav
            className="fixed top-0 w-full z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <motion.div
                        className="flex items-center space-x-3"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    >
                        <span className="text-xl font-semibold text-gray-900 dark:text-white font-display space-grotesk">
                            Cassidy
                        </span>
                    </motion.div>
                    <div className="hidden md:flex items-center space-x-8">
                        {['About', 'Projects', 'Skills', 'Contact'].map((link, i) => (
                            <motion.a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium transition-colors duration-200 relative group"
                                {...linkMotion}
                                transition={{ delay: i * 0.1 }}
                            >
                                {link}
                                <motion.span
                                    className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gray-900 dark:bg-white transition-all duration-300 group-hover:w-full"
                                />
                            </motion.a>
                        ))}
                    </div>
                    <div className="hidden md:flex items-center space-x-4">
                        <motion.a
                            href="/CassidY_NGUYEN_Curriculum_Vitae.pdf"
                            download
                            className="px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-all duration-200 flex items-center gap-2"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FontAwesomeIcon icon={faDownload} className="w-4 h-4" />
                            <span>CV</span>
                        </motion.a>
                        <DarkModeToggle />
                        <motion.a
                            href="https://github.com/Cassidy321"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FontAwesomeIcon icon={faGithub} className="w-5 h-5" size='xl' />
                        </motion.a>
                        <motion.a
                            href="https://linkedin.com/in/cassidyng"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FontAwesomeIcon icon={faLinkedin} className="w-5 h-5" size='xl' />
                        </motion.a>
                    </div>
                    <motion.button
                        onClick={openMenu}
                        className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors md:hidden"
                        whileTap={{ scale: 0.9 }}
                    >
                        <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} className="w-6 h-6" />
                    </motion.button>
                </div>
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            key="mobile-menu"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="md:hidden overflow-hidden"
                        >
                            <div className="py-4 space-y-2">
                                {['About', 'Projects', 'Skills', 'Contact'].map((link) => (
                                    <motion.a
                                        key={link}
                                        href={`#${link.toLowerCase()}`}
                                        onClick={closeMenu}
                                        className="block px-4 py-3 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg font-medium transition-colors"
                                        whileHover={{ scale: 1.03, x: 6 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        {link}
                                    </motion.a>
                                ))}

                                <motion.a
                                    href="/cv.pdf"
                                    download
                                    onClick={closeMenu}
                                    className="block mx-4 px-4 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-all duration-200 text-center"
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <FontAwesomeIcon icon={faDownload} className="w-4 h-4 mr-2" />
                                    Télécharger CV
                                </motion.a>

                                <div className="pt-4 pb-2 flex justify-center space-x-6">
                                    <DarkModeToggle />
                                    <motion.a
                                        href="https://github.com/Cassidy321"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                                        whileHover={{ scale: 1.1 }}
                                    >
                                        <FontAwesomeIcon icon={faGithub} className="w-6 h-6" size='xl' />
                                    </motion.a>
                                    <motion.a
                                        href="https://linkedin.com/in/cassidyng"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                                        whileHover={{ scale: 1.1 }}
                                    >
                                        <FontAwesomeIcon icon={faLinkedin} className="w-6 h-6" size='xl' />
                                    </motion.a>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.nav>
    )
}