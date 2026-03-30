

import React from "react";
import { motion } from "framer-motion";

const Education = () => {
  return (
    <div
      id="education"
      className="w-full min-h-screen text-white py-20"
    >
      {/* Heading */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-500 via-purple-400 to-pink-500 bg-clip-text text-transparent">
          Education
        </h1>
        <p className="text-gray-400 mt-3">
          Academic journey and continuous learning
        </p>
      </div>

      {/* Timeline */}
      <div className="relative max-w-5xl mx-auto px-4 bg-transparent mb-6">
        {/* Line */}
        <div className="absolute left-4 top-5 h-55 w-[2px] bg-cyan-500"></div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative ml-10 bg-[#07122b] outline-none hover:border-cyan-500 border-1 border-cyan-500/20 rounded-2xl p-6 shadow-lg"
        >
          {/* Dot */}
          <div className="absolute -left-[47px] top-3 w-4 h-4 bg-gradient-to-r from-cyan-400 to-pink-400 rounded-full"></div>

          {/* Content */}
          <div className="flex justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-semibold bg-gradient-to-r from-cyan-400 to-pink-400 text-transparent bg-clip-text">
               Bachelor of Engineering in Electronic And Telecommunication
              </h2>

              <p className="text-purple-400 mt-2">
                Government College of Engineering Yavatmal
              </p>

              <p className="text-gray-400 text-sm">
                Yavatmal, Maharashtra
              </p>

              <ul className="mt-4 space-y-2 text-gray-300">
                <li>▸ Specialized in Python, Django and Web Technologies</li>
                <li>▸ Led development team for final year project</li>
                <li>▸ Published research paper on intelligent systems</li>
              </ul>
            </div>

            <div className="text-right">
              <p className="text-cyan-400 font-semibold">2021 - 2025</p>
              <p className="text-gray-300 mt-2">CGPA: 8.3/10</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 12th */}
      <div className="relative max-w-5xl mx-auto px-4 bg-transparent mb-6">
        <div className="absolute left-4 top-5 h-55 sm:h-full w-[2px] bg-cyan-500"></div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative ml-10 bg-[#07122b] hover:border-cyan-500 border-1 border-cyan-500/20 outline-none rounded-2xl p-6 shadow-lg"
        >
          <div className="absolute -left-[47px] top-3 w-4 h-4 bg-gradient-to-r from-cyan-400 to-pink-400 rounded-full"></div>

          <div className="flex justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-semibold bg-gradient-to-r from-cyan-400 to-pink-400 text-transparent bg-clip-text">
                12, HSC || Science
              </h2>

              <p className="text-purple-400 mt-2">
                Mahatma Fule College Mahavidhyalaya
              </p>

              <p className="text-gray-400 text-sm">
                Warud, Maharashtra
              </p>
            </div>

            <div className="text-right">
              <p className="text-cyan-400 font-semibold">2020 - 2021</p>
              <p className="text-gray-300 mt-2">Grade: 87.40%</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 10th */}
      <div className="relative max-w-5xl mx-auto px-4 bg-transparent mb-6">
        <div className="absolute left-4 top-5 h-full sm:h-full w-[2px] bg-cyan-500"></div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative ml-10 bg-[#07122b] hover:border-cyan-500 border-1 border-cyan-500/20 outline-none rounded-2xl p-6 shadow-lg"
        >
          <div className="absolute -left-[47px] top-3 w-4 h-4 bg-gradient-to-r from-cyan-400 to-pink-400 rounded-full"></div>

          <div className="flex justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-semibold bg-gradient-to-r from-cyan-400 to-pink-400 text-transparent bg-clip-text">
                10, SSC
              </h2>

              <p className="text-purple-400 mt-2">
                R.G.Deshmukh Krushi Vidhyalaya,Wathoda
              </p>

              <p className="text-gray-400 text-sm">
                Wathoda, Maharashtra
              </p>
            </div>

            <div className="text-right">
              <p className="text-cyan-400 font-semibold">2018 - 2019</p>
              <p className="text-gray-300 mt-2">Grade: 83.40%</p>
            </div>
          </div>
        </motion.div>
      </div>

    </div>
  );
};

export default Education;

