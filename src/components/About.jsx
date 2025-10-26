import { useState, useRef, useEffect } from 'react'
import { motion } from 'motion/react'
import terminalCommands from '../terminalCommands.json'
import { useIsMobile } from '../hooks/useIsMobile'

export default function About() {
    const [history, setHistory] = useState([
        'Bienvenue sur mon portfolio!',
        'Tapez "help" pour voir les commandes disponibles.'
    ])
    const [currentInput, setCurrentInput] = useState('')
    const isMobile = useIsMobile()

    const inputField = useRef(null)
    const terminalScroll = useRef(null)

    const run = (command) => {
        const cmd = command.trim().toLowerCase()
        if (!cmd) return

        if (cmd === 'clear') {
            setHistory([])
            return
        }

        setHistory(prev => [
            ...prev,
            `$ ${command}`,
            ...(terminalCommands[cmd] || [
                `Commande inconnue: ${command}`,
                'Tapez "help" pour voir les commandes disponibles'
            ])
        ])
    }

    const onEnterPress = (event) => {
        if (event.key === 'Enter') {
            run(currentInput)
            setCurrentInput('')
        }
    }

    useEffect(() => {
        if (terminalScroll.current) {
            terminalScroll.current.scrollTop = terminalScroll.current.scrollHeight
        }
    }, [history])

    const focusTerminal = () => inputField.current?.focus()

    return (
        <motion.section
            id="about"
            className="relative py-20 bg-gray-50 dark:bg-gray-900 overflow-hidden transition-colors duration-300"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true }}
        >
            <div className="absolute inset-0 pointer-events-none">
                {!isMobile && (
                    <>
                        <motion.div
                            className="absolute top-32 right-20 w-64 h-64 bg-gray-300/20 dark:bg-gray-700/20 rounded-full blur-3xl"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                        />
                        <motion.div
                            className="absolute bottom-40 left-32 w-80 h-80 bg-gray-300/15 dark:bg-gray-600/15 rounded-full blur-3xl"
                            animate={{ y: [0, 15, 0] }}
                            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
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

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="text-center mb-16 space-grotesk"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">À propos</h2>
                    <div className="w-24 h-1 bg-gray-900 dark:bg-white mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        className="bg-gray-900 dark:bg-gray-800 rounded-lg shadow-2xl overflow-hidden cursor-text"
                        onClick={focusTerminal}
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center justify-between px-4 py-3 bg-gray-800 dark:bg-gray-700">
                            <div className="flex space-x-2">
                                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="text-gray-400 dark:text-gray-300 text-sm font-mono">cassidy@portfolio:~</div>
                        </div>

                        <div ref={terminalScroll} className="p-6 h-96 overflow-y-auto font-mono text-sm">
                            {history.map((line, index) => (
                                <motion.div
                                    key={index}
                                    className={`mb-1 ${line.startsWith('$') ? 'text-green-400' : 'text-gray-300'}`}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    {line}
                                </motion.div>
                            ))}

                            <div className="flex items-center mt-2">
                                <span className="text-green-400 mr-2">$</span>
                                <input
                                    ref={inputField}
                                    type="text"
                                    value={currentInput}
                                    onChange={(e) => setCurrentInput(e.target.value)}
                                    onKeyDown={onEnterPress}
                                    className="bg-transparent text-gray-300 outline-none flex-1 font-mono"
                                    placeholder="Tapez une commande..."
                                    autoFocus
                                />
                                <motion.span
                                    className="text-gray-300"
                                    animate={{ opacity: [1, 0, 1] }}
                                    transition={{ duration: 1, repeat: Infinity }}
                                >
                                    |
                                </motion.span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="space-y-8"
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <motion.div
                            className="relative w-80 h-80 mx-auto"
                            whileHover={{ scale: 1.05, rotate: 1 }}
                            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-700 dark:from-gray-700 dark:to-gray-600 rounded-2xl transform rotate-3"></div>
                            <img
                                src="DSC_0104.JPG"
                                alt="photo de profil"
                                className="relative w-full h-full object-cover rounded-2xl shadow-xl"
                                loading="lazy"
                            />
                        </motion.div>

                        <motion.div
                            className="text-center"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed max-w-md mx-auto">
                                Étudiant développeur passionné par la création d'applications web modernes. En Pré-MSc à Epitech, je perfectionne mes compétences sur des projets concrets et suis à la recherche d'une alternance pour relever de nouveaux défis.
                            </p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    )
}