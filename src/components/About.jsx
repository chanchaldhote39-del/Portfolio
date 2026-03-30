

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Code } from "lucide-react";

const roles = [
    "Problem Solver",
    "Tech Innovator",
    "Full Stack Developer",
    "Creative Thinker",
];

const About = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % roles.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="about" className="relative py-16 md:py-20 px-4 sm:px-6 lg:px-8 text-white overflow-hidden">

            {/* Glow */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full"></div>

            {/* Heading */}
            <div className="text-center mb-12 md:mb-16">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    About Me
                </h1>

                <div className="mt-4 h-12 flex justify-center items-center">
                    <AnimatePresence mode="wait">
                        <motion.p
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.5 }}
                            className="text-lg sm:text-xl md:text-2xl text-cyan-300 font-semibold"
                        >
                            {roles[index]}
                        </motion.p>
                    </AnimatePresence>
                </div>

                <p className="mt-2 text-gray-400 text-sm sm:text-base">
                    Passionate about creating digital experiences that matter.
                </p>
            </div>

            {/* ===== ROW 1 ===== */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 max-w-6xl mx-auto mb-8">

                {/* About */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    whileHover={{ scale: 1.02 }}
                    className="p-6 sm:p-8 md:ml-0 lg:ml-10 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl"
                >
                    <Sparkles className="text-yellow-400 mb-4" size={28} />

                    <h2 className="text-xl sm:text-2xl font-semibold mb-4">About Me</h2>

                    <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                        python Full Stack Developer specializing in building scalable,
                        production-ready web applications using Django, React,
                        and modern backend architectures.
                    </p>

                    <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                        hands-on practice in designing secure authentication systems,
                        optimizing performance, and implementing real-time systems
                        using PostgreSQL, Msql, SQL.
                    </p>

                    <p className="text-gray-300 mt-4 leading-relaxed text-sm sm:text-base">
                        Strong focus on clean architecture, system reliability,
                        and AWS Practices and DSA.
                    </p>
                </motion.div>

                {/* Quick Stats */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="p-6 sm:p-8 md:mr-0 lg:mr-10 rounded-3xl bg-gradient-to-br from-purple-800/40 to-pink-700/30 backdrop-blur-xl border border-white/10 shadow-xl"
                >
                    <div className="flex items-center gap-2 mb-6">
                        <Code className="text-purple-400" />
                        <h2 className="text-xl sm:text-2xl font-semibold">Quick Stats</h2>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:gap-6">
                        <div className="bg-white/10 p-4 sm:p-6 rounded-2xl text-center">
                            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-cyan-400">10+</h3>
                            <p className="text-gray-300 text-sm">Technologies</p>
                        </div>

                        <div className="bg-white/10 p-4 sm:p-6 rounded-2xl text-center">
                            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-green-400">∞</h3>
                            <p className="text-gray-300 text-sm">Learning</p>
                        </div>

                        <div className="bg-white/10 p-4 sm:p-6 rounded-2xl text-center">
                            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-yellow-400">AI</h3>
                            <p className="text-gray-300 text-sm">Powered</p>
                        </div>

                        <div className="bg-white/10 p-4 sm:p-6 rounded-2xl text-center">
                            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-pink-400">24/7</h3>
                            <p className="text-gray-300 text-sm">Innovation</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* ===== ROW 2 ===== */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 max-w-6xl mx-auto items-start">

                {/* LEFT */}
                <div className="space-y-6 mt-2 md:space-y-8 md:ml-0 lg:ml-10">

                    <motion.div
                        whileHover={{ scale: 1.03, y: -5 }}
                        className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-green-500/10 to-cyan-500/10 backdrop-blur-xl border border-white/10 shadow-xl transition-all duration-300 hover:shadow-green-400/30"
                    >
                        <h2 className="text-xl sm:text-2xl font-semibold mb-4">🎓</h2>

                        <p className="text-xl sm:text-2xl font-semibold mb-4">Education</p>

                        <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                             I hold a <span className="text-green-400 font-semibold">Bachelor’s degree in Technology (BTech) </span>
                             and a <span className="text-cyan-400 font-semibold">Electronic And Telecommunication Engineering</span>,
                             which built my strong technical foundation.
                         </p>
                    </motion.div>

                    <motion.div
                        whileHover={{ scale: 1.03, y: -5 }}
                        className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-green-500/10 to-cyan-500/10 backdrop-blur-xl border border-white/10 shadow-xl transition-all duration-300 hover:shadow-green-400/30"
                    >
                        <h2 className="text-xl sm:text-2xl font-semibold mb-4">🧠</h2>

                        <p className="text-xl sm:text-2xl font-semibold mb-4">Beyond Code</p>

                        <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                            Apart from coding, I enjoy exploring new technologies, learning about AI,
                           and contributing to open-source projects.
                         </p>

                        <p className="text-gray-300 mt-2 leading-relaxed text-sm sm:text-base">
                            I love collaborating and building impactful solutions.
                        </p>
                    </motion.div>
                </div>

                {/* RIGHT */}
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-6 mt-2 sm:p-8 rounded-3xl md:mr-0 lg:mr-10 bg-gradient-to-br from-[#123c5a] via-[#0f2f47] to-[#0a2235] backdrop-blur-xl border border-white/10 shadow-xl"
                >
                    <h2 className="text-xl sm:text-2xl font-semibold mb-6">⚡ Core Values</h2>

                    <div className="space-y-3 sm:space-y-4">
                        {[
                            ["⚡", "Ownership & Accountability"],
                            ["🚀", "Innovation First"],
                            ["🎯", "Quality Focused"],
                            ["🤝", "Collaboration"],
                            ["📚", "Continuous Learning"],
                            ["⏱️", "Discipline & Time Management"],
                            ["🧩", "Problem Solving"],
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-3 p-3 sm:p-4 rounded-xl bg-[#ffffff0d] hover:bg-[#1e4d6b] transition"
                            >
                                <span>{item[0]}</span>
                                <span className="text-gray-200 text-sm sm:text-base">{item[1]}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default About;
