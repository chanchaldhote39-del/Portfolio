
import React, { useState } from "react";


const projects = [
   {
    title: "Primium Django Blog",
    tech: "Django, Python, Bootstrap, Tailwind CSS, FastAPI (Optional Backend)",
    description: `A Django-based blog application that enables users to create, update, and manage blog posts efficiently. It includes features like user authentication, admin panel, and responsive design, ensuring a smooth content management experience.`,
    github: "https://github.com/chanchaldhote39-del/Blog_Post",
    liveDemo: "https://chanchal03.pythonanywhere.com/",
  },
  {
    title: "Frontend Figma Design",
    tech: "javascript, CSS, AI API, React.js, Tailwind CSS",
    description: `Designed modern and user-friendly UI/UX layouts using Figma, focusing on clean design, responsiveness, and smooth user experience. The designs are structured for easy conversion into functional frontend applications using React and CSS.`,
    github: "https://github.com/chanchaldhote39-del/Frontend_WebTask",
    liveDemo: "https://frontendfigmadesign.vercel.app/",
  },
  {
    title: "My Own Create Products managing API",
    tech: "Django rest framework, Python ,Django",
    description: `Developed a Course Management System API using Django Rest Framework, enabling CRUD operations for courses, users, and enrollments. Implemented RESTful APIs for efficient data handling and seamless integration with frontend applications.`,
    github: "https://github.com/chanchaldhote39-del/Course-Management-System-API",
    liveDemo: "http://127.0.0.1:8000/api/p1/products/",
  },
  {
    title: "Current Weather Application",
    tech: "javascript, CSS, AI API",
    description: `Developed a responsive Current Weather Application that fetches real-time weather data using API integration. It displays temperature, humidity, wind speed, and weather conditions for any location with a clean and user-friendly interface.`,
    github: "https://github.com/chanchaldhote39-del/Current_Weather_App",
    liveDemo: "https://current-weather-app-two.vercel.app/",
  },
  {
    title: "Employees-Task-Management-app",
    tech: "React.js, Tailwind CSS, Javascipts, CSS",
    description: `Developed an Employee Task Management application with local storage-based authentication. Users can log in, create, update, and manage tasks efficiently with data stored securely in the browser.`,
    github: "https://github.com/chanchaldhote39-del/Employees-Task-Management-app",
    liveDemo: "https://employeestaskmanagementapp.vercel.app/",
  },
  {
    title: "Restaurent Receipes Management App",
    tech: "Next.js, React.js, Tailwind CSS, FastAPI (Optional Backend)",
    description: `Developed a Restaurant Recipes Management Application that allows users to add, update, and manage recipes with ease. The app features a clean UI and efficient data handling for better organization of restaurant menus.`,
    github: "https://github.com/chanchaldhote39-del/Django-Receipe-Management-Project",
  },

];

const Project = () => {
  const [visibleProjects, setVisibleProjects] = useState(2);

  return (
    <section id="projects" className="py-16 text-white">
      <div className="container mx-auto px-4">
        
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-pink-400">
          Current Top Projects
        </h2>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.slice(0, visibleProjects).map((project, index) => (
            <div
              key={index}
             className="bg-gray-800 p-6 rounded-xl 
            hover:shadow-[0_15px_25px_-5px_rgba(236,72,153,0.5)] 
            transition-all duration-300"
            >
              <h3 className="text-xl md:text-2xl font-semibold mb-2">
                {project.title}
              </h3>

              <p className="text-sm text-gray-400 mb-4">
                <strong>Tech Stack:</strong> {project.tech}
              </p>

              <p className="text-gray-300 mb-6">
                {project.description}
              </p>

              <div className="flex gap-4">
                {/* GitHub */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 flex items-center gap-2 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 0C5.372 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.11.82-.26.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.334-1.756-1.334-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.24 1.84 1.24 1.07 1.835 2.807 1.305 3.492.997.108-.775.418-1.305.76-1.604-2.665-.304-5.467-1.334-5.467-5.932 0-1.31.468-2.381 1.236-3.221-.124-.303-.536-1.523.117-3.176 0 0 1.008-.323 3.3 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.288-1.553 3.293-1.23 3.293-1.23.655 1.653.243 2.873.12 3.176.77.84 1.236 1.911 1.236 3.221 0 4.61-2.807 5.625-5.48 5.921.43.371.815 1.102.815 2.222v3.293c0 .32.218.694.825.576C20.565 21.796 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </a>

                {/* Live Demo */}
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-cyan-500 rounded-lg hover:bg-cyan-400 transition-colors"
                >
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Show More / Show Less */}
        <div className="text-center mt-10">
          {visibleProjects < projects.length ? (
            <button
              onClick={() => setVisibleProjects(projects.length)}
              className="px-6 py-2 bg-cyan-500 rounded-lg hover:bg-cyan-400 transition"
            >
              Show More
            </button>
          ) : (
            <button
              onClick={() => setVisibleProjects(2)}
              className="px-6 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition"
            >
              Show Less
            </button>
          )}
        </div>

      </div>
    </section>
  );
};

export default Project;