import React from 'react'
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'

const Footer = () => {
    return (
            <div className="py-8 bg-dark-300">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-4xl mx-auto mb-12">
                    <div className="flex items-start justify-center md:justify-start">
                        <div className="text-accent-purple text-3xl mr-4 flex-shrink-0">
                            <FaMapMarkerAlt />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-1">Location</h3>
                            <p className="text-gray-400">Morelos, México</p>
                        </div>
                    </div>
                    <div className="flex items-start justify-center md:justify-start">
                        <div className="text-accent-pink text-3xl mr-4 flex-shrink-0">
                            <FaEnvelope />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-1">Email</h3>
                            <p className="text-gray-400">yahirdegantesalinas@gmail.com</p>
                        </div>
                    </div>
                    <div className="flex items-start justify-center md:justify-start">
                        <div className="text-accent-blue text-3xl mr-4 flex-shrink-0">
                            <FaPhone />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-1">Phone</h3>
                            <p className="text-gray-400">+52 (777) 198-88-55</p>
                        </div>
                    </div>
                </div>
                <div className="flex justify-center space-x-6 mb-8">
                    <a
                        href="https://github.com/YahirDegante"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-accent-purple text-2xl hover:bg-purple hover:text-white transition-colors"
                    >
                        <FaGithub />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/yahirdegante/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-accent-blue text-2xl hover:bg-blue hover:text-white transition-colors"
                    >
                        <FaLinkedin />
                    </a>
                </div>
                <p className="text-gray-400 text-center text-sm">
                    © {new Date().getFullYear()} YahirDeganteSalinas.
                </p>

            </div>
    )
}

export default Footer