

import React from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="w-full text-white py-16 px-4 md:px-10"
    >
      {/* Heading */}
      <div className="text-center mb-13">
        <button className="px-4 mb-10 py-1.5 text-sm rounded-full border border-gray-600">
          ✨ Let's Connect
        </button>

        <h1 className="text-4xl md:text-6xl mb-6 md:mb-10 font-bold bg-gradient-to-r from-blue-400 to-pink-500 text-transparent bg-clip-text">
          Get In Touch
        </h1>

        <p className="text-gray-400 mt-4 max-w-xl mx-auto">
          Have a project in mind or want to collaborate? I'd love to hear from you.
          Let's create something amazing together.
        </p>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto items-stretch">
        
        {/* LEFT - Contact Info */}
        <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl h-full w-full
        hover:shadow-[0_0_25px_rgba(59,130,246,0.3)]
        transition-all duration-300 hover:-translate-y-1">

          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            Contact Information
          </h2>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Mail className="text-blue-400" />
              <div>
                <p className="text-gray-400 text-sm">Email</p>
                <p className="break-all">dhchanchal03@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-green-400" />
              <div>
                <p className="text-gray-400 text-sm">Phone</p>
                <p>+91 8600570276</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-pink-400" />
              <div>
                <p className="text-gray-400 text-sm">Location</p>
                <p>Amravti, Maharashtra</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Clock className="text-orange-400" />
              <div>
                <p className="text-gray-400 text-sm">Response Time</p>
                <p>Within 24 hours</p>
              </div>
            </div>

            <div className="bg-gray-800 w-full h-0.5"></div>

            <div className="flex items-center gap-4">
              <a href="https://www.linkedin.com/in/chanchal-dhote-04644222b/">
                <img
                  className="h-10 md:h-12"
                  src="https://disinfocode.eu/images/microsoft-linkedin1742289593.png"
                  alt=""
                />
              </a>
              <a href="https://github.com/chanchaldhote39-del">
                <img
                  className="h-8 md:h-10"
                  src="https://th.bing.com/th/id/OIP.wsGHj8a5P2yNmKrfOyjpfgHaHO?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
                  alt=""
                />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT - Contact Form */}
        <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl h-full
        hover:shadow-[0_0_25px_rgba(236,72,153,0.3)]
        transition-all duration-300 hover:-translate-y-1">

          <h2 className="text-xl font-semibold mb-6">
            Send me a message
          </h2>

          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="bg-white/10 p-3 rounded-lg outline-none w-full"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="bg-white/10 p-3 rounded-lg outline-none w-full"
              />
            </div>

            <textarea
              rows="5"
              placeholder="Tell me about your project..."
              className="w-full bg-white/10 p-3 rounded-lg outline-none"
            ></textarea>

            <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-pink-500 hover:scale-105 transition w-full md:w-auto">
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>

      </div>

      {/* Bottom Text */}
      <div className="flex justify-center items-center mt-10 px-4">
        <p className="px-6 md:px-8 py-3 rounded-full 
          bg-gradient-to-r from-[#0f172a] to-[#020617] 
          border border-blue-500/30 
          text-gray-300 text-sm md:text-base
          shadow-[0_0_20px_rgba(59,130,246,0.2)]
          backdrop-blur-md
          text-center">
          
          Continuously learning and expanding my skill set
        </p>
      </div>

    </section>
  );
};

export default Contact;
