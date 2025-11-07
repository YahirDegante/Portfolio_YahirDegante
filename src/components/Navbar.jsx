import React, { useState } from 'react';
import { FaBars, FaXmark } from 'react-icons/fa6';

const Navbar = () => {
    const [showMenu, setShowMenu] = useState(false);

    return (
        <nav className='fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-8 shadow-lg'>
            <div className='container mx-auto flex justify-between items-center'>
                <a href="#" className='text-3xl font-bold text-white flex items-center gap-1'>
                    Yahir <span className='text-purple'>Degante</span>
                </a>
                <div className='hidden md:flex space-x-10'>
                    {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((item) => (
                        <a
                            key={item}
                            href={`#${item}`}
                            className='relative text-white/80 transition duration-300 hover:text-purple group'
                        >
                            <span className='capitalize'>{item}</span>
                            <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                        </a>
                    ))}
                </div>
                <div className='md:hidden'>
                    {showMenu ? (
                        <FaXmark
                            onClick={() => setShowMenu(false)}
                            className='text-2xl cursor-pointer'
                        />
                    ) : (
                        <FaBars
                            onClick={() => setShowMenu(true)}
                            className='text-2xl cursor-pointer'
                        />
                    )}
                </div>
            </div>
            {showMenu && (
                <div className="md:hidden mt-4 bg-dark-300 h-screen rounded-lg p-4" id="mobile-menu">
                    <div className="flex flex-col space-y-4">
                        {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((item) => (
                            <a
                                key={item}
                                href={`#${item}`}
                                className='relative text-white/80 transition duration-300 hover:text-purple group'
                                onClick={() => setShowMenu(false)}
                            >
                                <span className='capitalize'>{item}</span>
                                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
