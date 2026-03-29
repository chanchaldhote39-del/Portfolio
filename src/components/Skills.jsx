

import React from "react";
import { motion } from "framer-motion";
import { FaLaptopCode, FaTools, FaDatabase } from "react-icons/fa";

const skillsData = [
  {
    title: "Development TechStack",
    icon: <FaLaptopCode />,
    count: 12,
    items: [
      "HTML5","CSS3","Tailwind CSS","React.js","C",
      "Python","JavaScript","Java (Basic)","Django","DRF","Sql",
    ],
    color: "from-cyan-500/20 to-blue-500/20",
    dot: "bg-cyan-400",
  },
  {
    title: "Tools / Platforms",
    icon: <FaTools />,
    count: 19,
    items: [
      "Git GitHub / Bitbucket","MySQL / PostgreSQL","Prisma ORM",
      "Slack","Docker","Postman","React Query","TanStack Query",
    ],
    color: "from-yellow-500/20 to-orange-500/20",
    dot: "bg-yellow-400",
  },
  {
    title: "System Level Concept",
    icon: <FaDatabase />,
    count: 17,
    items: [
      "Auth Middleware","Error Monitoring","Data Auditing","RBAC",
      "Logging","Redis Cache","Clean Architecture",
      "Scalable DB layer","Ready for workers",
    ],
    color: "from-purple-500/20 to-pink-500/20",
    dot: "bg-purple-400",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="relative min-h-screen text-white overflow-hidden py-16 px-4 md:px-6">

      {/* 🔥 FIXED BACKGROUND */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-[#020617] via-[#0a0f2c] to-[#020617]"></div>

      {/* Glow Effects */}
      <div className="fixed top-0 left-0 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full -z-10"></div>
      <div className="fixed bottom-0 right-0 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full -z-10"></div>

      <div className="max-w-7xl mx-auto text-center">
        
        {/* Heading */}
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-500 via-purple-400 to-pink-500 bg-clip-text text-transparent">
          Skills & Expertise
        </h1>

        <p className="text-gray-400 mt-4 md:mt-6">
          A comprehensive overview of my technical abilities and core competencies
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
          {skillsData.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className={`relative mt-6 p-6 md:p-8 rounded-2xl bg-gradient-to-br ${card.color} backdrop-blur-lg border border-white/10 shadow-xl hover:shadow-2xl transition duration-300`}
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition duration-300 bg-gradient-to-r from-white/10 to-transparent"></div>

              <div className="flex justify-between items-center mb-4 relative z-10">
                <div className="flex items-center gap-3">
                  <div className="text-xl md:text-2xl p-2 bg-white/10 rounded-lg">
                    {card.icon}
                  </div>
                  <h2 className="text-lg md:text-xl font-semibold text-left">
                    {card.title}
                  </h2>
                </div>
                <span className="text-xs md:text-sm bg-white/10 px-3 py-1 rounded-full">
                  {card.count}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 md:gap-3 relative z-10">
                {card.items.map((item, i) => (
                  <span
                    key={i}
                    className="flex items-center gap-2 px-2 md:px-3 py-1 text-xs md:text-sm bg-white/10 rounded-lg hover:bg-white/20 hover:scale-105 transition"
                  >
                    <span className={`w-2 h-2 rounded-full ${card.dot}`}></span>
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Text */}
      <div className="flex justify-center mt-10 px-4">
        <div className="px-6 md:px-8 py-3 rounded-full 
          bg-gradient-to-r from-[#0f172a] to-[#020617] 
          border border-blue-500/30 
          text-gray-300 text-sm md:text-base
          shadow-[0_0_20px_rgba(59,130,246,0.2)]
          backdrop-blur-md
          text-center">
          
          Continuously learning and expanding my skill set
        </div>
      </div>

    </section>
  );
};

export default Skills;
