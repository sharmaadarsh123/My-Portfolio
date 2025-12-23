import React from 'react';

const Projects = () => {
  return (
    <section className="py-16 px-4 bg-black text-white" id="projects">
      <h2 className="text-4xl font-bold text-center mb-12">My Projects</h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-center gap-8">

        {/* Vayuu Master Project */}
        <div className="bg-gray-800 text-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition duration-300">
          <img
            src="https://s3-alpha.figma.com/hub/file/6422877612/800966cc-495a-4d7f-8afe-e5f2a3e89456-cover.png"
            alt="Vayuu Master"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-semibold mb-2 underline">Vayuu Master (Cloud App)</h3>
            <p>
              A cloud-based web app to store and manage files online. Built using React, Firebase Auth, and Firestore. Includes login/signup and real-time file management.
            </p>
          </div>
        </div>

         {/* Fitness App */}
        <div className="bg-gray-800 text-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition duration-300">
          <img
            src="https://health-and-fitness-e46u60hf9-adarsh-sharmas-projects-f78d88e5.vercel.app/"
            alt="Health-Fitness App"
            className="w-full h-48 object-contain bg-white"
          />
          <div className="p-4">
            <h3 className="text-xl font-semibold underline mb-2">Health-Fitness App</h3>
            <p>
              Health & Fitness App is an intuitive, user-centric fitness platform providing a secure and scalable experience for tracking fitness and lifestyle data.
            </p>
          </div>
        </div>

        {/* To-Do App */}
        <div className="bg-gray-800 text-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition duration-300">
          <img
            src="https://uizard.io/static/94aaccf85c8db1300648285553e1a9d3/a8e47/e0877cb90f763aec3b40807fec617341abca6c34-1440x835.png"
            alt="To-Do App"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-semibold underline mb-2">To-Do List App</h3>
            <p>
              A simple React-based app with the ability to add, remove, and mark tasks as completed. Local storage integration included.
            </p>
          </div>
        </div>

        {/* Calculator App */}
        <div className="bg-gray-800 text-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition duration-300">
          <img
            src="https://cdn.prod.website-files.com/63f8ca18cae2585db28fd75b/63f8ca18cae2581fd38fd87a_create-interactive-website-calculator-on-webflow.png"
            alt="Calculator App"
            className="w-full h-48 object-contain bg-white"
          />
          <div className="p-4">
            <h3 className="text-xl font-semibold underline mb-2">Calculator App</h3>
            <p>
              A responsive calculator built using HTML, CSS, and JavaScript. Handles basic arithmetic operations with a clear UI and real-time input.
            </p>
          </div>
        </div>

        {/* Google-Clone BY React*/}
        <div className="bg-gray-800 text-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition duration-300">
          <img
            src="https://uizard.io/static/94aaccf85c8db1300648285553e1a9d3/a8e47/e0877cb90f763aec3b40807fec617341abca6c34-1440x835.png"
            alt="To-Do App"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-semibold underline mb-2"> Google-Clone Web App </h3>
            <p>
              A simple React-based app with the ability to add, remove, and mark tasks as completed. Local storage integration included.
            </p>
          </div>
        </div>







      </div>
    </section>
  );
};

export default Projects;
