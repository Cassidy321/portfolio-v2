import { useState, useEffect, useRef } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSun, faMoon, faDesktop } from '@fortawesome/free-solid-svg-icons'

export default function DarkModeToggle() {
    const [theme, setTheme] = useState('system')
    const [dropdownOpen, setDropdownOpen] = useState(false)
    const dropdownElement = useRef(null)

    const applyTheme = (selectedTheme) => {
        if (selectedTheme === 'system') {
            localStorage.removeItem('theme')
            const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
            if (systemPrefersDark) {
                document.documentElement.classList.add('dark')
            } else {
                document.documentElement.classList.remove('dark')
            }
        } else if (selectedTheme === 'dark') {
            localStorage.theme = 'dark'
            document.documentElement.classList.add('dark')
        } else {
            localStorage.theme = 'light'
            document.documentElement.classList.remove('dark')
        }
    }

    useEffect(() => {
        if (localStorage.theme === 'dark') {
            setTheme('dark')
            document.documentElement.classList.add('dark')
        } else if (localStorage.theme === 'light') {
            setTheme('light')
            document.documentElement.classList.remove('dark')
        } else {
            setTheme('system')
            const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
            if (systemPrefersDark) {
                document.documentElement.classList.add('dark')
            }
        }

        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
        const updateThemeForSystem = (event) => {
            if (!('theme' in localStorage)) {
                if (event.matches) {
                    document.documentElement.classList.add('dark')
                } else {
                    document.documentElement.classList.remove('dark')
                }
            }
        }
        mediaQuery.addEventListener('change', updateThemeForSystem)
        return () => mediaQuery.removeEventListener('change', updateThemeForSystem)
    }, [])

    useEffect(() => {
        const closeDropdownIfClickOutside = (event) => {
            if (dropdownElement.current && !dropdownElement.current.contains(event.target)) {
                setDropdownOpen(false)
            }
        }
        document.addEventListener('mousedown', closeDropdownIfClickOutside)
        return () => document.removeEventListener('mousedown', closeDropdownIfClickOutside)
    }, [])

    const selectTheme = (selectedTheme) => {
        setTheme(selectedTheme)
        applyTheme(selectedTheme)
        setDropdownOpen(false)
    }

    const getThemeIcon = () => {
        if (theme === 'light') return faSun
        if (theme === 'dark') return faMoon
        return faDesktop
    }

    return (
        <div className="relative flex items-center justify-center" ref={dropdownElement}>
            <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="p-2 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer"
                aria-label="Changer le thème"
            >
                <FontAwesomeIcon icon={getThemeIcon()} className="w-5 h-5 md:w-5 md:h-5" size="xl" />
            </button>

            {dropdownOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 md:bottom-auto md:top-full md:mt-2 bg-white dark:bg-gray-800 rounded-full shadow-lg border border-gray-200 dark:border-gray-700 p-1 z-[60] flex items-center gap-1 whitespace-nowrap">
                    <button
                        onClick={() => selectTheme('light')}
                        className={`p-2 rounded-full transition-all duration-200 cursor-pointer ${theme === 'light'
                            ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'
                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                            }`}
                        aria-label="Mode clair"
                    >
                        <FontAwesomeIcon icon={faSun} className="w-4 h-4" />
                    </button>

                    <button
                        onClick={() => selectTheme('dark')}
                        className={`p-2 rounded-full transition-all duration-200 cursor-pointer ${theme === 'dark'
                            ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'
                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                            }`}
                        aria-label="Mode sombre"
                    >
                        <FontAwesomeIcon icon={faMoon} className="w-4 h-4" />
                    </button>

                    <button
                        onClick={() => selectTheme('system')}
                        className={`p-2 rounded-full transition-all duration-200 cursor-pointer ${theme === 'system'
                            ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'
                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                            }`}
                        aria-label="Mode système"
                    >
                        <FontAwesomeIcon icon={faDesktop} className="w-4 h-4" />
                    </button>
                </div>
            )}
        </div>
    )
}
