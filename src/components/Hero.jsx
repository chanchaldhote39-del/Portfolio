

import React from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'

const Hero = () => {

    const handleScroll = (e) => {
        e.preventDefault();
        const section = document.getElementById("projects");
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    };
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            viewport={{ once: true }}
            id='home'
            className='min-h-screen flex items-center pt-20 pb-16'
        >

        <div className="absolute top-10 right-10 w-40 h-40 bg-cyan-400/20 blur-3xl rounded-full pointer-events-none"></div>
        <div className="absolute bottom-10 left-10 w-52 h-52 bg-pink-500/20 blur-3xl rounded-full pointer-events-none"></div>

        <div className='container mx-auto px-6 flex flex-col md:flex-row items-center justify-between'>
            
            {/* left side content */}
            <div className='md:w-1/2 mb-10 md:mb-0'>

                {/* Heading */}
                <div className="leading-tight">
                    <h1 className="text-white text-2xl md:text-3xl font-semibold mb-0">
                        Hi, I'm
                    </h1>

                    <h1 className="text-6xl font-bold mt-0 
                        bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 
                        bg-clip-text text-transparent">
                        Chanchal Dhote
                    </h1>
                </div>

                {/* Subheading */}
                <h2 className='text-xl md:text-4xl text-white font-semibold mb-6 typewriter'>
                    Full Stack Developer
                </h2>

                {/* Description */}
                <p className='text-lg text-gray-300'>
                    I create stunning web experiences with modern technologies and innovative design.
                </p>

                {/* Buttons */}
                <div className="flex space-x-6 mt-5">
                    <a
                        href='#projects'
                        onClick={handleScroll}   // ✅ FIX HERE
                        className="px-8 py-3 rounded-full text-white font-medium 
                        border-2 border-fuchsia-400 
                        shadow-[0_0_6px_#d946ef] 
                        hover:shadow-[0_0_12px_#d946ef] 
                        transition duration-300"
                    >
                        View Work
                    </a>

                    <a
                        href="#contact"
                        className="px-8 py-3 rounded-full text-white font-medium 
                        border-2 border-fuchsia-400 
                        shadow-[0_0_6px_#d946ef] 
                        hover:shadow-[0_0_12px_#d946ef] 
                        transition duration-300"
                    >
                        Contact Me
                    </a>
                </div>

            </div>

            {/* right side content */}
            <div className='md:1/2 flex justify-center lg:mr-30'>
                <div className='relative w-64 h-64 md:w-76 md:h-76'>
                    <div className='absolute inset-0 rounded-full bg-gradient-to-r from-purple to-pink opacity-70'>
                        <motion.img 
                            animate={{ y: [0, -20, 0] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                repeatType: 'loop',
                                ease: 'easeInOut'
                            }}
                            className='relative rounded-full w-64 h-64 md:h-76 md:w-76 object-cover z-10 animate-float'
                            src={assets.profileImg} 
                            alt=""
                        />
                    </div>
                </div>
            </div>

        </div>
        </motion.div>
    )
}

export default Hero

