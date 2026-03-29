import React from "react";
import { FaGithub, FaLinkedin, FaMapMarkerAlt, FaArrowUp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#020617] text-gray-400 py-16 relative">
      <div className="container mx-auto px-6">

        <div className="grid md:grid-cols-3 items-start gap-10">

          {/* Left - Quick Links */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3 text-lg">
              <li><a href="#home" className="hover:text-cyan-400">Home</a></li>
              <li><a href="#about" className="hover:text-cyan-400">About</a></li>
              <li><a href="#projects" className="hover:text-cyan-400">Projects</a></li>
              <li><a href="#contact" className="hover:text-cyan-400">Contact</a></li>
            </ul>
          </div>

          {/* Center - Follow Me */}
          <div className="text-center">
            <h3 className="text-white text-xl font-semibold mb-4">
              Follow Me
            </h3>
            <div className="flex justify-center gap-6 text-2xl">
              <a href="https://github.com/chanchaldhote39-del" className="hover:text-cyan-400">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/chanchal-dhote-04644222b/" className="hover:text-cyan-400">
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* Right - Location */}
          <div className="flex items-center justify-end gap-3 text-lg">
            <FaMapMarkerAlt className="text-pink-400" />
            <span>Amravti, MH, India</span>
          </div>

        </div>

        {/* Bottom */}
        <div className="text-center mt-12 text-sm text-gray-500">
          © 2026 Chanchal Dhote. All rights reserved.
        </div>

      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center text-white text-xl shadow-lg hover:scale-110 transition"
      >
        <FaArrowUp />
      </button>
    </footer>
  );
};

export default Footer;