import { useRef } from "react"
import emailjs from "@emailjs/browser"
import toast from "react-hot-toast"
import { Mail, MessageSquare, Send } from "lucide-react"
import { useIsMobile } from '../hooks/useIsMobile'

export default function Contact() {
    const form = useRef(null)
    const isMobile = useIsMobile()

    const sendEmail = (e) => {
        e.preventDefault()

        if (!form.current) return

        emailjs.sendForm(
            import.meta.env.VITE_EMAILJS_SERVICE_ID,
            import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
            form.current,
            import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        )

            .then(
                () => {
                    toast.success("J'ai bien reçu votre message, je vous répond au plus vite!")
                    if (form.current) {
                        form.current.reset()
                    }
                },
                (error) => {
                    toast.error("Il y a eu une erreur, réessayez")
                },
            )


    }

    return (
        <section
            id="contact"
            className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 transition-colors duration-300 relative overflow-hidden"
        >
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-gray-300/20 dark:bg-gray-700/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-gray-300/15 dark:bg-gray-600/15 rounded-full blur-3xl"></div>
                {!isMobile && (
                    <>
                        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-gray-200/10 dark:bg-gray-700/10 rounded-full blur-3xl"></div>

                        <div className="absolute inset-0 opacity-30 dark:opacity-20">
                            <div className="h-full w-full" style={{
                                backgroundImage: 'radial-gradient(circle, #9ca3af 1px, transparent 1px)',
                                backgroundSize: '50px 50px'
                            }}></div>
                        </div>

                        <div className="absolute top-0 left-0 w-full h-full">
                            <div className="absolute top-40 left-20 w-32 h-0.5 bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent transform -rotate-45"></div>
                            <div className="absolute bottom-40 right-32 w-40 h-0.5 bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent transform rotate-45"></div>
                            <div className="absolute top-60 right-20 w-24 h-0.5 bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent transform -rotate-12"></div>
                        </div>

                        <div className="absolute top-32 right-40 w-3 h-3 bg-gray-400/30 dark:bg-gray-600/30 rounded-sm transform rotate-45"></div>
                        <div className="absolute bottom-48 left-32 w-4 h-4 bg-gray-400/20 dark:bg-gray-600/20 rounded-sm transform rotate-12"></div>
                        <div className="absolute top-1/3 left-48 w-2 h-2 bg-gray-400/40 dark:bg-gray-600/40 rounded-full"></div>
                        <div className="absolute bottom-1/3 right-48 w-3 h-3 bg-gray-400/25 dark:bg-gray-600/25 rounded-full"></div>
                    </>
                )}
            </div>

            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 space-grotesk">Travaillons ensemble</h2>
                    <div className="w-24 h-1 bg-gray-900 dark:bg-white mx-auto rounded-full mb-6"></div>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
                        Vous cherchez un alternant ? Ça tombe bien je cherche une alternance !
                    </p>
                </div>

                <form
                    ref={form}
                    onSubmit={sendEmail}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 lg:p-10 border border-gray-100 dark:border-gray-700 relative"
                >
                    <div className="mb-8">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Envoyez-moi un message</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Remplissez le formulaire ci-dessous et je vous répondrai rapidement.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-900 dark:text-white">
                                Votre email <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="email"
                                    name="user_email"
                                    placeholder="votremail@exemple.com"
                                    required
                                    className="w-full pl-11 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-lg focus:border-gray-900 dark:focus:border-white focus:ring-2 focus:ring-gray-100 dark:focus:ring-gray-700 outline-none transition-all duration-200 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-900 dark:text-white">
                                Sujet <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <MessageSquare className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    name="reason"
                                    placeholder="De quoi souhaitez-vous parler ?"
                                    required
                                    className="w-full pl-11 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-lg focus:border-gray-900 dark:focus:border-white focus:ring-2 focus:ring-gray-100 dark:focus:ring-gray-700 outline-none transition-all duration-200 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-900 dark:text-white">
                                Votre message <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                name="message"
                                placeholder="Décrivez votre projet ou votre question en détail..."
                                required
                                rows="6"
                                className="w-full p-4 border border-gray-200 dark:border-gray-700 rounded-lg focus:border-gray-900 dark:focus:border-white focus:ring-2 focus:ring-gray-100 dark:focus:ring-gray-700 outline-none transition-all duration-200 resize-none bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full p-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold rounded-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition-all duration-200 transform hover:scale-[1.02] shadow-lg hover:shadow-xl cursor-pointer flex items-center justify-center gap-2 group"
                        >
                            <span>Envoyer le message</span>
                            <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>

                        <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                            En envoyant ce formulaire, vous acceptez d'être recontacté concernant votre demande.
                        </p>
                    </div>
                </form>
            </div>
        </section>
    )
}